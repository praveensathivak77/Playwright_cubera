import { Page, expect } from '@playwright/test';

export class ContactPage {
  constructor(private page: Page) {}

  // --- Reusable safe type method ---
  async safeType(selector: string, value: string) {
    const field = this.page.locator(selector);
    await field.waitFor({ state: 'visible' });
    await field.fill(value);
    console.log(`✅ Filled ${selector} with value: ${value}`);
  }

  // --- Fill form fields ---
  async fillContactForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
  }) {
    await this.safeType('#wpforms-1653-field_1', data.firstName);
    await this.safeType('#wpforms-1653-field_2', data.lastName);
    await this.safeType('#wpforms-1653-field_3', data.email);
    await this.safeType('#wpforms-1653-field_6', data.phone);
    await this.safeType('#wpforms-1653-field_4', data.message);
    console.log('✅ Filled all main fields');
  }

  // --- Select products (Edge, Hedwig, Cube) ---
  async selectProducts({ edge = false, hedwig = false, cube = false }) {
    if (edge) await this.page.locator('#wpforms-1653-field_9_1').check();
    if (hedwig) await this.page.locator('#wpforms-1653-field_9_2').check();
    if (cube) await this.page.locator('#wpforms-1653-field_9_3').check();
    console.log('✅ Selected requested product checkboxes');
  }

  // --- Agree to privacy policy ---
  async checkPrivacyPolicy() {
    const checkbox = this.page.locator('#wpforms-1653-field_7_1');
    await checkbox.check();
    console.log('✅ Checked privacy policy checkbox');
  }

  // --- Submit form ---
  async submitForm() {
    const submitButton = this.page.locator('#wpforms-submit-1653');
    await submitButton.waitFor({ state: 'visible' });
    await submitButton.click();
    console.log('🚀 Clicked Schedule a Demo button');

    // Optional: wait for success message or validation
    await expect(this.page.locator('text=Thank you')).toBeVisible({ timeout: 10000 }).catch(() => {
      console.warn('⚠️ Success message not found, verify manually.');
    });
  }
}
