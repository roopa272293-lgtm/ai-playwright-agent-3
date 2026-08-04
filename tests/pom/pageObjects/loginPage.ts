import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async expectSignInPageVisible() {
    await expect(this.page.getByRole('heading', { name: /sign in/i })).toBeVisible();
    await expect(this.page.locator('input[type="email"]').first()).toBeVisible();
    await expect(this.page.locator('input[type="password"]').first()).toBeVisible();
  }

  async acceptCookiesIfVisible() {
    const acceptButton = this.page.getByRole('button', { name: /accept additional cookies/i });
    if (await acceptButton.isVisible().catch(() => false)) {
      await acceptButton.click();
    }
  }

  async login(email: string, password: string) {
    await this.page.locator('input[type="email"]').first().fill(email);
    await this.page.locator('input[type="password"]').first().fill(password);
    await this.page.getByRole('button', { name: /sign in/i }).click();
  }
}
