const { expect } = require('@playwright/test');

class TaskBotPage {
  constructor(page) {
    this.page = page;

    this.taskNameInput = page.locator('#task-name');
    this.taskDescriptionInput = page.locator('#task-description');
    this.createButton = page.locator('button:has-text("Create")');

    this.actionsSearch = page.locator('input[placeholder="Search actions"]');
    this.messageBoxAction = page.locator('text=Message Box');

    // Message Box configuration panel locators
    this.actionConfigPanel = page.locator('text=Message Box Properties');
    this.configTitle = page.locator('label:has-text("Title") >> input');
    this.configMessage = page.locator('label:has-text("Message") >> textarea');
    this.configSave = page.locator('button:has-text("Save")');

    this.saveButton = page.locator('button:has-text("Save")');
    this.successToast = page.locator('div[role="status"]');
  }

  async createTask(name, description) {
    // The form may take time to render after navigation; use a longer timeout
    // If the known selectors don't exist, try heuristics to find name/description inputs
    let nameInput = this.taskNameInput;
    if (!(await nameInput.count())) {
      // try placeholder or name-based heuristics
      const heuristics = ['input[placeholder*="name"]', 'input[placeholder*="Task"]', 'input[name*="name"]', 'input[id*="name"]'];
      for (const sel of heuristics) {
        const loc = this.page.locator(sel);
        if (await loc.count()) {
          nameInput = loc.first();
          break;
        }
      }
    }

    await expect(nameInput).toBeVisible({ timeout: 15000 });
    await nameInput.fill(name);
    await expect(nameInput).toHaveValue(name);

    let descInput = this.taskDescriptionInput;
    if (!(await descInput.count())) {
      const heuristics = ['textarea[placeholder*="description"]', 'input[placeholder*="description"]', 'textarea[name*="description"]', 'input[id*="description"]'];
      for (const sel of heuristics) {
        const loc = this.page.locator(sel);
        if (await loc.count()) {
          descInput = loc.first();
          break;
        }
      }
    }

    await expect(descInput).toBeVisible({ timeout: 10000 });
    await descInput.fill(description);
    await expect(descInput).toHaveValue(description);

    await this.createButton.click();
  }

  async addMessageBoxAction() {
    await expect(this.actionsSearch).toBeVisible();
    await this.actionsSearch.fill('Message Box');

    await expect(this.messageBoxAction).toBeVisible();
    await this.messageBoxAction.dblclick();

    // Wait for configuration panel to appear after adding the action
    await expect(this.actionConfigPanel).toBeVisible();
  }

  async configureMessageBox({ title, message }) {
    await expect(this.actionConfigPanel).toBeVisible();

    await expect(this.configTitle).toBeVisible();
    if (title) {
      await this.configTitle.fill(title);
      await expect(this.configTitle).toHaveValue(title);
    }

    await expect(this.configMessage).toBeVisible();
    if (message) {
      await this.configMessage.fill(message);
      await expect(this.configMessage).toHaveValue(message);
    }

    await this.configSave.click();

    // Verify action appears in the flow (uses title or message as visible anchor)
    if (title) {
      await expect(this.page.locator(`text=${title}`)).toBeVisible();
    } else {
      await expect(this.page.locator(`text=${message}`)).toBeVisible();
    }
  }

  async saveTask(expectedTaskName, expectedSuccessText) {
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();

    // If an exact success message is provided, assert it; otherwise assert generic saved/created text
    if (expectedSuccessText) {
      await expect(this.successToast).toContainText(expectedSuccessText);
    } else {
      await expect(this.successToast).toContainText(/(saved|created)/i);
    }

    // Additionally assert the created task is visible in the list for persistence
    if (expectedTaskName) {
      await expect(this.page.locator(`text=${expectedTaskName}`)).toBeVisible({ timeout: 20000 });
    }
  }

  async verifySavedMessageBoxConfig(taskName, expectedTitle, expectedMessage) {
    // Click the saved task in the list and verify its details
    const taskItem = this.page.locator(`text=${taskName}`);
    await expect(taskItem).toBeVisible({ timeout: 15000 });
    await taskItem.click();

    // Wait for a task detail panel or header that contains the task name
    const taskHeader = this.page.locator(`text=${taskName}`);
    await expect(taskHeader).toBeVisible({ timeout: 10000 });

    // Check that the Message Box action and its configured values are present
    if (expectedTitle) {
      await expect(this.page.locator(`text=${expectedTitle}`)).toBeVisible({ timeout: 10000 });
    }
    if (expectedMessage) {
      await expect(this.page.locator(`text=${expectedMessage}`)).toBeVisible({ timeout: 10000 });
    }
  }

  async runAndAssertMessageBox(expectedTitle, expectedMessage) {
    // Click Run (toolbar) and wait for bot to start
    let runBtn = this.page.getByRole('button', { name: 'Run' });
    if (!(await runBtn.count())) runBtn = this.page.locator('button:has-text("Run")');
    await expect(runBtn.first()).toBeVisible({ timeout: 10000 });
    await runBtn.first().click();

    // Wait for bot running indicator if present
    const botRunning = this.page.locator('text=Bot running');
    if (await botRunning.count()) {
      await expect(botRunning.first()).toBeVisible({ timeout: 20000 });
    }

    // Wait for Message Box modal content
    if (expectedTitle) {
      await expect(this.page.locator(`text=${expectedTitle}`)).toBeVisible({ timeout: 30000 });
    }
    if (expectedMessage) {
      await expect(this.page.locator(`text=${expectedMessage}`)).toBeVisible({ timeout: 30000 });
    }

    // If neither expected text is provided, wait for any dialog to appear
    if (!expectedTitle && !expectedMessage) {
      const dialog = this.page.getByRole('dialog').first();
      await expect(dialog).toBeVisible({ timeout: 30000 });
    }

    // Close the message box (if a Close button exists) or press Escape
    const closeBtn = this.page.getByRole('button', { name: 'Close' });
    if (await closeBtn.count()) {
      await closeBtn.first().click();
    } else {
      await this.page.keyboard.press('Escape');
    }
  }
}

module.exports = TaskBotPage;
