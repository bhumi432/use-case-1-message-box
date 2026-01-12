const { test } = require('@playwright/test');

test('Debug: find Create buttons in Bots repo view', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');
  await page.waitForTimeout(2000);

  // Navigate to Task Bot via menu
  const automationLink = page.getByRole('link', { name: 'Automation' });
  await automationLink.first().click();
  await page.waitForTimeout(500);

  // Attempt to open Task Bot
  const taskBotText = page.locator('text=Task Bot');
  if (await taskBotText.count() > 0) await taskBotText.first().click();

  await page.waitForTimeout(1500);
  console.log('URL after open:', page.url());

  // Find buttons containing 'Create' or 'New'
  const createButtons = await page.$$eval('button', els => els.filter(b => /Create|New/i.test(b.innerText)).map(b => ({ text: b.innerText.trim(), outer: b.outerHTML.slice(0,500) })));
  console.log('Create/New buttons found:', createButtons);

  // Find elements with 'Create' text
  const createElements = await page.$$eval('*', els => els.filter(e => /\bCreate\b/i.test(e.innerText)).map(e => ({ tag: e.tagName, text: e.innerText.trim().slice(0,200), outer: e.outerHTML.slice(0,500) })).slice(0,50));
  console.log('Create text elements (sample):', createElements.slice(0,20));

  // Also look for links that might open a creation modal
  const links = await page.$$eval('a', els => els.filter(a => /Create/i.test(a.innerText)).map(a => ({ href: a.getAttribute('href'), text: a.innerText, outer: a.outerHTML.slice(0,300) })));
  console.log('Links with Create text:', links);

  await page.screenshot({ path: 'debug_create_buttons.png', fullPage: true });
  await page.waitForTimeout(8000);
});