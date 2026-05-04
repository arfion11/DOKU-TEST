import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { CustomWorld } from '../support/world';
import { validMerchant, generateUniqueEmail, MerchantTestData } from '../fixtures/testData';

/**
 * Catatan: Cucumber-js menerima keyword Gherkin dalam bahasa Indonesia
 * di file .feature (`Diberikan`, `Ketika`, `Maka`, `Dan`) lewat directive
 * `# language: id`, lalu memetakannya ke step type English di sini.
 *   Diberikan → Given, Ketika → When, Maka → Then, Dan → step type sebelumnya.
 */

Given('saya membuka halaman utama DOKU Indonesia', async function (this: CustomWorld) {
  await this.landingPage.open();
  expect(this.page.url()).toMatch(/doku\.com\/id-ID/);
});

When('saya mengklik tombol Daftar Sekarang', async function (this: CustomWorld) {
  await this.landingPage.clickDaftarSekarang();
});

Then(
  'saya diarahkan ke halaman pendaftaran merchant',
  async function (this: CustomWorld) {
    await this.page.waitForURL(/dashboard\.doku\.com\/bo\/register/, { timeout: 30_000 });
    await this.registrationPage.waitUntilLoaded();
    expect(this.page.url()).toContain('/bo/register');
  },
);

When(
  'saya mengisi form pendaftaran dengan data berikut:',
  async function (this: CustomWorld, table: DataTable) {
    const raw = table.rowsHash() as Record<string, string>;
    const overrides: Partial<MerchantTestData> = {};
    if (raw.namaLengkap) overrides.namaLengkap = raw.namaLengkap;
    if (raw.namaUsaha) overrides.namaUsaha = raw.namaUsaha;
    if (raw.email && raw.email !== '<generated>') overrides.email = raw.email;
    else overrides.email = generateUniqueEmail();
    if (raw.nomorPonsel) overrides.nomorPonsel = raw.nomorPonsel;
    if (raw.password) overrides.password = raw.password;
    if (raw.kodeReferral) overrides.kodeReferral = raw.kodeReferral;

    this.merchantData = validMerchant(overrides);
    await this.registrationPage.fillForm(this.merchantData);
  },
);

When(
  'saya menyelesaikan tantangan reCAPTCHA {string}',
  async function (this: CustomWorld, _label: string) {
    await this.registrationPage.solveRecaptcha();
  },
);

When('saya mengklik tombol Buat Akun', async function (this: CustomWorld) {
  const enabled = await this.registrationPage.isSubmitEnabled();
  expect(enabled, 'Tombol "Buat Akun" harus enabled setelah reCAPTCHA valid').toBeTruthy();
  await this.registrationPage.submit();
});

Then('saya diarahkan ke halaman input OTP', async function (this: CustomWorld) {
  await this.otpPage.waitUntilLoaded();
  expect(this.page.url()).toMatch(/(otp|verify|verification|verifikasi)/i);
});

Then('field input OTP siap untuk diisi', async function (this: CustomWorld) {
  const ready = await this.otpPage.isOtpFieldReady();
  expect(ready, 'Field OTP harus tampil dan editable').toBeTruthy();
  const count = await this.otpPage.otpFieldCount();
  expect(count, 'Minimal 1 field OTP harus tersedia').toBeGreaterThan(0);
});
