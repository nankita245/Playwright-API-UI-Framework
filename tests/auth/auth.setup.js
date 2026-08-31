import { test as setup, expect } from '@playwright/test';

setup('authenticate', async ({ page }) => {

  await page.goto('/')
  //await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill(process.env.QA_USERNAME);

  await page.getByPlaceholder('Password').fill(process.env.QA_PASSWORD);
  
  //await page.getByPlaceholder('Username').fill('standard_user');
  //await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({
    path: 'playwright/.auth/user.json'
  });
});