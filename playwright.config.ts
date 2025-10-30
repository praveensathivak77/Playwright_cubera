import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/specs',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  reporter: [['html', { open: 'never' }]],

  use: {
    browserName: 'chromium', // ✅ Use Chromium (Chrome)
    channel: 'chrome',       // ✅ Run actual Chrome
    headless: false,         // ✅ Show browser UI
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
});
