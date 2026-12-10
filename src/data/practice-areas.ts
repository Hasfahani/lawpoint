/**
 * Practice areas (Tätigkeitsschwerpunkte).
 *
 * Adding a practice area:
 *   1. Add one entry here (key + icon + schema name).
 *   2. Add the content under `practice.<key>` in every language file (src/i18n/de.ts, en.ts …).
 *      TypeScript reports any language file where the content is missing.
 * The page, its URL, the navigation entry, the sitemap entry and the structured data are generated.
 */
export const practiceAreas = [
  { key: 'fremdenrecht', icon: 'permit', inNav: true },
  { key: 'staatsbuergerschaft', icon: 'citizenship', inNav: true },
] as const;

export type PracticeKey = (typeof practiceAreas)[number]['key'];
export type IconName = 'permit' | 'family' | 'work' | 'citizenship' | 'letter' | 'phone' | 'mail' | 'pin' | 'clock' | 'transit' | 'arrow' | 'check' | 'doc' | 'lock' | 'speech';
