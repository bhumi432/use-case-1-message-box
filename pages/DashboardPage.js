const { expect } = require('@playwright/test');

class DashboardPage {
  constructor(page) {
    this.page = page;

    // use role-based locators to avoid ambiguous text matches
    this.automationMenu = page.getByRole('link', { name: 'Automation', exact: true });
    this.createDropdown = page.getByRole('button', { name: 'Create', exact: true });
    this.taskBotOption = page.getByRole('link', { name: 'Task Bot', exact: true });
  }

  async navigateToTaskBotCreation() {
    // Try primary locator first
    try {
      await expect(this.automationMenu).toBeVisible({ timeout: 15000 });
      await this.automationMenu.click();
    } catch (err) {
      // fallback: try title attribute anchor or other pathfinder button
      const altAutomation = this.page.locator('a[title="Automation"], a[aria-label="Automation"]');
      if (await altAutomation.count()) {
        await altAutomation.first().click();
      } else {
        throw err;
      }
    }

    // Click Create dropdown (primary)
    try {
      await expect(this.createDropdown).toBeVisible({ timeout: 10000 });
      await this.createDropdown.click();
    } catch (err) {
      const altCreate = this.page.locator('button:has-text("Create"), button[aria-label="Create"]');
      if (await altCreate.count()) {
        await altCreate.first().click();
      } else {
        throw err;
      }
    }

    // Try to click Task Bot option with several fallbacks
    const taskBotSelectors = ['text=Task Bot', 'a[title="Task Bot"]', 'button:has-text("Task Bot")'];
    let clicked = false;
    for (const sel of taskBotSelectors) {
      const loc = this.page.locator(sel);
      if (await loc.count()) {
        await expect(loc.first()).toBeVisible({ timeout: 15000 });
        await loc.first().click();
        clicked = true;
        break;
      }
    }

    if (!clicked) {
      throw new Error('Unable to find Task Bot option in Create dropdown');
    }
  }
}

module.exports = DashboardPage;
