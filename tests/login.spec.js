// Giriş (login) ekranı testleri: 1 pozitif + 4 negatif senaryo.
// Her test aynı kalıbı izler: 1) sayfaya git  2) işlem yap (action)  3) sonucu doğrula (assertion)
const { test, expect } = require('@playwright/test');

// Her testten önce giriş sayfasını aç
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('PT-01 · Geçerli kullanıcı ile giriş yapılır', async ({ page }) => {
  await page.getByTestId('username').fill('standard_user');   // locator + action
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/inventory/);                   // assertion: ürün sayfasına geçti mi?
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('NT-01 · Kullanıcı adı boş bırakılır', async ({ page }) => {
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('Username is required');
});

test('NT-02 · Şifre boş bırakılır', async ({ page }) => {
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('Password is required');
});

test('NT-03 · Kullanıcı adı doğru, şifre yanlış', async ({ page }) => {
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('yanlisSifre');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error'))
    .toContainText('Username and password do not match');
  await expect(page).not.toHaveURL(/inventory/);               // içeri girmemiş olmalı
});

test('NT-04 · Kilitli kullanıcı giriş yapamaz', async ({ page }) => {
  await page.getByTestId('username').fill('locked_out_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('locked out');
});
