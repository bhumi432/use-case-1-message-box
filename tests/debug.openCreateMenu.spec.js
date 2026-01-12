const { test } = require('@playwright/test');

test('Debug: open Create menu and inspect items', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');
  await page.waitForTimeout(2000);

  // Navigate to repository view (Task Bot area)
  const automationLink = page.getByRole('link', { name: 'Automation' });
  await automationLink.first().click();
  await page.waitForTimeout(1000);

  const taskBotText = page.locator('text=Task Bot');
  if (await taskBotText.count() > 0) await taskBotText.first().click();
  await page.waitForTimeout(1000);

  // Click the Create toolbar button
  const createBtn = page.locator('button[name="createOptions"], button[aria-label="Create"]');
  console.log('createBtn count:', await createBtn.count());
  if (await createBtn.count() > 0) {
    await createBtn.first().click();
    console.log('Clicked create button');
  } else {
    console.log('No create button found');
  }

  await page.waitForTimeout(800);

  // Dump dropdown/menu content: find visible elements that contain 'Task' or 'Message'
  const createItems = await page.$$eval('*', els => els.filter(e => /Task|Message|Bot/i.test(e.innerText)).map(e => ({ tag: e.tagName, text: e.innerText.trim().slice(0,200), outer: e.outerHTML.slice(0,500) })).slice(0,100));
  console.log('Create-related elements (sample):', createItems.slice(0,40));

  // Specifically print elements that have attribute name or data-path containing 'task'
  const namedElements = await page.$$eval('[name], [data-path], [data-action]', els => els.filter(e => /(task|createTaskbot)/i.test((e.getAttribute('name')||'') + (e.getAttribute('data-path')||'') + (e.getAttribute('data-action')||'')).map(e => ({ name: e.getAttribute('name'), dataPath: e.getAttribute('data-path'), dataAction: e.getAttribute('data-action'), text: e.innerText.trim().slice(0,200), outer: e.outerHTML.slice(0,400) })));
  console.log('Named elements (task/create related):', namedElements.slice(0,40));

  await page.screenshot({ path: 'debug_create_menu.png', fullPage: true });
  await page.waitForTimeout(8000);
});