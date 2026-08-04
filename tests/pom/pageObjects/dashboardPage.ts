import { expect, type Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  async expectDashboardVisible() {
    await expect(this.page).toHaveURL(/dashboard/i);
    await expect(this.page.locator('main')).toBeVisible();
  }

  async clickFirstWidget() {
    const widget = this.page.locator('main button, main [role="button"], main a, main [data-testid*="widget"], main [class*="widget"], main [class*="card"]').filter({ hasText: /.+/ }).first();
    await expect(widget).toBeVisible({ timeout: 15000 });
    await widget.click();
  }
}
