const { test } = require('@playwright/test');
const DashboardPage = require('../pages/DashboardPage');

test('Debug: inspect Task Bot create view', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.navigateToTaskBotCreation();

  console.log('URL after clicking Task Bot:', page.url());

  // Dump input elements on the page to find task form fields
  const inputs = await page.$$eval('input, textarea', els => els.map(e => ({ tag: e.tagName, type: e.type || null, id: e.id || null, name: e.name || null, placeholder: e.placeholder || null, outerHTML: e.outerHTML })).slice(0,50));
  console.log('Found inputs (first 50):', inputs);

  // Also print visible text elements that might be form labels
  const texts = await page.$$eval('label, h1, h2, h3, span, div', els => els.slice(0,200).map(e => ({ tag: e.tagName, text: e.innerText?.slice(0,80) })));
  console.log('Some text nodes:', texts.slice(0,200));

  // Keep the browser open briefly to allow manual inspection
  await page.waitForTimeout(15000);
});