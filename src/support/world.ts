import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from 'playwright';
import { LandingPage } from '../pages/LandingPage';
import { MerchantRegistrationPage } from '../pages/MerchantRegistrationPage';
import { OtpPage } from '../pages/OtpPage';
import { MerchantTestData } from '../fixtures/testData';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  landingPage!: LandingPage;
  registrationPage!: MerchantRegistrationPage;
  otpPage!: OtpPage;

  merchantData?: MerchantTestData;

  constructor(options: IWorldOptions) {
    super(options);
  }

  initPages(): void {
    this.landingPage = new LandingPage(this.page);
    this.registrationPage = new MerchantRegistrationPage(this.page);
    this.otpPage = new OtpPage(this.page);
  }
}

setWorldConstructor(CustomWorld);
