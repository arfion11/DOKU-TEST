import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  Status,
  setDefaultTimeout,
  ITestCaseHookParameter,
} from '@cucumber/cucumber';
import { chromium, Browser } from 'playwright';
import { CustomWorld } from './world';
import { browserOptions, defaultTimeout } from '../../playwright.config';
import * as fs from 'fs';
import * as path from 'path';

setDefaultTimeout(60_000);

let sharedBrowser: Browser;

BeforeAll(async function () {
  sharedBrowser = await chromium.launch(browserOptions);
});

AfterAll(async function () {
  await sharedBrowser?.close();
});

Before(async function (this: CustomWorld) {
  this.browser = sharedBrowser;
  this.context = await sharedBrowser.newContext({
    viewport: { width: 1366, height: 820 },
    locale: 'id-ID',
  });
  this.context.setDefaultTimeout(defaultTimeout);
  this.page = await this.context.newPage();
  this.initPages();
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const dir = path.resolve(process.cwd(), 'screenshots');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const safeName = scenario.pickle.name.replace(/[^a-z0-9]+/gi, '_').toLowerCase();
    const file = path.join(dir, `${safeName}_${Date.now()}.png`);
    const buffer = await this.page.screenshot({ fullPage: true });
    fs.writeFileSync(file, buffer);
    this.attach(buffer, 'image/png');
  }
  await this.page?.close();
  await this.context?.close();
});
