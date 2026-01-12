const { chromium } = require('@playwright/test');

module.exports = async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Open application (use the cloud Control Room URL)
  await page.goto('https://community.cloud.automationanywhere.digital');

  if (process.env.AA_USER && process.env.AA_PASS) {
    try {
      // Attempt programmatic login. Selectors are best-effort and may need adjustment if the site uses nonstandard inputs or captcha.
      await page.fill('input[type="email"]', process.env.AA_USER);
      await page.fill('input[type="password"]', process.env.AA_PASS);
      // Try common login button labels
      await page.click('button:has-text("Sign in")').catch(() => page.click('button:has-text("Login")'));
      await page.waitForSelector('text=Automation', { timeout: 120000 });
      console.log('Programmatic login succeeded - saving auth state.');
    } catch (err) {
      console.log('Programmatic login failed or additional steps required (captcha). Please login manually...');
      await page.waitForSelector('text=Automation', { timeout: 120000 });
    }
  } else {
    console.log('Please login manually...');
    await page.waitForSelector('text=Automation', { timeout: 120000 });
  }

  // ✅ SAVE SESSION
  await context.storageState({ path: 'auth.json' });

  await browser.close();
};
