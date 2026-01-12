const { test, expect } = require('@playwright/test');
const DashboardPage = require('../pages/DashboardPage');
const TaskBotPage = require('../pages/TaskBotPage');

test('Validation: Task name is required', async ({ page }) => {
  // Open Automation page
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.navigateToTaskBotCreation();

  const taskBotPage = new TaskBotPage(page);

  // Attempt to create task without a name
  await taskBotPage.createTask('', 'Some description');

  // Expect some validation or required hint to appear
  // Use a generic pattern; adjust selector if the app shows a different message
  await expect(page.locator('text=required').first()).toBeVisible();
});