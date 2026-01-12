const { test, expect } = require('@playwright/test');
const DashboardPage = require('../pages/DashboardPage');
const TaskBotPage = require('../pages/TaskBotPage');
const testData = require('../utils/testData');

test('Use Case 1: Create Message Box Task Bot', async ({ page }) => {

  // ✅ Step 1: Open post-login Automation page
  await page.goto('https://community.cloud.automationanywhere.digital/#/automation');

  // ✅ Assertion: user is already logged in
  await expect(page.getByRole('link', { name: 'Automation', exact: true })).toBeVisible({ timeout: 30000 });

  // Step 2: Navigate to Task Bot creation
  const dashboardPage = new DashboardPage(page);
  await dashboardPage.navigateToTaskBotCreation();

  // Step 3: Create Task Bot
  const taskBotPage = new TaskBotPage(page);
  await taskBotPage.createTask(
    testData.taskName,
    testData.taskDescription
  );

  // Step 4: Add Message Box action and configure it
  await taskBotPage.addMessageBoxAction();
  await taskBotPage.configureMessageBox({
    title: testData.messageTitle,
    message: testData.messageText
  });

  // Step 5: Save configuration
  await taskBotPage.saveTask(testData.taskName);

  // Final validations: open saved task and verify Message Box config values
  await taskBotPage.verifySavedMessageBoxConfig(testData.taskName, testData.messageTitle, testData.messageText);

  // Run the bot and assert the Message Box modal appears (full functional validation)
  await taskBotPage.runAndAssertMessageBox(testData.messageTitle, testData.messageText);
});
