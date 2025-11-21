import { test, expect } from '@playwright/test';

const mockIdentify = {
  source_id: '5512345678',
  identifier: '5512345678',
  identifier_hash: 'mockedhash1234567890',
  name: 'Test User',
  phone: '5512345678',
  contact_id: 123
};

test('chat gating and session persistence', async ({ page }) => {
  // Clear both localStorage AND cookies BEFORE loading the page
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.context().clearCookies();
  // Reload page to ensure component initializes with clean state
  await page.reload();

  // Step 1: Verify textarea is initially disabled
  const textarea = page.locator('textarea');
  await expect(textarea).toBeDisabled();

  // Setup API mocks
  await page.route('**/api/identify', async (route) => {
    const body = await route.request().postDataJSON();
    expect(body.acceptedTerms).toBeTruthy();
    route.fulfill({ status: 200, body: JSON.stringify(mockIdentify) });
  });

  await page.route('**/api/chat/message', async (route) => {
    const body = await route.request().postDataJSON();
    expect(body.source_id).toBe(mockIdentify.identifier);
    expect(body.message).toContain('mensaje de prueba');
    route.fulfill({
      status: 200,
      body: JSON.stringify({
        conversation_id: 1,
        message: 'Message sent successfully'
      })
    });
  });

  // Step 2: Programmatically identify the user (simulating what the modal does)
  await page.evaluate(async (mockData) => {
    const response = await fetch('/api/identify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: mockData.name,
        phone: mockData.phone,
        acceptedTerms: true
      })
    });
    const data = await response.json();
    localStorage.setItem('scAIe_source_id', data.source_id);
    localStorage.setItem('scAIe_name', data.name);
    localStorage.setItem('scAIe_contact_id', data.contact_id.toString());
    localStorage.setItem('scAIe_identifier_hash', data.identifier_hash);

    // Trigger a page event to update React state
    window.location.reload();
  }, mockIdentify);

  // Wait for page to reload
  await page.waitForLoadState('networkidle');

  // Step 3: After identification, textarea should be enabled
  await expect(textarea).toBeEnabled({ timeout: 5000 });

  // Step 4: Type and send a message
  await textarea.fill('mensaje de prueba desde e2e');
  await page.getByRole('button', { name: 'Enviar' }).click();

  // Step 5: Verify message appears in the chat
  await expect(page.locator('.bubble.user')).toContainText('mensaje de prueba', { timeout: 5000 });

  // Step 6: Verify localStorage was persisted
  const storedSourceId = await page.evaluate(() => localStorage.getItem('scAIe_source_id'));
  expect(storedSourceId).toBe(mockIdentify.source_id);

  const storedHash = await page.evaluate(() => localStorage.getItem('scAIe_identifier_hash'));
  expect(storedHash).toBe(mockIdentify.identifier_hash);
});
