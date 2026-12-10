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
 *   4. Set up the contact form's mail service (see README, "Contact form").
 */
export const DEMO_MODE: boolean = envFlag('DEMO_MODE') ?? true;

/**
 * PRESENTATION_MODE = true: a clean version for pitching to the client.
 *   - the demo banner is hidden
 *   - no "[ZU BESTÄTIGEN]" badges; where a value is missing, a neutral text is shown instead
 *     (e.g. "Termine nach Vereinbarung"), never an invented fact
 *   - noindex / "Disallow: /" stay on as long as DEMO_MODE is on
 * Everything still to confirm is listed in research/open-items.md (`npm run open-items`).
 * Set at build time: `PRESENTATION_MODE=true npm run build`.
 */
export const PRESENTATION_MODE: boolean = envFlag('PRESENTATION_MODE') ?? false;

/** Optional override at build time, e.g. `DEMO_MODE=false npm run build` (or in Cloudflare Pages settings). */
function envFlag(name: string): boolean | undefined {
  const v = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  return v === undefined || v === '' ? undefined : v !== 'false';
}

/** Final domain. [ZU BESTÄTIGEN: Domain – akyuerek.at is registered but currently not reachable] */
export const SITE_URL: string =
  (typeof process !== 'undefined' && process.env?.SITE_URL) || 'https://www.akyuerek.at';

/**
 * Optional sub-path the site is served from, without trailing slash, e.g. "/lawpoint" for a
 * GitHub Pages project preview (https://<user>.github.io/lawpoint/). Empty = served from the
 * domain root (Cloudflare Pages, local preview). Set via the environment variable BASE_PATH.
 */
export const BASE_PATH: string = (
  (typeof process !== 'undefined' && process.env?.BASE_PATH) || ''
).replace(/\/+$/, '').replace(/^(?=[^/])/, '/');

/** Prefixes a root-relative path ("/favicon.svg") with BASE_PATH. */
export function withBase(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Optional sections that can be switched on later. */
export const FEATURES = {
  /** Team section with neutral placeholder cards. Removed from the homepage on 10.12.2026; switched off. */
  team: false,
} as const;
