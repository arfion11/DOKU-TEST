import { LaunchOptions } from 'playwright';

export const browserOptions: LaunchOptions = {
  headless: process.env.HEADED !== 'true',
  slowMo: process.env.HEADED === 'true' ? 150 : 0,
  args: ['--disable-blink-features=AutomationControlled'],
};

export const baseURL = 'https://www.doku.com/id-ID';
export const registerURL = 'https://dashboard.doku.com/bo/register';

export const defaultTimeout = 30_000;
