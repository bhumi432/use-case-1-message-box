const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  // ⏱ Test timeout
  timeout: 60000,

  // 🔐 One-time authentication setup
  globalSetup: require.resolve('./global-setup'),

  use: {
    browserName: 'chromium',
    headless: false,

    // 📸 Evidence on failure
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // 🌐 Application base URL
    baseURL: 'https://community.cloud.automationanywhere.digital',

    // ✅ Reuse saved login session
    storageState: 'auth.json'
  }
});

