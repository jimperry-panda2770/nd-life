'use strict';
// Real-browser tests, in Chromium, at a phone's size with touch. Run with: npm run test:browser
// CHROME=/path/to/chrome uses a browser that is already on the computer.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests/browser',
  testMatch: '*.spec.js',
  fullyParallel: true,
  workers: 2, // the street is drawn without a graphics card here, which is slow
  forbidOnly: !!process.env.CI,
  retries: 0, // a test that only passes sometimes is a problem to fix, not to hide
  timeout: 120_000,
  expect: { timeout: 15_000 },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }], ['github']] : [['list']],
  use: {
    trace: 'retain-on-failure', locale: 'en-US', timezoneId: 'America/New_York',
    launchOptions: { executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }
  },
  projects: [{ name: 'phone', use: { ...devices['Pixel 7'] } }]
});
