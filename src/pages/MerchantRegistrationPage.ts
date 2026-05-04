import { Page, Locator, FrameLocator } from 'playwright';
import { BasePage } from './BasePage';

export interface MerchantFormData {
  namaLengkap: string;
  namaUsaha: string;
  email: string;
  nomorPonsel: string;
  password: string;
  kodeReferral?: string;
}

export class MerchantRegistrationPage extends BasePage {
  private readonly namaLengkapInput: Locator;
  private readonly namaUsahaInput: Locator;
  private readonly emailInput: Locator;
  private readonly nomorPonselInput: Locator;
  private readonly passwordInput: Locator;
  private readonly kodeReferralInput: Locator;
  private readonly buatAkunButton: Locator;
  private readonly recaptchaFrame: FrameLocator;
  private readonly recaptchaCheckbox: Locator;
  private readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /bergabung bersama doku/i });
    this.namaLengkapInput = page.getByPlaceholder('Nama Lengkap Anda');
    this.namaUsahaInput = page.getByPlaceholder('Nama Usaha Anda');
    this.emailInput = page.getByPlaceholder('nama@domain.com');
    this.nomorPonselInput = page.getByPlaceholder('8123 456 78');
    this.passwordInput = page.getByPlaceholder('Password Baru');
    this.kodeReferralInput = page.getByPlaceholder('Masukkan referral code');
    this.buatAkunButton = page.getByRole('button', { name: /buat akun/i });
    this.recaptchaFrame = page.frameLocator('iframe[title*="reCAPTCHA"]');
    this.recaptchaCheckbox = this.recaptchaFrame.getByRole('checkbox', {
      name: /saya bukan robot/i,
    });
  }

  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.heading, 20_000);
  }

  async fillForm(data: MerchantFormData): Promise<void> {
    await this.namaLengkapInput.fill(data.namaLengkap);
    await this.namaUsahaInput.fill(data.namaUsaha);
    await this.emailInput.fill(data.email);
    await this.nomorPonselInput.fill(data.nomorPonsel);
    await this.passwordInput.fill(data.password);
    if (data.kodeReferral) {
      await this.kodeReferralInput.fill(data.kodeReferral);
    }
  }

  async solveRecaptcha(): Promise<void> {
    // reCAPTCHA tidak bisa diselesaikan murni programmatically tanpa test-key
    // dari Google atau service pihak ketiga. Untuk hiring-test scope,
    // kita coba klik checkbox; jika challenge image muncul, butuh intervensi
    // manual (mode HEADED=true).
    try {
      await this.recaptchaCheckbox.click({ timeout: 10_000 });
    } catch {
      // Frame mungkin telat load; lanjut menunggu intervensi manual
    }

    if (process.env.HEADED === 'true' && process.env.RECAPTCHA_MANUAL !== 'false') {
      // Beri waktu user menyelesaikan challenge image bila muncul
      // Tombol "Buat Akun" akan enable setelah recaptcha valid
      await this.buatAkunButton.waitFor({ state: 'visible' });
      await this.page.waitForFunction(
        () => {
          const btn = Array.from(document.querySelectorAll('button')).find(
            (b) => /buat akun/i.test(b.textContent ?? ''),
          ) as HTMLButtonElement | undefined;
          return btn ? !btn.disabled : false;
        },
        { timeout: 120_000 },
      );
    }
  }

  async submit(): Promise<void> {
    await this.buatAkunButton.click();
  }

  async isSubmitEnabled(): Promise<boolean> {
    return this.buatAkunButton.isEnabled();
  }
}
