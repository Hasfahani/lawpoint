/**
 * Language configuration.
 *
 * Adding a language (e.g. Turkish):
 *   1. Add an entry below (code, hreflang, dir, label …). For Arabic or Farsi use dir: 'rtl'.
 *   2. Create src/i18n/<code>.ts by copying en.ts and translating every value.
 *   3. Register the dictionary in src/i18n/index.ts (one line).
 * Routing, hreflang, sitemap and the language switcher pick the new language up automatically.
 */
export const locales = {
  de: {
    code: 'de',
    htmlLang: 'de-AT',
    hreflang: 'de-AT',
    ogLocale: 'de_AT',
    dir: 'ltr',
    label: 'Deutsch',
    short: 'DE',
  },
  en: {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_GB',
    dir: 'ltr',
    label: 'English',
    short: 'EN',
  },
  tr: {
    code: 'tr', htmlLang: 'tr', hreflang: 'tr', ogLocale: 'tr_TR',
    dir: 'ltr', label: 'Türkçe', short: 'TR',
  },
} as const satisfies Record<string, LocaleConfig>;

export interface LocaleConfig {
  code: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  label: string;
  short: string;
}

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'de';
export const localeCodes = Object.keys(locales) as Locale[];
