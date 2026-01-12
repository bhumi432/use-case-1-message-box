const { test, expect } = require('@playwright/test');

test('Save login session', async ({ page }) => {

  // ✅ Correct Control Room URL
  await page.goto('https://community.cloud.automationanywhere.digital');

  // 🔴 MANUAL STEP:
  // Enter email
  // Enter password
  // Solve captcha (if shown)
  // Click Login

  // ✅ Wait until dashboard is fully loaded
  await page.waitForSelector('text=Automation', {
    timeout: 90000
  });

  // ✅ Save authentication session
  await page.context().storageState({
    path: 'auth.json'
  });
});
