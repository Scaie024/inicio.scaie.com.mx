// Public client-side config read from Vite env variables
// For prototyping we provide client-side constants; in production these should be VITE_* environment variables.
export const CHATWOOT_BASE_URL = 'https://chatwoot.scaie.com.mx' || import.meta.env.VITE_CHATWOOT_BASE_URL || 'https://chatwoot.example.com';
export const CHATWOOT_INBOX_ID = import.meta.env.VITE_CHATWOOT_INBOX_ID || 'CHANGEME';
// WARNING: Hardcoding API tokens on the client is insecure. This is only for immediate prototyping.
export const CHATWOOT_API_TOKEN = 'eLDcdQegUGSQnHDX3cbBKGEp';
// Validation key is secret and should NOT be exposed to the client; only kept for development fallback
export const CHATWOOT_VALIDATION_KEY = import.meta.env.VITE_CHATWOOT_VALIDATION_KEY || '';
export const POLLING_INTERVAL = 3000;

