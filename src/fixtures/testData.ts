export interface MerchantTestData {
  namaLengkap: string;
  namaUsaha: string;
  email: string;
  nomorPonsel: string;
  password: string;
  kodeReferral?: string;
}

export const generateUniqueEmail = (prefix = 'qa.merchant'): string => {
  const ts = Date.now();
  return `${prefix}+${ts}@example.com`;
};

export const generateUniquePhone = (): string => {
  // Indonesian mobile prefix 8xx, then 9 random digits.
  const suffix = Math.floor(100_000_000 + Math.random() * 899_999_999);
  return `8${suffix}`.slice(0, 11);
};

export const validMerchant = (overrides: Partial<MerchantTestData> = {}): MerchantTestData => ({
  namaLengkap: 'Budi Santoso',
  namaUsaha: 'Toko Budi Sejahtera',
  email: generateUniqueEmail(),
  nomorPonsel: generateUniquePhone(),
  password: 'Passw0rd!Aman2026',
  ...overrides,
});
