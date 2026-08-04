import { expect, test, type TestInfo } from '@playwright/test';
import { LoginPage } from '../pageObjects/loginPage';
import { DashboardPage } from '../pageObjects/dashboardPage';
import { MapPage } from '../pageObjects/mapPage';
import { SignOutPage } from '../pageObjects/signOutPage';
import { testData } from '../testData/testData';

// Test Case 1: Launch the application and verify the login page
test('TC01 - Launch application and verify login page', async ({ page }, testInfo: TestInfo) => {
  const loginPage = new LoginPage(page);

  try {
    await loginPage.goto(testData.baseUrl);
    await expect(page).toHaveTitle(/sign in/i);
    await loginPage.expectSignInPageVisible();
  } catch (error) {
    await page.screenshot({ path: testInfo.outputPath('TC01-failure.png'), fullPage: true });
    throw error;
  }
});

// Test Case 2: Login and verify dashboard access
test('TC02 - Login and verify dashboard access', async ({ page }, testInfo: TestInfo) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  try {
    await loginPage.goto(testData.baseUrl);
    await loginPage.acceptCookiesIfVisible();
    await loginPage.login(testData.email, testData.password);
    await dashboardPage.expectDashboardVisible();
  } catch (error) {
    await page.screenshot({ path: testInfo.outputPath('TC02-failure.png'), fullPage: true });
    throw error;
  }
});

// Test Case 3: Click map and verify navigation
test('TC03 - Click map and verify map navigation', async ({ page }, testInfo: TestInfo) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const mapPage = new MapPage(page);

  try {
    await loginPage.goto(testData.baseUrl);
    await loginPage.acceptCookiesIfVisible();
    await loginPage.login(testData.email, testData.password);
    await dashboardPage.expectDashboardVisible();
    await mapPage.openMap();
    await expect(page.locator('body')).toBeVisible();
  } catch (error) {
    await page.screenshot({ path: testInfo.outputPath('TC03-failure.png'), fullPage: true });
    throw error;
  }
});

// Test Case 4: Sign out from the dashboard
test('TC04 - Sign out from the dashboard', async ({ page }, testInfo: TestInfo) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const mapPage = new MapPage(page);
  const signOutPage = new SignOutPage(page);

  try {
    await loginPage.goto(testData.baseUrl);
    await loginPage.acceptCookiesIfVisible();
    await loginPage.login(testData.email, testData.password);
    await dashboardPage.expectDashboardVisible();
    await mapPage.openMap();
    await signOutPage.signOut();
    await signOutPage.expectSignedOut();
  } catch (error) {
    await page.screenshot({ path: testInfo.outputPath('TC04-failure.png'), fullPage: true });
    throw error;
  } finally {
    await page.close();
  }
});
