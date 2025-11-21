// Native fetch test


const CHATWOOT_BASE_URL = process.env.CHATWOOT_BASE_URL || 'https://chatwoot.example.com';
const CHATWOOT_API_TOKEN = process.env.CHATWOOT_API_TOKEN || process.env.CHATWOOT_API_KEY || 'CHANGEME';
const CHATWOOT_ACCOUNT_ID = process.env.CHATWOOT_ACCOUNT_ID || '1';

async function test() {
    const url = `${CHATWOOT_BASE_URL}/api/v1/accounts/${CHATWOOT_ACCOUNT_ID}/contacts`;
    console.log('Testing URL:', url);

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'api_access_token': CHATWOOT_API_TOKEN,
                'Content-Type': 'application/json',
                'User-Agent': 'scAIe-Test/1.0'
            },
            body: JSON.stringify({
                name: 'Node Fetch Test',
                email: 'nodefetch@test.com',
                identifier: 'node-fetch-id-' + Date.now()
            })
        });

        console.log('Status:', response.status);
        const text = await response.text();
        console.log('Body:', text);
    } catch (e) {
        console.error('Error:', e);
    }
}

test();
