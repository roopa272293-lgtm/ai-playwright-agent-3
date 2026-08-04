import { expect, type Page } from '@playwright/test';

export class WidgetPage {
  constructor(private readonly page: Page) {}

  async fillFirstEditableField(value: string) {
    const editableField = this.page.locator('input:not([type="hidden"]), textarea, select').first();
    await expect(editableField).toBeVisible({ timeout: 10000 });
    await editableField.fill(value);
  }

  async submitChanges() {
    const submitButton = this.page.getByRole('button', { name: /update|submit/i }).first();
    await expect(submitButton).toBeVisible({ timeout: 10000 });
    await submitButton.click();
  }

  async expectSuccessMessage() {
    await expect(this.page.locator('body')).toContainText(/success|updated|saved|submitted|complete|done/i, { timeout: 15000 });
  }
}
