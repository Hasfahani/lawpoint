# Akyürek Rechtsanwalts GmbH

Static website (Astro) for the law firm of Dr. Metin Akyürek, Köstlergasse 1/23, 1060 Wien.
German at `/`, English at `/en/`, Turkish at `/tr/`. No cookies, no tracking, no third-party requests (the OpenStreetMap
embed loads only after a click).

> **Demo mode is on.** The form can be tried locally without delivering or retaining an enquiry. In production the Cloudflare function handles delivery. Every page carries `noindex, nofollow`, `robots.txt` blocks all crawlers,
> and unconfirmed details show a `[ZU BESTÄTIGEN]` badge. See [Switching off demo mode](#switching-off-demo-mode).

## Requirements

- Node.js **22.23.4 or later** (tested with Node 24)
- npm

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server at http://localhost:4321 |
| `npm run build` | Type check (`astro check`) and static build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check` | Type check only |

The build must finish with 0 errors, 0 warnings and 0 hints.

## Project structure

```
assets/raw/                  Original images (never overwritten; crops are generated)
  akyuerek-portrait.jpg      Portrait, 2560 × 2560
  freepik/                   Stock images (empty), see research/missing-images.md
functions/api/contact.ts     Cloudflare Pages Function: receives the contact form, e-mails it to the firm
public/                      Copied as-is: favicon.svg, apple-touch-icon.png, _headers (Cloudflare)
research/                    Research, design system, QA reports, open items
src/
  config.ts                  DEMO_MODE, SITE_URL, FEATURES (team section switch)
  data/
    firm.ts                  Firm data with source and confirmed flag – single source for
                             contact details, Impressum and JSON-LD
    practice-areas.ts        List of practice areas (generates pages, nav, sitemap)
  i18n/
    locales.ts               Languages: code, hreflang, dir (ltr/rtl), labels
    de.ts, en.ts             All copy, one file per language (slugs, meta, page content)
    types.ts                 Shape of a language file (TypeScript checks completeness)
    index.ts                 Registers the language files; typographic fine-tuning (NBSP)
    routes.ts                URLs per language, hreflang alternates, sitemap links
  layouts/BaseLayout.astro   <head>, SEO, fonts, JSON-LD, skip link, header, footer
  components/                Header, Footer, Hero, Section, Faq, ContactForm, MapConsent, Tbc …
  views/                     One view per page type (Home, Practice, About, Contact, Imprint, Privacy)
  lib/images.ts              Portrait crops (4:5 hero, 1:1, Open Graph) via astro:assets
  lib/schema.ts              JSON-LD (LegalService, Person, WebPage, BreadcrumbList, FAQPage)
  pages/[...path].astro      Generates every page in every language
  pages/404.astro            Bilingual 404
  pages/robots.txt.ts        robots.txt depending on DEMO_MODE
  styles/global.css          Design tokens (CSS custom properties) and base styles
```

The design system (colours, type, spacing, components, tone) is documented in
`research/notes.md`, section "Design-System".

## Deploying to Cloudflare Pages

1. Push the repository to GitHub or GitLab.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose the repository.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Environment variables (Settings → Environment variables):
   - `NODE_VERSION` = `24` (anything ≥ 22.23.4)
   - `SITE_URL` = `https://www.your-domain.at` (canonical, hreflang, sitemap and schema use it)
   - `DEMO_MODE` = `true` for the preview, `false` for production (see below)
   - Contact form: `RESEND_API_KEY` (as an encrypted **secret**), `CONTACT_TO`, `CONTACT_FROM`
     (see [Contact form](#contact-form))
5. Custom domain: Pages project → Custom domains → add the domain and follow the DNS steps.

`public/_headers` sets the security headers (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy,
X-Frame-Options) and long cache lifetimes for the hashed files in `/_astro/`. If you add a third-party
service, its domain must be added to the Content-Security-Policy there.

## Preview on GitHub Pages

For sharing a demo link before Cloudflare is set up, `.github/workflows/pages.yml` builds the site
on every push to `main` and publishes it to `https://<owner>.github.io/<repo>/`
(repository → Settings → Pages → Source: **GitHub Actions**).

- The workflow sets `BASE_PATH` (the `/<repo>` sub-path) and `SITE_URL` from the Pages settings;
  all links, images and fonts are prefixed accordingly. Without `BASE_PATH` (Cloudflare, local
  builds) nothing changes.
- Demo mode is forced on (`noindex` on every page) and the preview is built in
  [presentation mode](#presentation-mode-pitch-version): no banner, no badges.
- Limits of this preview: GitHub Pages serves static files only, so the contact form shows its
  "not active – please call or email" message, and `_headers` (CSP etc.) is not applied.
- To test the sub-path build locally: `BASE_PATH=lawpoint npm run build` (in Git Bash write the
  name without the leading slash; the config adds it).

## Adding a practice area

1. Add an entry in `src/data/practice-areas.ts`, e.g.
   `{ key: 'verwaltungsrecht', icon: 'doc', inNav: true }`.
   Available icons are listed in `IconName` (same file); new icons go into `src/components/Icon.astro`.
2. Add the content under `practice.verwaltungsrecht` in **every** language file (`src/i18n/de.ts`,
   `src/i18n/en.ts`): slug, nav label, meta title and description, H1, lead, sections, FAQ, CTA.
   `npm run check` lists every file where something is missing.
3. Optional: link it from a homepage situation tile (`home.situations.items`, with `practice` and the
   section `anchor`).
4. Build. The page, its URL in each language, the navigation entry, the sitemap entry with hreflang,
   breadcrumbs and the FAQPage/BreadcrumbList schema are generated automatically.

Keep to the copy rules in the design system: no superlatives, no comparisons, no promised results,
legal statements dated ("Stand: …").

## Adding a language

The existing Turkish implementation illustrates the steps.

1. `src/i18n/locales.ts`: add
   `tr: { code: 'tr', htmlLang: 'tr', hreflang: 'tr', ogLocale: 'tr_TR', dir: 'ltr', label: 'Türkçe', short: 'TR' }`.
2. Copy `src/i18n/en.ts` to `src/i18n/tr.ts`, rename the export to `tr`, and translate every value,
   including the slugs (URL segments).
3. `src/i18n/index.ts`: import the file and add `tr: deepTypo(tr),` to `dictionaries`.
4. Build. Routes under `/tr/`, the language switcher, hreflang tags and sitemap alternates are generated.
5. A few small values outside the language files fall back to English for any language other than
   German. Search for `locale === 'de'` and add the new language where it matters:
   `src/components/ContactBlock.astro` (city/country), `src/views/ImprintView.astro` (legal form, seat,
   register court, chamber), `src/components/MapConsent.astro`, `src/lib/schema.ts` (`jobTitle`,
   `inLanguage`), `src/data/firm.ts` (`addressLine`).

**Right-to-left languages (Arabic, Farsi):** set `dir: 'rtl'`. The CSS uses logical properties
(`margin-inline`, `padding-inline-start`, `inset-inline`) throughout, so the layout mirrors without extra CSS.
Add a font that covers the script (e.g. IBM Plex Sans Arabic, SIL OFL) in `astro.config.ts` under
`fonts`, self-hosted like the existing ones, and check icons with a direction (arrows) visually.

Turkish characters (ş, ğ, İ, ı) are already covered by the Latin Extended font files, which the browser
downloads only when such characters appear.

## Switching off demo mode

Demo mode controls `noindex`, `robots.txt`, the demo banner and the `[ZU BESTÄTIGEN]` badges.

1. Resolve every open item in `research/placeholders.md` and set `confirmed: true` for each value in
   `src/data/firm.ts`. Fill in what is still empty (UID number, insurer, opening hours, portrait credit).
2. Switch off demo mode, either
   - in Cloudflare Pages: environment variable `DEMO_MODE=false` (recommended), or
   - in code: `src/config.ts`, change the fallback `?? true` to `?? false`.
3. Set `SITE_URL` to the final domain.
4. Contact form: set it up as described in [Contact form](#contact-form) and send a test enquiry.
5. Build and check:
   - `grep -r "ZU BESTÄTIGEN\|PLATZHALTER" dist` returns nothing
   - `dist/robots.txt` contains `Allow: /` and the sitemap URL
   - no page contains `noindex`
6. After going live: submit `https://<domain>/sitemap-index.xml` in Google Search Console and Bing
   Webmaster Tools, and run PageSpeed Insights once.

Local test of the production variant:
`DEMO_MODE=false npx astro build --outDir dist-prod` (the folder is git-ignored).

## Presentation mode (pitch version)

`PRESENTATION_MODE=true npm run build` builds a clean version for showing to the client:

- no demo banner and no `[ZU BESTÄTIGEN]` badges;
- where a value is missing, a neutral text appears instead (`Termine nach Vereinbarung` for opening
  hours, `wird ergänzt` for UID, insurance and photo credit) – never an invented fact;
- `noindex` and `Disallow: /` stay on, because they depend on `DEMO_MODE` only.

Because the badges are hidden, the pitch version shows unconfirmed data without a marker.
`npm run open-items` regenerates `research/open-items.md` from `src/data/firm.ts` and the language
files: the list of everything still to confirm, and what the presentation version shows instead.
The GitHub Pages preview is built in presentation mode.

## Contact form

The form posts to `/api/contact`, a Cloudflare Pages Function in `functions/api/contact.ts`. Cloudflare
deploys it automatically together with the site. The function validates the enquiry and sends it as a
plain-text e-mail to the firm's inbox through the [Resend](https://resend.com) e-mail API. **Reply-To**
is the visitor's address, so answering the e-mail answers the enquiry. Nothing is stored.

Setup (done by the firm; the API key never goes into the code):

1. Create a Resend account and add and verify the sending domain (e.g. `akyuerek.at`) with the DNS records
   Resend shows. Sign the data processing agreement in the Resend account.
2. Create an API key with "sending access" only.
3. Cloudflare Pages → Settings → Variables and Secrets (Production):
   - `RESEND_API_KEY`: the key, type **Secret**
   - `CONTACT_TO`: the inbox that receives enquiries, e.g. `m.akyuerek@akyuerek.at` (several: comma-separated)
   - `CONTACT_FROM`: a sender on the verified domain, e.g. `Website <formular@akyuerek.at>`
4. Redeploy, send a test enquiry, check that it arrives and that replying reaches the sender.
5. Recommended: Cloudflare → Security → WAF → Rate limiting rule for the path `/api/contact`
   (e.g. 5 requests per minute per IP).

Behaviour:
- **With JavaScript:** the page validates the fields, sends in the background and shows the result in place
  (success, "please check the fields", or "please call or e-mail").
- **Without JavaScript:** the browser posts the form; the function answers with a short confirmation page
  in the visitor's language.
- **Not configured yet / local preview:** the endpoint answers "not configured" (or does not exist), and the
  form asks the visitor to call or e-mail. No enquiry is lost silently.
- **Spam protection without cookies or third-party scripts:** a hidden honeypot field, a minimum fill-in time
  of 3 seconds and a same-origin check. Bots get an "ok" answer, but nothing is sent.

Local test of the function: `npx wrangler pages dev dist` (Wrangler is not a project dependency); without the
three variables it answers "not configured".

Another e-mail service: only the `fetch(...)` call in `functions/api/contact.ts` needs changing. Then update
the processor named in the privacy policy (`privacy.sections[4]` in `de.ts` and `en.ts`).

## Optional team section

`src/components/TeamSection.astro` is switched off (`FEATURES.team = false` in `src/config.ts`). It shows
neutral `[PLATZHALTER]` cards with a monogram, no stock faces. Only switch it on with real people, their
consent and real photos.

## Fonts and licences

- **Source Serif 4** (headings) and **Source Sans 3** (body), both SIL Open Font License 1.1, installed
  from `@fontsource-variable/*` and served from this site via the Astro Fonts API. No request goes to any
  font service. Only the Latin files are preloaded; Latin Extended loads on demand.
- **Icons:** custom inline SVG (`src/components/Icon.astro`), no icon font.
- **Portrait:** rights to be confirmed (see `research/placeholders.md`).
- **Stock images:** none used. Free Freepik images would need a credit in the Impressum
  (`imprint.creditsStock` in the language files), see `research/missing-images.md`.

## Quality checks

Historical baseline before the three-language redesign (mobile, December 2026): production variant 100 / 100 / 100 / 100 on all 14 pages; demo build
99–100 / 100 / 100 with SEO lowered only by the intended `noindex`. Details and method:
`research/lighthouse-demo.md`. HTML validated with html-validate, JSON-LD checked per page, internal links
and anchors checked in both languages, no horizontal overflow at 320 px.
