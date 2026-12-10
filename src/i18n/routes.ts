import { SITE_URL } from '../config';
import { practiceAreas, type PracticeKey } from '../data/practice-areas';
import { dictionaries } from './index';
import { defaultLocale, localeCodes, locales, type Locale } from './locales';

/** Every page of the site, independent of language. */
export type PageKey = 'home' | 'about' | 'contact' | 'imprint' | 'privacy' | `practice/${PracticeKey}`;

export function pageKeys(): PageKey[] {
  return [
    'home',
    ...practiceAreas.map((p) => `practice/${p.key}` as PageKey),
    'about',
    'contact',
    'imprint',
    'privacy',
  ];
}

export function practiceKeyOf(key: PageKey): PracticeKey | null {
  return key.startsWith('practice/') ? (key.slice('practice/'.length) as PracticeKey) : null;
}

function slugFor(locale: Locale, key: PageKey): string {
  const d = dictionaries[locale];
  const practice = practiceKeyOf(key);
  if (practice) return d.practice[practice].slug;
  if (key === 'home') return '';
  return d.slugs[key as keyof typeof d.slugs];
}

/** Root-relative path with trailing slash, e.g. "/kontakt/" or "/en/contact/". */
export function pathFor(locale: Locale, key: PageKey, hash?: string): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const slug = slugFor(locale, key);
  const path = `${prefix}/${slug ? `${slug}/` : ''}`;
  return hash ? `${path}#${hash}` : path;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** hreflang alternates for a page, including x-default (= German). */
export function alternatesFor(key: PageKey): Array<{ hreflang: string; href: string }> {
  const list: Array<{ hreflang: string; href: string }> = localeCodes.map((l) => ({
    hreflang: locales[l].hreflang,
    href: absoluteUrl(pathFor(l, key)),
  }));
  list.push({ hreflang: 'x-default', href: absoluteUrl(pathFor(defaultLocale, key)) });
  return list;
}

/** All static paths: one per language and page. Used by src/pages/[...path].astro. */
export function allRoutes(): Array<{ locale: Locale; key: PageKey; path: string }> {
  return localeCodes.flatMap((locale) => pageKeys().map((key) => ({ locale, key, path: pathFor(locale, key) })));
}

/** For @astrojs/sitemap: language alternates of a given absolute URL. */
export function sitemapLinks(url: string): Array<{ lang: string; url: string }> {
  const path = new URL(url).pathname;
  const match = allRoutes().find((r) => r.path === path);
  if (!match) return [];
  return alternatesFor(match.key).map((a) => ({ lang: a.hreflang, url: a.href }));
}
