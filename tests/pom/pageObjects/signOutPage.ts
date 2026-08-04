import { expect, type Page } from '@playwright/test';

export class SignOutPage {
  constructor(private readonly page: Page) {}

  async signOut() {
    const signOutLink = this.page.getByRole('link', { name: /sign out/i }).first();
    await expect(signOutLink).toBeVisible({ timeout: 15000 });
    await signOutLink.click();
  }

  async expectSignedOut() {
    await expect(this.page.locator('body')).toContainText(/signed out|sign in|log in|welcome/i, { timeout: 10000 });
  }
}
