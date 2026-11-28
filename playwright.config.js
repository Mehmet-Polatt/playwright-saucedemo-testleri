// Playwright'ın ayar dosyası: testler nerede, hangi siteye gidilecek, hangi tarayıcıda koşacak.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',          // Test dosyalarının klasörü
  timeout: 30_000,             // Bir test en fazla 30 sn sürebilir
  reporter: [['html', { open: 'never' }], ['list']], // HTML rapor + terminalde liste

  use: {
    baseURL: 'https://www.saucedemo.com', // page.goto('/') bu adrese gider
    testIdAttribute: 'data-test',         // getByTestId('username') -> [data-test="username"]
    trace: 'on',                          // Her adımın kaydı (Trace Viewer ile izlenir)
    screenshot: 'on',                     // Test sonunda ekran görüntüsü
    // SLOWMO=800 verilirse her adım arasında 800 ms bekler (izlemek ve demo için)
    launchOptions: { slowMo: Number(process.env.SLOWMO || 0) },
  },

  // Aynı testler birden çok tarayıcıda koşabilir (çapraz tarayıcı testi)
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
