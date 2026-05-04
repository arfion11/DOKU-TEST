# DOKU Merchant Registration — Automation Test

Automation test untuk skenario **Pendaftaran Merchant DOKU sampai dengan halaman input OTP** pada `https://www.doku.com/id-ID`.

Dibangun dengan stack QA modern: **Playwright + Cucumber (BDD) + TypeScript + Page Object Model**.

---

## Stack & Justifikasi Teknis

| Komponen | Pilihan | Alasan |
|---|---|---|
| Browser engine | **Playwright** | Auto-wait, network idle, multi-browser, lebih stabil dari Selenium |
| Test framework | **@cucumber/cucumber** | BDD readable, scenario bisa dipahami non-technical |
| Bahasa | **TypeScript** | Type safety di POM, IntelliSense untuk locator |
| Pattern | **Page Object Model** | Pisah locator dari step → mudah maintenance |
| Bahasa Gherkin | **Indonesia (`# language: id`)** | Sesuai konteks DOKU & user |

---

## Struktur Project

```
doku-merchant-automation/
├── features/
│   └── merchant_registration.feature       # Scenario Gherkin (id)
├── src/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LandingPage.ts                  # https://www.doku.com/id-ID
│   │   ├── MerchantRegistrationPage.ts     # /bo/register
│   │   └── OtpPage.ts                      # halaman input OTP
│   ├── steps/
│   │   └── merchant_registration.steps.ts
│   ├── support/
│   │   ├── hooks.ts                        # Browser lifecycle, screenshot on fail
│   │   └── world.ts                        # Custom World
│   └── fixtures/
│       └── testData.ts                     # Generator data dummy unik
├── reports/                                # HTML/JSON report (auto-generated)
├── screenshots/                            # Screenshot saat failure
├── cucumber.js
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Prasyarat

- Node.js >= 18
- npm

## Setup

```bash
cd /Users/noice/Downloads/doku-merchant-automation
npm install
npx playwright install chromium
```

## Cara Menjalankan

**Mode headless (default):**
```bash
npm test
```

**Mode headed (browser tampil) — RECOMMENDED untuk demo karena ada reCAPTCHA:**
```bash
npm run test:headed
```

**Generate HTML report:**
```bash
npm run test:report
# Buka: reports/cucumber-report.html
```

---

## Skenario yang Dicover

**Happy Path:** Merchant baru mendaftar dan diarahkan ke halaman input OTP

Langkah:
1. Buka halaman utama `https://www.doku.com/id-ID`
2. Klik tombol **Daftar Sekarang** (redirect ke `dashboard.doku.com/bo/register`)
3. Isi form pendaftaran:
   - Nama Lengkap, Nama Usaha, Email (auto-generate unik), Nomor Ponsel, Password
4. Selesaikan reCAPTCHA "Saya bukan robot"
5. Klik **Buat Akun**
6. Verifikasi diarahkan ke halaman input OTP
7. Verifikasi field OTP siap untuk diisi (visible & editable)

---

## Catatan Penting: reCAPTCHA

DOKU registration form menggunakan **Google reCAPTCHA v2**. reCAPTCHA dirancang **anti-bot**, sehingga otomasi penuh memerlukan salah satu pendekatan berikut (di luar scope hiring test ini):

1. **Test key dari Google reCAPTCHA** — hanya tersedia di environment dev, bukan production.
2. **3rd-party solver service** (2Captcha, Anti-Captcha) — berbayar.
3. **Bypass via backend mock / feature flag** — koordinasi dengan tim development.

**Pendekatan otomasi pada project ini:**
- Mode **headless**: script akan klik checkbox reCAPTCHA. Bila langsung valid (kasus jarang), test lanjut. Bila challenge muncul, test akan timeout — *expected behavior, bukan bug*.
- Mode **headed** (`npm run test:headed`): script pause hingga 2 menit untuk operator menyelesaikan challenge image secara manual; setelah tombol "Buat Akun" enabled, test lanjut otomatis.

> Pendekatan ini realistis & jujur — di project nyata QA biasanya bekerja sama dengan dev untuk feature flag / test endpoint.

---

## Fitur Otomasi yang Diterapkan

- Page Object Model (locator terpusat, mudah maintain)
- Custom Cucumber World (state sharing antar step)
- Auto-screenshot saat scenario gagal → attach ke report
- Test data dummy ter-generate unik per run (email + phone) → menghindari konflik "email sudah terdaftar"
- HTML + JSON report
- Locator strategy berbasis **role/placeholder/text** (Playwright best practice — bukan CSS/XPath rapuh)
- Pemisahan config (browser options, base URL) di `playwright.config.ts`

---

## Roadmap (Out of Scope, Saran Pengembangan)

- Integrasi CI (GitHub Actions / Jenkins) dengan trigger nightly + PR
- Cross-browser run (chromium, firefox, webkit) via tags
- Allure reporter dengan severity & history trend
- Negative scenarios: email format invalid, password lemah, ponsel format invalid, dll
- API-level test untuk seed/cleanup data merchant
