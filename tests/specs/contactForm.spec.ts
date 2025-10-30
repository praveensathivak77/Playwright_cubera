import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { ContactPage } from '../pages/contact.page';
import { validContactData, invalidContactData } from '../data/contactData';


test.describe('Cubera Contact Form Tests', () => {
  test('Submit valid data for Edge', async ({ page }) => {
    const home = new HomePage(page);
    const contact = new ContactPage(page);

    await home.goto();
    await home.verifyMainHeading();
    await home.navigateMenus();

    await contact.fillContactForm(validContactData.edge);
    await contact.selectProducts({ edge: true });
    await contact.checkPrivacyPolicy();
    await contact.submitForm();
  });

  test('Submit valid data for Hedwig', async ({ page }) => {
    const home = new HomePage(page);
    const contact = new ContactPage(page);

    await home.goto();
    await home.verifyMainHeading();
    await home.navigateMenus();

    await contact.fillContactForm(validContactData.hedwig);
    await contact.selectProducts({ hedwig: true });
    await contact.checkPrivacyPolicy();
    await contact.submitForm();
  });

  test('Submit valid data for Cube', async ({ page }) => {
    const home = new HomePage(page);
    const contact = new ContactPage(page);

    await home.goto();
    await home.verifyMainHeading();
    await home.navigateMenus();

    await contact.fillContactForm(validContactData.cube);
    await contact.selectProducts({ cube: true });
    await contact.checkPrivacyPolicy();
    await contact.submitForm();
  });

  test('Submit invalid data (validation check)', async ({ page }) => {
    const home = new HomePage(page);
    const contact = new ContactPage(page);

    await home.goto();
    await home.verifyMainHeading();
    await home.navigateMenus();

    await contact.fillContactForm(invalidContactData);
    await contact.selectProducts({ edge: true });
    await contact.checkPrivacyPolicy();
    await contact.submitForm();

    // Expect form not to submit (add your validation check here)
    await page.waitForTimeout(2000);
    console.log('⚠️ Invalid data test completed — check for validation messages.');
  });
});
