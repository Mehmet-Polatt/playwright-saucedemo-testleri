# Playwright ile SauceDemo Testleri

[SauceDemo](https://www.saucedemo.com) örnek alışveriş sitesi üzerinde [Playwright](https://playwright.dev) ile yazılmış uçtan uca (end-to-end) web testleri.

Yazılım Kalitesi dersi sunumu için hazırlandı.
**Hazırlayanlar:** Mehmet Polat · Samet Arslan

## Testler

| ID | Senaryo | Beklenen sonuç |
|---|---|---|
| PT-01 | Geçerli kullanıcı ile giriş | Ürünler sayfası açılır |
| NT-01 | Kullanıcı adı boş | "Username is required" uyarısı |
| NT-02 | Şifre boş | "Password is required" uyarısı |
| NT-03 | Kullanıcı adı doğru, şifre yanlış | Hata mesajı, giriş yapılmaz |
| NT-04 | Kilitli kullanıcı ile giriş | "locked out" uyarısı |
| PT-02 | Ürün sepete eklenir | Sepet sayacı 1 olur |
| PT-03 | Uçtan uca satın alma | "Thank you for your order!" |
| NT-05 | Ödeme formunda ad boş | "First Name is required" uyarısı |

**PT** = pozitif test (doğru kullanım çalışıyor mu?) · **NT** = negatif test (yanlış kullanım doğru reddediliyor mu?)

Sonuç: **8 testin 8'i geçti**, toplam süre yaklaşık 4 saniye.

## Kurulum

[Node.js](https://nodejs.org) 18 veya üstü gerekir.

```bash
npm install
npx playwright install chromium
```

## Çalıştırma

| Komut | Ne yapar? |
|---|---|
| `npm test` | Tüm testleri arka planda çalıştırır |
| `npm run test:yavas` | Tarayıcıyı açar, adımları yavaş çekimde gösterir |
| `npm run test:ui` | Görsel arayüz: testleri adım adım izleme |
| `npm run test:adim` | Hata ayıklama: satır satır ilerleme |
| `npm run report` | Son çalıştırmanın HTML raporunu açar |

Tek bir test için: `npm run test:yavas -- -g "PT-03"`

## Klasör yapısı

```
tests/
  login.spec.js   # Giriş ekranı testleri (PT-01, NT-01..NT-04)
  sepet.spec.js   # Sepet ve ödeme testleri (PT-02, PT-03, NT-05)
playwright.config.js  # Site adresi, tarayıcı, rapor ayarları
```

Her test aynı üç adımı izler: **sayfaya git → işlem yap (yaz, tıkla) → sonucu doğrula**.

> Testlerde kullanılan `standard_user` / `secret_sauce`, SauceDemo'nun herkese açık deneme hesabıdır.
