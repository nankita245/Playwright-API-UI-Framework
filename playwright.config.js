
// playwright.config.js

import 'dotenv/config';

import {
  defineConfig,
  devices,
} from '@playwright/test';

// ---------------------------------------------
// Environment Configuration
// ---------------------------------------------

const BASE_URL = process.env.BASE_URL;

const isCI = !!process.env.CI;

// Validate environment configuration
if (!BASE_URL) {
  throw new Error(
    'BASE_URL is missing. Configure it in your local .env file or GitHub Environment Variables.'
  );
}

// ---------------------------------------------
// Playwright Configuration
// ---------------------------------------------

export default defineConfig({

  // Test directory
  testDir: './tests',

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only() commits in CI
  forbidOnly: isCI,

  // Retry failed tests only in CI
  retries: isCI ? 1 : 0,

  // Control parallel execution
  workers: isCI ? 2 : undefined,

  // Test execution timeout
  timeout: 60 * 1000,

  // Assertion timeout
  expect: {
    timeout: 5000,
  },

  // Directory for test output
  outputDir: 'test-results',

  // ---------------------------------------------
  // Reporters
  // ---------------------------------------------

  reporter: [
    ['list'],

    ['html', {
      open: isCI ? 'never' : 'on-failure',
      outputFolder: 'playwright-report',
    }],

    ['json', {
      outputFile: 'test-results/results.json',
    }],

    ['allure-playwright'],
  ],

  // ---------------------------------------------
  // Shared Test Configuration
  // ---------------------------------------------

  use: {

    // Environment-specific application URL
    baseURL: BASE_URL,

    // Local: Headed browser
    // CI: Headless browser
    headless: isCI,

    // Browser execution settings
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000,

    // Capture screenshots only on failure
    screenshot: 'only-on-failure',

    // Record video only when tests fail
    video: 'retain-on-failure',

    // Capture trace on failure
    trace: 'retain-on-failure',

  },

  // ---------------------------------------------
  // Browser Projects
  // ---------------------------------------------

  projects: [

    // Authentication Setup
    {
      name: 'setup',

      testMatch: /.*\.setup\.js/,
    },

    // Chromium Tests
    {
      name: 'chromium',

      use: {
        ...devices['Desktop Chrome'],

        storageState: 'playwright/.auth/user.json',
      },

      dependencies: ['setup'],
    },

    // WebKit Tests
    {
      name: 'webkit',

      use: {
        ...devices['Desktop Safari'],

        storageState: 'playwright/.auth/user.json',
      },

      dependencies: ['setup'],
    },

  ],

});
