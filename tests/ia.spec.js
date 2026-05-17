const { test, expect } = require('@playwright/test');

test('teste inteligente de login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.title')).toContainText('Products');
});

test('teste inteligente de navegação', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByText('Sauce Labs Bike Light').click();

  await expect(page.locator('.inventory_details_name')).toContainText('Bike Light');
});