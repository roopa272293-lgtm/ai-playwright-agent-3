import { expect, test, type TestInfo } from '@playwright/test';
import { LoginPage } from './pageObjects/loginPage';
import { DashboardPage } from './pageObjects/dashboardPage';
import { MapPage } from './pageObjects/mapPage';
import { SignOutPage } from './pageObjects/signOutPage';
import { testData } from './testData/testData';

test.describe('Roadworks sandbox POM flow', () => {
  test('signs in, opens the map, and signs out', async ({ page }, testInfo: TestInfo) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const mapPage = new MapPage(page);
    const signOutPage = new SignOutPage(page);

    try {
      await loginPage.goto(testData.baseUrl);
      await expect(page).toHaveTitle(/sign in/i);
      await loginPage.expectSignInPageVisible();
      await loginPage.acceptCookiesIfVisible();
      await loginPage.login(testData.email, testData.password);

      await dashboardPage.expectDashboardVisible();
      await mapPage.openMap();
      await signOutPage.signOut();
      await signOutPage.expectSignedOut();
    } catch (error) {
      const screenshotPath = testInfo.outputPath('failure.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('failure-screenshot', { path: screenshotPath, contentType: 'image/png' });
      throw error;
    } finally {
      await page.close();
    }
  });
});
