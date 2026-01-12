const { expect } = require('@playwright/test');

class AutomationPage {
  constructor(page) {
    this.page = page;

    this.createBtn = page.locator('button:has-text("Create")');
    this.taskBotOption = page.locator('text=Task Bot');
  }

  async openCreateTaskBot() {
    await expect(this.createBtn).toBeVisible();
    await this.createBtn.click();

    await expect(this.taskBotOption).toBeVisible();
    await this.taskBotOption.click();
  }
}

module.exports = AutomationPage;
