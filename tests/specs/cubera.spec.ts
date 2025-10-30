import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('Cubera site navigation test', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.verifyMainHeading();
  await homePage.navigateMenus();
});
