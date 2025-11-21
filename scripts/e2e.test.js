const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Visit the local dev site
  await page.goto('http://localhost:3000');

  // Clear storage
  await page.evaluate(() => localStorage.clear());

  // Click the first suggestion button (should call handleSendMessage -> open modal)
  await page.waitForSelector('button');
  const buttons = await page.$$('button');
  // find the suggestion button with text 'Calcula mi Retorno de Inversión' (or first suggestion)
  await buttons[0].click();

  // Wait for modal
  await page.waitForSelector('form');

  // Fill name and phone and accept terms
  await page.fill('input[placeholder="Tu Nombre"]', 'E2E Test');
  await page.fill('input[placeholder="Celular (Opcional)"]', '5512345678');
  // Accept terms checkbox: click the terms container
  await page.click('div[role="dialog"] div:has-text("Acepto")');

  // Click the start button
  await page.click('button:has-text("Comenzar Chat")');

  // Wait for identify network request or localStorage update
  await page.waitForTimeout(1000);

  const identifier_hash = await page.evaluate(() => localStorage.getItem('scAIe_identifier_hash'));
  console.log('identifier_hash:', identifier_hash);

  if (!identifier_hash) {
    console.error('E2E: identifier_hash not set');
    process.exit(1);
  }

  console.log('E2E: Success, identifier_hash exists');
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
