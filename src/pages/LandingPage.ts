import { Page, Locator } from 'playwright';
import { BasePage } from './BasePage';
import { baseURL } from '../../playwright.config';

export class LandingPage extends BasePage {
  private readonly daftarSekarangButton: Locator;

  constructor(page: Page) {
    super(page);
    this.daftarSekarangButton = page
      .getByRole('link', { name: /daftar sekarang|mulai sekarang/i })
      .first();
  }

  async open(): Promise<void> {
    await this.page.goto(baseURL, { waitUntil: 'domcontentloaded' });
  }

  async clickDaftarSekarang(): Promise<void> {
    await this.waitForVisible(this.daftarSekarangButton);
    await this.daftarSekarangButton.click();
  }
}
