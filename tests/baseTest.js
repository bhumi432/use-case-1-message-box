const { test, expect } = require('@playwright/test');

exports.test = test.extend({
  page: async ({ page }, use) => {
    // Navigate directly to post-login page
    await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

    // Assert user is already logged in
    await expect(page.locator('text=Automation')).toBeVisible();

    await use(page);
  }
});

exports.expect = expect;
