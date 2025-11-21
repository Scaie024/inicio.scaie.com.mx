console.log('Starting backend process...');
import express from 'express';
import cors from 'cors';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import fs from 'fs';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Load environment from .env in development
dotenv.config();

const PORT = process.env.PORT ? Number(process.env.PORT) : 3003;
const NODE_ENV = process.env.NODE_ENV || 'production';

// === CHATWOOT CONFIGURATION (API CHANNEL) ===
// Chatwoot configuration (PROTOTYPE: hardcoded for rapid prototyping)
// NOTE: These values are sensitive—rotate after testing and do not commit to public repos.
const CHATWOOT_BASE_URL = 'https://chatwoot.scaie.com.mx';
const CHATWOOT_API_TOKEN = process.env.CHATWOOT_API_TOKEN || 'eLDcdQegUGSQnHDX3cbBKGEp'; // Fallback for now, will be removed
if (!process.env.CHATWOOT_API_TOKEN) {
  console.warn('⚠️ WARNING: CHATWOOT_API_TOKEN is not set in environment. Using a hardcoded fallback for now. This is a security risk and should be fixed.');
}
const CHATWOOT_ACCOUNT_ID = process.env.CHATWOOT_ACCOUNT_ID || '1';
// If you have an inbox id, set it here; fallback to env or placeholder
const CHATWOOT_INBOX_ID = process.env.CHATWOOT_INBOX_ID || process.env.CHATWOOT_WEBSITE_TOKEN || 'aPXzxB7QAj6XYKCJngrtgebb';
const VALIDATION_KEY = process.env.CHATWOOT_IDENTITY_VALIDATION_KEY || 'CHANGEME';

// Static files location when building frontend
const distPath = path.join(__dirname, '..', 'dist');

console.log('🚀 scAIe Backend starting...', { NODE_ENV, CHATWOOT_BASE_URL, CHATWOOT_INBOX_ID });

// Middleware
app.use(express.json());

// Logging Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.method !== 'GET') console.log('Body:', JSON.stringify(req.body));
  next();
});

// CORS
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,https://inicio.scaie.com.mx').split(',').map(s => s.trim());
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    const normalized = origin.replace(/\/$/, '');
    if (ALLOWED_ORIGINS.includes(normalized)) return callback(null, true);
    // In development allow also exact host
    if (NODE_ENV === 'development') return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Serve static files from dist if available
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

// === HELPER FUNCTIONS ===

async function chatwootRequest(endpoint, method = 'GET', body = null) {
  const baseUrl = CHATWOOT_BASE_URL.trim();
  const accountId = CHATWOOT_ACCOUNT_ID.trim();
  const cleanEndpoint = endpoint.trim();

  // Handle endpoints that shouldn't have account prefix (hacky fix for profile test)
  let url;
  if (cleanEndpoint === '/profile') {
    url = `${baseUrl}/api/v1${cleanEndpoint}`;
  } else {
    url = `${baseUrl}/api/v1/accounts/${accountId}${cleanEndpoint}`;
  }

  const headers = {
    'api_access_token': CHATWOOT_API_TOKEN.trim(),
    'Content-Type': 'application/json',
    'User-Agent': 'scAIe-Backend/1.0'
  };

  const config = {
    method: method.toLowerCase(),
    url,
    headers,
    data: body
  };

  console.log(`[Chatwoot Request] ${method} >${url}<`);

  if (body) console.log('[Chatwoot Body]', JSON.stringify(body));

  try {
    const response = await axios(config);
    console.log(`[Chatwoot Response] Status: ${response.status} ${response.statusText}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error(`[Chatwoot Error Body]`, JSON.stringify(error.response.data).substring(0, 200));
      throw new Error(`Chatwoot API Error: ${error.response.status} ${JSON.stringify(error.response.data)}`);
    } else {
      console.error(`[Chatwoot Network Error]`, error.message);
      throw error;
    }
  }
}


async function findOrCreateContact(name, email, phone, identifier) {
  // 1. Search for contact
  const searchRes = await chatwootRequest(`/contacts/search?q=${identifier}`);
  if (searchRes.payload && searchRes.payload.length > 0) {
    console.log('✅ Contact found:', searchRes.payload[0].id);
    return searchRes.payload[0];
  }

  // 2. Create contact if not found
  console.log('Creating new contact...');
  // Ensure phone is in E.164 format if provided, otherwise send null
  const formattedPhone = phone && phone.startsWith('+') ? phone : (phone ? `+52${phone}` : null);

  const payload = {
    name,
    email,
    identifier,
    inbox_id: CHATWOOT_INBOX_ID
  };
  if (formattedPhone) payload.phone_number = formattedPhone;

  try {
    const createRes = await chatwootRequest('/contacts', 'POST', payload);
    return createRes.payload.contact;
  } catch (e) {
    // Fallback: Try creating without inbox_id if it fails
    console.warn('Failed to create with inbox_id, retrying without...', e.message);
    delete payload.inbox_id;
    const retryRes = await chatwootRequest('/contacts', 'POST', payload);
    return retryRes.payload.contact;
  }
}

// === API ENDPOINTS ===

// 1. IDENTIFY & INIT SESSION
app.post('/api/identify', async (req, res) => {
  try {
    const { name, phone, acceptedTerms } = req.body;
    if (!name || !acceptedTerms) return res.status(400).json({ error: 'Missing fields' });

    // Generate a stable identifier (phone or random UUID)
    const identifier = phone || crypto.randomUUID();

    // Create/Find Contact in Chatwoot
    const contact = await findOrCreateContact(name, null, phone, identifier);

    // Get the source_id (contact_inbox id) for this inbox
    // We need to find the contact_inbox associated with our API Channel Inbox
    let sourceId;
    let contactInbox;

    // 1. Try to find in contact object first (it usually has contact_inboxes)
    if (contact.contact_inboxes && Array.isArray(contact.contact_inboxes)) {
      contactInbox = contact.contact_inboxes.find(ci => ci.inbox.id == CHATWOOT_INBOX_ID);
      if (contactInbox) {
        sourceId = contactInbox.source_id;
      }
    }

    // 2. If not found, create contact_inbox manually
    if (!sourceId) {
      try {
        console.log(`Creating contact_inbox for contact ${contact.id} in inbox ${CHATWOOT_INBOX_ID}...`);
        const createInboxRes = await chatwootRequest(`/contacts/${contact.id}/contact_inboxes`, 'POST', {
          inbox_id: CHATWOOT_INBOX_ID,
          source_id: identifier // Use identifier as source_id
        });

        if (createInboxRes.payload && createInboxRes.payload.contact_inbox) {
          contactInbox = createInboxRes.payload.contact_inbox;
          sourceId = contactInbox.source_id;
          console.log(`✅ Created contact_inbox with source_id: ${sourceId}`);
        }
      } catch (e) {
        console.warn('Failed to create contact_inbox:', e.message);
        // Fallback to identifier
        sourceId = identifier;
      }
    }

    if (!sourceId) {
      // If still not found, fallback to identifier
      console.warn(`⚠️ Could not find or create source_id for inbox ${CHATWOOT_INBOX_ID}. Using identifier ${identifier} as fallback.`);
      sourceId = identifier;
    }

    // Generate HMAC identifier hash for widget authentication
    let identifier_hash = null;
    try {
      identifier_hash = crypto.createHmac('sha256', VALIDATION_KEY).update(String(identifier)).digest('hex');
    } catch (e) {
      console.warn('Failed to generate identifier_hash', e.message);
    }

    res.json({
      contact_id: contact.id,
      source_id: sourceId, // This is what we use to create conversations
      identifier: identifier,
      identifier_hash,
      name: contact.name
    });

  } catch (error) {
    console.error('Identify error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 2. SEND MESSAGE (Create Conversation if needed)
app.post('/api/chat/message', async (req, res) => {
  try {
    const { source_id, message, conversation_id } = req.body;

    let targetConversationId = conversation_id;

    // If no conversation ID, create one
    if (!targetConversationId) {
      try {
        const conv = await chatwootRequest('/conversations', 'POST', {
          source_id: source_id,
          inbox_id: CHATWOOT_INBOX_ID,
          status: 'open'
        });
        targetConversationId = conv.id;
      } catch (e) {
        console.error("Error creating conversation:", e);
        throw e;
      }
    }

    // Post Message
    const msg = await chatwootRequest(`/conversations/${targetConversationId}/messages`, 'POST', {
      content: message,
      message_type: 'incoming', // Incoming because it comes FROM the user TO the agent
      private: false
    });

    res.json({
      conversation_id: targetConversationId,
      message: msg
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Widget-style endpoint used by the frontend tests and recommended by README
app.post('/api/widget/conversations', async (req, res) => {
  try {
    const { visitor, message } = req.body;
    if (!visitor || !visitor.identifier || !visitor.identifier_hash || !message) {
      return res.status(400).json({ error: 'Missing fields: visitor, message, identifier_hash' });
    }

    // Validate HMAC
    const computed = crypto.createHmac('sha256', VALIDATION_KEY).update(String(visitor.identifier)).digest('hex');
    if (computed !== visitor.identifier_hash) {
      return res.status(401).json({ error: 'Invalid identifier hash' });
    }

    // Use visitor data to find or create contact and create conversation
    const contact = await findOrCreateContact(visitor.name || 'Anon', visitor.email || null, visitor.phone || null, visitor.identifier);

    // Create conversation for this API channel
    const conv = await chatwootRequest('/conversations', 'POST', {
      source_id: visitor.identifier,
      inbox_id: CHATWOOT_INBOX_ID,
      status: 'open'
    });

    // Add message to conversation
    const msg = await chatwootRequest(`/conversations/${conv.id}/messages`, 'POST', {
      content: message,
      message_type: 'incoming',
      private: false
    });

    res.json({ ok: true, conversation_id: conv.id, message: msg });
  } catch (err) {
    console.error('Widget conversation error:', err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

// WEBHOOK ENDPOINT - Recibe respuestas de Chatwoot
app.post('/chatwoot/webhook', async (req, res) => {
  try {
    console.log('🔔 Webhook received from Chatwoot');
    console.log('Event:', req.body.event);

    // Solo procesamos mensajes creados
    if (req.body.event === 'message_created') {
      const message = req.body;

      // Solo procesamos mensajes salientes (del agente)
      if (message.message_type === 'outgoing') {
        console.log(`📤 Agent message: "${message.content?.substring(0, 50)}..." in conversation ${message.conversation?.id}`);
        // El polling se encargará de traer este mensaje
        // Solo loggeamos para debugging
      }
    }

    // Siempre respondemos 200 OK para que Chatwoot sepa que recibimos el webhook
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(200).json({ success: true }); // Aún así respondemos OK
  }
});

// 3. POLL MESSAGES
app.get('/api/chat/conversations/:conversationId/messages', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await chatwootRequest(`/conversations/${conversationId}/messages`);

    // Log detallado para debugging
    console.log(`📨 Polling conversation ${conversationId}: ${messages.payload?.length || 0} messages`);
    if (messages.payload && messages.payload.length > 0) {
      messages.payload.forEach(msg => {
        console.log(`  - ${msg.message_type}: "${msg.content?.substring(0, 50)}..." (ID: ${msg.id})`);
      });
    }

    res.json(messages.payload);
  } catch (error) {
    console.error('Poll error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mode: 'API_CHANNEL', inbox: CHATWOOT_INBOX_ID });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', async () => {
  console.log(`Server running on port ${PORT}`);

  // Self-test Chatwoot connection on startup
  try {
    console.log('🧪 Running startup Chatwoot connection test...');
    const profile = await chatwootRequest('/profile'); // This endpoint doesn't use account_id usually, wait.
    // Profile endpoint is /profile, but chatwootRequest adds /accounts/1 prefix.
    // Let's try a safe endpoint like /contacts/search?q=test which we know works via curl
    // But chatwootRequest adds /accounts/1 prefix.
    // Let's try searching for a dummy contact.
    console.log('🧪 Testing /contacts/search...');
    await chatwootRequest('/contacts/search?q=startup_test');
    console.log('✅ Startup Chatwoot connection test PASSED');
  } catch (e) {
    console.error('❌ Startup Chatwoot connection test FAILED:', e.message);
  }
});