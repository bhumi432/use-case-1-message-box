const { test } = require('@playwright/test');

test('Debug: dump Automation page UI', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

  // Wait a little for the dashboard to settle
  await page.waitForTimeout(3000);

  console.log('Current URL:', page.url());

  const bodyText = await page.$$eval('body', els => els.map(e => e.innerText).join('\n').slice(0,8000));
  console.log('Page text snippet (first 8000 chars):\n', bodyText);

  const sidebarLinks = await page.$$eval('a[pathfinder-items__item-button], a[pathfinder-button], a', els =>
    els.slice(0,50).map(a => ({ text: a.innerText?.trim(), title: a.title, ariaLabel: a.getAttribute('aria-label'), href: a.getAttribute('href') }))
  );
  console.log('Some anchor elements:', sidebarLinks.slice(0,50));

  // dump visible elements with class that was seen earlier
  const labels = await page.$$eval('.pathfinder-items__item-label', els => els.map(e => e.innerText));
  console.log('pathfinder-items__item-label texts:', labels.slice(0,50));

  await page.screenshot({ path: 'debug_automation_page.png', fullPage: true });
  await page.waitForTimeout(10000);
});