import { expect, type Page } from '@playwright/test';

export class MapPage {
  constructor(private readonly page: Page) {}

  async openMap() {
    const mapButton = this.page.getByRole('link', { name: /map/i }).first();
    await expect(mapButton).toBeVisible({ timeout: 15000 });
    await mapButton.click();
  }
}
