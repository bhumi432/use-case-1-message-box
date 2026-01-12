const { test } = require('@playwright/test');
const DashboardPage = require('../pages/DashboardPage');

test('Pause for interactive inspection of Task Bot creation UI', async ({ page }) => {
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.navigateToTaskBotCreation();

  // Pause so you can use Playwright inspector / DevTools to inspect the page
  console.log('Pausing for interactive inspection. Use the Playwright Inspector to inspect elements and copy selectors.');
  await page.pause();
});