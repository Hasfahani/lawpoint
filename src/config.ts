/**
 * Central site configuration.
 *
 * DEMO_MODE = true (current state)
 *   - every page gets <meta name="robots" content="noindex, nofollow">
 *   - robots.txt answers "Disallow: /"
 *   - a demo notice is shown at the top of each page
 *   - unconfirmed firm data is marked with a small "[ZU BESTÄTIGEN]" badge
 *
 * For production:
 *   1. Set DEMO_MODE to false.
 *   2. Set SITE_URL to the final domain (or the environment variable SITE_URL in Cloudflare Pages).
 *   3. Make sure every value in src/data/firm.ts has `confirmed: true`.
 *   4. Connect the contact form to a backend (see README, "Kontaktformular").
 */
export const DEMO_MODE: boolean = envFlag('DEMO_MODE') ?? true;

/** Optional override at build time, e.g. `DEMO_MODE=false npm run build` (or in Cloudflare Pages settings). */
function envFlag(name: string): boolean | undefined {
  const v = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  return v === undefined || v === '' ? undefined : v !== 'false';
}

/** Final domain. [ZU BESTÄTIGEN: Domain – akyuerek.at is registered but currently not reachable] */
export const SITE_URL: string =
  (typeof process !== 'undefined' && process.env?.SITE_URL) || 'https://www.akyuerek.at';

/** Optional sections that can be switched on later. */
export const FEATURES = {
  /** Team section with neutral placeholder cards. Removed from the homepage on 10.12.2026; switched off. */
  team: false,
} as const;
