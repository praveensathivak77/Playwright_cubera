import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://cubera.co/', { waitUntil: 'networkidle' });
    console.log('✅ Opened Cubera website');
  }

  async verifyMainHeading() {
    await expect(
      this.page.locator('h1:has-text("Building the AdTech Ecosystem for the Future")')
    ).toBeVisible({ timeout: 20000 });
    console.log('✅ Verified main heading');
  }

  async navigateMenus() {
    // --- OUR SOLUTIONS ---
    await this.page.hover('li#menu-item-607 > a.menu-link');
    await this.page.click('li#menu-item-607 > a.menu-link');
    console.log('✅ Hovered & clicked Our Solutions');
    await this.page.waitForTimeout(1000);

    // --- OUR PLATFORMS ---
    await this.page.hover('li#menu-item-1557 > a.menu-link');
    await this.page.click('li#menu-item-1557 > a.menu-link');
    console.log('✅ Hovered & clicked Our Platforms');
    await this.page.waitForTimeout(1000);

    // --- INSIGHTS ---
    await this.page.hover('li#menu-item-2254 > a.menu-link');
    await this.page.click('li#menu-item-2254 > a.menu-link');
    console.log('✅ Hovered & clicked Insights');
    await this.page.waitForTimeout(1000);

    // --- ACADEMY ---
    await this.page.hover('li#menu-item-1880 > a.menu-link');
    await this.page.click('li#menu-item-1880 > a.menu-link');
    console.log('✅ Hovered & clicked Academy');
    await this.page.waitForTimeout(1000);

   // --- ABOUT ---
    await this.page.hover('li#menu-item-1592 > a.menu-link');
    const aboutToggle = this.page.locator('li#menu-item-1592 button.ast-menu-toggle');

    // Click toggle only if visible
    if (await aboutToggle.isVisible()) {
      await aboutToggle.click({ force: true });
      console.log('🟡 Clicked About menu toggle');
    }

    await this.page.click('li#menu-item-1592 > a.menu-link');
    console.log('✅ Hovered & clicked About');
    await this.page.waitForTimeout(1000);

    // --- VISIT BUTTON ---
    const visitButton = this.page.locator('.ast-custom-button');
    if (await visitButton.isVisible()) {
      await visitButton.click();
      console.log('✅ Clicked Visit button (.ast-custom-button)');
    } else {
      console.warn('⚠️ Visit button not visible!');
      return;
    }

    // --- ASSERTION: Verify "Get in touch with us" text ---
    await expect(
      this.page.locator('text=Get in touch with us')
    ).toBeVisible({ timeout: 10000 });
    console.log('✅ Verified "Get in touch with us" section is visible');

    // --- ACTION: Visit element with class="e-con-inner" ---
    const eConInner = this.page.locator('.e-con-inner');
    await eConInner.first().scrollIntoViewIfNeeded();
    await eConInner.first().click({ force: true });
    console.log('✅ Clicked inside .e-con-inner section');

    await this.page.waitForTimeout(2000);
  }
}
