import { Page, Locator } from 'playwright';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async waitForVisible(locator: Locator, timeout = 15_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async currentUrl(): Promise<string> {
    return this.page.url();
  }
}
