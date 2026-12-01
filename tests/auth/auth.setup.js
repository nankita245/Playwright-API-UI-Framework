
// tests/auth/auth.setup.js

import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {

  // Read credentials from environment variables
  const username = process.env.QA_USERNAME;
  const password = process.env.QA_PASSWORD;

  // Validate credentials
  if (!username || !password) {
    throw new Error(
      'QA_USERNAME or QA_PASSWORD is missing. Check your .env file or GitHub Secrets.'
    );
  }

  // Create authentication directory if it doesn't exist
  await mkdir('playwright/.auth', { recursive: true });

  // Navigate using baseURL from Playwright config
  await page.goto('/');

  // Enter credentials
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);

  // Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful authentication
  await expect(page).toHaveURL(/inventory/);

  // Save authentication state
  await page.context().storageState({
    path: authFile
  });

});
