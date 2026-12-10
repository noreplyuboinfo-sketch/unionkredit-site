export const locales = ['de', 'ch', 'nl'] as const;
export const defaultLocale = 'de' as const;

export type Locale = (typeof locales)[number];

export interface LocaleConfig {
  code: Locale;
  shortLabel: string;
  country: string;
  languageName: string;
  htmlLang: string;
  numberLocale: string;
  currencyCode: 'EUR' | 'CHF';
  currencySymbol: '€' | 'CHF';
}

export const localeConfigs: Record<Locale, LocaleConfig> = {
  de: {
    code: 'de',
    shortLabel: 'DE',
    country: 'Deutschland',
    languageName: 'Deutsch',
    htmlLang: 'de-DE',
    numberLocale: 'de-DE',
    currencyCode: 'EUR',
    currencySymbol: '€',
  },
  ch: {
    code: 'ch',
    shortLabel: 'CH',
    country: 'Schweiz',
    languageName: 'Deutsch (CH)',
    htmlLang: 'de-CH',
    numberLocale: 'de-CH',
    currencyCode: 'CHF',
    currencySymbol: 'CHF',
  },
  nl: {
    code: 'nl',
    shortLabel: 'NL',
    country: 'Nederland',
    languageName: 'Nederlands',
    htmlLang: 'nl-NL',
    numberLocale: 'nl-NL',
    currencyCode: 'EUR',
    currencySymbol: '€',
  },
};

export const localeNames: Record<Locale, string> = {
  de: 'DE · Deutschland',
  ch: 'CH · Schweiz (CHF)',
  nl: 'NL · Nederland',
};

export function getLocaleConfig(locale: string): LocaleConfig {
  if (locale in localeConfigs) {
    return localeConfigs[locale as Locale];
  }
  return localeConfigs[defaultLocale];
}

export function formatCurrency(
  amount: number,
  locale: string,
  decimals = 0
): string {
  const cfg = getLocaleConfig(locale);
  const formatted = amount.toLocaleString(cfg.numberLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return cfg.currencyCode === 'CHF'
    ? `CHF ${formatted}`
    : cfg.code === 'nl'
      ? `€ ${formatted}`
      : `${formatted} €`;
}
