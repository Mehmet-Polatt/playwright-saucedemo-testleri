// Sepet ve satın alma testleri: uçtan uca (E2E) sistem testi.
// Hocanın PDF'indeki "e-ticaret: ürün arama, sepete ekleme, ödeme" sistem testi örneğinin karşılığı.
const { test, expect } = require('@playwright/test');

// Her testten önce giriş yap (ortak ön koşul)
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
});

test('PT-02 · Ürün sepete eklenir, sepet sayacı 1 olur', async ({ page }) => {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('PT-03 · Uçtan uca satın alma tamamlanır', async ({ page }) => {
  // 1) Ürünü ekle ve sepete git
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await expect(page.getByTestId('title')).toHaveText('Your Cart'); // önce sepet sayfası çizilsin
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  // 2) Ödeme bilgilerini doldur
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Test');
  await page.getByTestId('lastName').fill('Kullanici');
  await page.getByTestId('postalCode').fill('12345');
  await page.getByTestId('continue').click();

  // 3) Siparişi bitir ve onay mesajını doğrula
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});

test('NT-05 · Ödeme formunda ad boş bırakılır', async ({ page }) => {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('continue').click();                  // formu boş gönder

  await expect(page.getByTestId('error')).toContainText('First Name is required');
});
