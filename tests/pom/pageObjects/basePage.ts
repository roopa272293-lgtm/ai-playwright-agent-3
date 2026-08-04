import { expect, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async waitForPageReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async takeScreenshot(name: string, testInfo: { outputPath: (s: string) => string; attach: (name: string, options: { path: string; contentType: string }) => Promise<void> }) {
    const screenshotPath = testInfo.outputPath(`${name}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach(name, { path: screenshotPath, contentType: 'image/png' });
  }
}
