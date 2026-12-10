import { de } from './de';
import { en } from './en';
import { tr } from './tr';
import type { Locale } from './locales';
import type { Dict } from './types';

const NBSP = ' ';

/**
 * Typographic fine-tuning for all texts: non-breaking spaces in legal citations
 * ("§ 8", "Abs 1", "Art 8", "Z 6"), abbreviations ("z. B.") and before "%",
 * so they never break across lines.
 */
function typo(s: string): string {
  return s
    .replace(/(?<![\p{L}])(§§?|Abs\.?|Art\.?|Z|lit|Nr\.) (?=\d|[a-z]\b)/gu, `$1${NBSP}`)
    .replace(/\b(z|u|d)\. (B|a|h)\./g, `$1.${NBSP}$2.`)
    .replace(/\bMA 35\b/g, `MA${NBSP}35`)
    .replace(/(\d) %/g, `$1${NBSP}%`)
    .replace(/(\d)\. (Bezirk)/g, `$1.${NBSP}$2`);
}

function deepTypo<T>(value: T, key = ''): T {
  if (key === 'slug' || key === 'anchor' || key === 'url' || key === 'id') return value;
  if (typeof value === 'string') return typo(value) as T;
  if (Array.isArray(value)) return value.map((v) => deepTypo(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepTypo(v, k)])) as T;
  }
  return value;
}

/** One dictionary per language. Adding a language: import its file and add one line here. */
export const dictionaries: Record<Locale, Dict> = {
  de: deepTypo(de),
  en: deepTypo(en),
  tr: deepTypo(tr),
};

export function t(locale: Locale): Dict {
  return dictionaries[locale];
}

export * from './locales';
export type { Dict } from './types';
