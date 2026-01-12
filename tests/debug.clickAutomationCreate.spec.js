const { test } = require('@playwright/test');

test('Debug: click Automation -> Create -> Task Bot and dump DOM', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');
  await page.waitForTimeout(5000);

  // Click Automation using role-based locator (more reliable)
  const automationLink = page.getByRole('link', { name: 'Automation' });
  console.log('Automation link count:', await automationLink.count());
  if (await automationLink.count() > 0) {
    await automationLink.first().click();
    console.log('Clicked Automation link, URL:', page.url());
  } else {
    console.log('Automation link not found via role');
  }

  // Click Create button (role-based prefered)
  const createBtn = page.getByRole('button', { name: 'Create' });
  if (await createBtn.count() > 0) {
    await createBtn.first().click();
    console.log('Clicked Create button (by role)');
  } else {
    const createBtn2 = page.locator('button:has-text("Create")');
    if (await createBtn2.count() > 0) {
      await createBtn2.first().click();
      console.log('Clicked Create button (by text)');
    } else {
      console.log('Create button not found');
    }
  }

  await page.waitForTimeout(2000);

  // Try to find Task Bot option via role or text
  const taskBotRole = page.getByRole('link', { name: 'Task Bot' });
  if (await taskBotRole.count() > 0) {
    console.log('Task Bot (role) count:', await taskBotRole.count());
    await taskBotRole.first().click();
    console.log('Clicked Task Bot via role; URL now:', page.url());
  } else {
    const taskBotText = page.locator('text=Task Bot');
    console.log('Task Bot (text) count:', await taskBotText.count());
    if (await taskBotText.count() > 0) {
      await taskBotText.first().click();
      console.log('Clicked Task Bot via text; URL now:', page.url());
    } else {
      console.log('Task Bot option not found after clicking Create');
    }
  }

  // Dump some DOM snippets near the main content area
  const mainHtml = await page.locator('main, body, #root').first().innerHTML();
  console.log('Main HTML snippet (first 2000 chars):', mainHtml.slice(0, 2000));

  const inputs = await page.$$eval('input, textarea', els => els.map(e => ({ tag: e.tagName, id: e.id || null, name: e.name || null, placeholder: e.placeholder || null, outer: e.outerHTML.slice(0,200) })));
  console.log('Inputs found:', inputs.slice(0,50));

  await page.screenshot({ path: 'debug_after_clicks.png', fullPage: true });
  await page.waitForTimeout(8000);
});