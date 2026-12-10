# Lighthouse results: demo site Dr. Metin Akyürek

Measured on 10.12.2026 after the QA fixes (commit `8b48d36`).

## Method

- Lighthouse 13.8.0, run locally from the CLI with Chrome (headless), **mobile** emulation and simulated throttling (the same settings PageSpeed Insights uses). The PSI API was not used because its anonymous quota was exhausted (see `notes.md` § 1.2).
- One run per page, 14 pages (7 DE + 7 EN). The 404 page is `noindex` by design and was not measured.
- Two builds:
  1. **Demo build** (`npm run build`, `DEMO_MODE = true`), served with `astro preview` (compressed responses). This build carries `noindex, nofollow` and `robots.txt` with `Disallow: /`.
  2. **Production variant** (`DEMO_MODE=false astro build --outDir dist-prod`), served with Python's `http.server`, which does **not** compress. Transfer sizes are therefore higher than they will be on Cloudflare Pages (Brotli). This build is indexable and shows what the SEO score will be after launch.

## 1. Demo build (`DEMO_MODE = true`)

| Page | Perf | A11y | BP | SEO | LCP | TBT | CLS | Transfer |
|---|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 69* | 0.8 s | 0 ms | 0 | 115 KiB |
| `/fremden-und-aufenthaltsrecht/` | 99 | 100 | 100 | 69* | 0.8 s | 120 ms | 0 | 97 KiB |
| `/staatsbuergerschaft/` | 100 | 100 | 100 | 69* | 0.6 s | 10 ms | 0 | 96 KiB |
| `/dr-metin-akyuerek/` | 99 | 100 | 100 | 69* | 1.1 s | 130 ms | 0 | 109 KiB |
| `/kontakt/` | 100 | 100 | 100 | 66* | 0.7 s | 0 ms | 0 | 93 KiB |
| `/impressum/` | 100 | 100 | 100 | 66* | 0.6 s | 10 ms | 0 | 91 KiB |
| `/datenschutz/` | 99 | 100 | 100 | 66* | 0.6 s | 110 ms | 0 | 92 KiB |
| `/en/` | 100 | 100 | 100 | 69* | 0.8 s | 40 ms | 0 | 115 KiB |
| `/en/immigration-and-residence-law/` | 100 | 100 | 100 | 69* | 0.8 s | 10 ms | 0 | 97 KiB |
| `/en/austrian-citizenship/` | 100 | 100 | 100 | 69* | 0.6 s | 10 ms | 0 | 96 KiB |
| `/en/dr-metin-akyuerek/` | 100 | 100 | 100 | 69* | 1.1 s | 30 ms | 0 | 109 KiB |
| `/en/contact/` | 100 | 100 | 100 | 66* | 0.7 s | 10 ms | 0 | 93 KiB |
| `/en/legal-notice/` | 100 | 100 | 100 | 66* | 0.6 s | 0 ms | 0 | 91 KiB |
| `/en/privacy-policy/` | 100 | 100 | 100 | 66* | 0.6 s | 10 ms | 0 | 92 KiB |

\* **Expected and intended.** The only failing SEO audit is `is-crawlable`, because demo mode sets `noindex, nofollow` and `Disallow: /`. Every other SEO audit passes. The production variant below shows the score once demo mode is switched off.

The TBT values of 110–130 ms on three pages are run-to-run noise in the simulated CPU throttling (the site ships no JavaScript bundles; the only scripts are three small inline scripts for menu, form and map). In the production run the same pages measured 0–30 ms.

## 2. Production variant (`DEMO_MODE = false`)

| Page | Perf | A11y | BP | SEO | LCP | TBT | CLS | Transfer (uncompressed) |
|---|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 1.1 s | 70 ms | 0 | 176 KiB |
| `/fremden-und-aufenthaltsrecht/` | 100 | 100 | 100 | 100 | 0.9 s | 20 ms | 0 | 145 KiB |
| `/staatsbuergerschaft/` | 100 | 100 | 100 | 100 | 0.9 s | 30 ms | 0 | 143 KiB |
| `/dr-metin-akyuerek/` | 100 | 100 | 100 | 100 | 1.3 s | 0 ms | 0 | 153 KiB |
| `/kontakt/` | 100 | 100 | 100 | 100 | 1.0 s | 50 ms | 0 | 139 KiB |
| `/impressum/` | 100 | 100 | 100 | 100 | 0.9 s | 0 ms | 0 | 131 KiB |
| `/datenschutz/` | 100 | 100 | 100 | 100 | 0.9 s | 0 ms | 0 | 133 KiB |
| `/en/` | 100 | 100 | 100 | 100 | 1.1 s | 30 ms | 0 | 175 KiB |
| `/en/immigration-and-residence-law/` | 100 | 100 | 100 | 100 | 0.9 s | 70 ms | 0 | 144 KiB |
| `/en/austrian-citizenship/` | 100 | 100 | 100 | 100 | 0.9 s | 10 ms | 0 | 143 KiB |
| `/en/dr-metin-akyuerek/` | 100 | 100 | 100 | 100 | 1.3 s | 10 ms | 0 | 153 KiB |
| `/en/contact/` | 100 | 100 | 100 | 100 | 1.0 s | 70 ms | 0 | 139 KiB |
| `/en/legal-notice/` | 100 | 100 | 100 | 100 | 0.9 s | 0 ms | 0 | 131 KiB |
| `/en/privacy-policy/` | 100 | 100 | 100 | 100 | 0.9 s | 30 ms | 0 | 132 KiB |

**Result: 100 / 100 / 100 / 100 on all 14 pages.** The target (≥ 95 in every category) is met.

## 3. Before and after

| Metric (mobile) | lawpoint.at, live (10.12.2026) | New site, homepage (production variant) |
|---|---|---|
| Performance | 66–67 | 100 |
| Accessibility | 93 | 100 |
| Best Practices | 100 | 100 |
| SEO | 92 | 100 (demo build: 69, only because of `noindex`) |
| LCP | about 32.7 s | 1.1 s (demo build: 0.8 s) |
| CLS | 0 | 0 |
| Page weight | 6,464 KiB | 176 KiB uncompressed, 115 KiB compressed |
| JavaScript | 240 KiB main bundle | no bundles; three inline scripts (menu, form, map), each under 2 KB |
| Third-party requests | none | none (OpenStreetMap loads only after the visitor clicks the map button) |
| Cookies / tracking | none | none |

For reference, the strongest competitor measured in `notes.md` § 3 (fremdenrecht.at) scored 100 / 100 / 96 / 100 with an LCP of 1.5 s and 139 KiB.

## 4. Fixes made during QA

| Problem found | Cause | Fix |
|---|---|---|
| CLS 0.049 on `/en/contact/` | Body font swapped in after first paint | Both Latin WOFF2 files (serif + sans) are preloaded; metric-adjusted fallbacks from the Astro Fonts API |
| Accessibility 97 on three pages (`target-size`) | The sticky mobile call bar covered links at the bottom of the first screen | The bar now slides in only after 35vh of scrolling (CSS scroll-driven animation, no JS). Browsers without support show it as before |
| H1 overflow at 320 px | Long German compounds ("Staatsbürgerschaftsrecht") | Soft hyphens in the H1 copy, smaller minimum H1 size, `hyphens: auto` for German h2–h4 |
| Overflow at 320 px on practice pages | Grid/flex items with min-content width | `min-width: 0` on the practice grid children and the FAQ question |

## 5. Re-running the measurement

```sh
npm run build && npm run preview        # demo build on http://localhost:4321
npx lighthouse http://localhost:4321/ --view   # mobile emulation is Lighthouse's default
```

After deployment to Cloudflare Pages, PageSpeed Insights (https://pagespeed.web.dev/) gives the field-comparable numbers, including Brotli compression.
