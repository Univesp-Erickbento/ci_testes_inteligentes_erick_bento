const { test, expect } = require('@playwright/test');

test('login com sucesso', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');

  await page.click('[data-test="login-button"]');

  await expect(page).toHaveURL(/inventory/);
});

test('adicionar produto ao carrinho', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');

  await page.click('[data-test="login-button"]');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  const badge = page.locator('.shopping_cart_badge');

  await expect(badge).toHaveText('1');
});