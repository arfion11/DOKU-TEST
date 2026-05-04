import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';

export class OtpPage extends BasePage {
  private readonly otpInputs: Locator;
  private readonly otpHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.otpHeading = page.getByText(/(otp|verifikasi|verification|kode)/i).first();
    this.otpInputs = page.locator(
      'input[autocomplete="one-time-code"], input[name*="otp" i], input[aria-label*="otp" i], input[maxlength="1"]',
    );
  }

  async waitUntilLoaded(timeout = 30_000): Promise<void> {
    await this.page.waitForURL(/\/(otp|verify|verification|verifikasi)/i, { timeout });
    await this.otpInputs.first().waitFor({ state: 'visible', timeout });
  }

  async isOtpFieldReady(): Promise<boolean> {
    const first = this.otpInputs.first();
    if (!(await first.isVisible())) return false;
    return first.isEditable();
  }

  async otpFieldCount(): Promise<number> {
    return this.otpInputs.count();
  }
}
