# Open items and placeholders

Status: 11.12.2026. Everything below needs an answer from Dr. Akyürek before the site goes live.

A generated, always-current list of the open data items is in `research/open-items.md` (`npm run open-items`). This file adds the context and the file locations.

**How the markers work**
- `[ZU BESTÄTIGEN: …]` is a small dashed badge, rendered by `src/components/Tbc.astro`. It appears **only while `DEMO_MODE = true`** (`src/config.ts`). With demo mode off, the badges disappear, so every item must be resolved first, or the page shows an empty field (UID, insurance) or an unconfirmed value.
- `[PLATZHALTER: …]` appears only in the team component, which is switched off (`FEATURES.team = false`).
- In `src/data/firm.ts` every value has `confirmed: false` and a `source`. Set `confirmed: true` once a value is checked; its badge then disappears even in demo mode.

## 1. Firm and contact data (`src/data/firm.ts`)

| # | Item | Current value | Source | Where it is shown | To do |
|---|---|---|---|---|---|
| 1 | Legal name, legal form, FN, court, seat, purpose | Akyürek Rechtsanwalts GmbH, GmbH, FN 629896v, Handelsgericht Wien, Wien | Company register (evi.gv.at) | Impressum, footer, schema | Confirm (lines 22–33) |
| 2 | Address | Köstlergasse 1/23, 1060 Wien | Register and meinanwalt.at | Everywhere | Confirm (line ~40) |
| 3 | Geo coordinates | 48.19764, 16.35983 | Map link on meinanwalt.at | Map, schema | Confirm (line 50) |
| 4 | Phone | +43 1 585 01 08 | meinanwalt.at (directory, not official) | Header, hero, mobile bar, contact, footer, Impressum, schema | Confirm still current (line 56) |
| 5 | Fax | +43 1 585 01 08-20 | meinanwalt.at | Impressum | Confirm or remove (line 61) |
| 6 | E-mail | m.akyuerek@akyuerek.at | meinanwalt.at | Contact, footer, Impressum, schema | Confirm (line 66) |
| 7 | UID number | – | not public | Impressum | Provide (line 69) |
| 8 | Opening hours | – | not public | Home (location), contact | Provide; schema `OpeningHoursSpecification` is generated automatically once entered (line 76, format in the comment) |
| 9 | Nearest public transport | U4 Kettenbrückengasse | derived from the coordinates | Contact block | Confirm (line 83) |
| 10 | Bar association | Rechtsanwaltskammer Wien | derived from the seat; ÖRAK directory not reachable on 10.12.2026 | Impressum, About | Confirm entry in the RAK Wien list (line 86) |
| 11 | Professional liability insurer | – | not public | Impressum | Provide insurer and address (§ 21a RAO) (line 93) |
| 12 | Portrait rights / photographer | – | unclear | Impressum (image credits) | Confirm rights to `assets/raw/akyuerek-portrait.jpg` and the credit line (line 96) |
| 13 | Role in the company | Geschäftsführer und Gesellschafter (100 %) | Company register | Impressum, About CV | Confirm (line 106) |
| 14 | Domain | `https://www.akyuerek.at` | domain registered, not reachable on 10.12.2026 | canonical, hreflang, sitemap, schema, OG | Confirm the domain, then set `SITE_URL` (`src/config.ts` line 25 or the Cloudflare env variable) |

## 2. Content (`src/i18n/de.ts`, `src/i18n/en.ts`)

| # | Item | Where | To do |
|---|---|---|---|
| 15 | Languages besides German and English (Turkish, Italian) | Home hero reassurance line (`home.hero.reassurance.languagesTbc`), About page (`about.languagesTbc`, line 545), form language list (line 583), schema `knowsLanguage` (firm.ts line 109) | Confirm which languages he advises in. If Turkish is confirmed, add it to all four places; this is also the strongest case for a Turkish site version (`notes.md` § 7) |
| 16 | Current teaching (Universität Salzburg, Donau-Universität Krems) | About CV (`about.cv`) | Confirm the current state |
| 17 | Fee models and cost of the first meeting | Home "Kosten" (de.ts line 231) | Confirm which models are offered and whether the first meeting is charged; replace the badge with one factual sentence |
| 18 | Areas of practice | About "Schwerpunkte" | Confirm the list. A directory also lists Baurecht; it is not on the site. Asylum law is mentioned only via BFA procedures |
| 19 | Personal background (parents came from Ankara in 1972, Matura 1994) | not used | Use only with his express consent. It would strengthen the About page. Never publish his date of birth |
| 20 | Legal statements | see `proofreading.md` § 3 (23 items) | Review and sign off |
| 21a | Reply time to an enquiry | Home hero reassurance line (`firm.responseTime`, `home.hero.reassurance.responseTbc`) | The hero says "Rückmeldung so bald wie möglich". Name a concrete time (e.g. "innerhalb eines Werktags") only if the office can keep it |
| 21 | Contact form delivery | Built: `functions/api/contact.ts` e-mails enquiries via Resend (README, "Contact form") | The firm creates the Resend account, verifies the domain, signs the data processing agreement and sets `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` in Cloudflare. Confirm Resend as processor and the transfer basis to the USA in privacy policy § 5 (shown as `[ZU BESTÄTIGEN]`). If another mail service is preferred, swap the API call and the processor name |

## 3. Images

| # | Item | To do |
|---|---|---|
| 22 | Stock images F1–F8 and own photos (office, entrance, building) | None supplied; the design works without them. See `missing-images.md` |
| 23 | OG / social image | Generated from the portrait (1200 × 630). Fine once item 12 is confirmed |

## 4. Optional team section (switched off)

| # | Item | To do |
|---|---|---|
| 24 | `src/components/TeamSection.astro`, `TeamPlaceholderCard.astro` | Only if other staff should be shown, with their consent. Set `FEATURES.team = true` in `src/config.ts`, then replace the `[PLATZHALTER]` texts and the role prop. Without real people and real photos, leave it off |

## 5. Before switching off demo mode

1. Resolve items 1–21 and set `confirmed: true` in `firm.ts`.
2. Set `DEMO_MODE = false` (or the Cloudflare env variable `DEMO_MODE=false`) and `SITE_URL`.
3. Build and check: no `[ZU BESTÄTIGEN` and no `PLATZHALTER` in `dist/` (`grep -r "ZU BESTÄTIGEN\|PLATZHALTER" dist` must return nothing), `robots.txt` allows crawling and lists the sitemap, pages no longer carry `noindex`.
4. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
5. Complete the keyword check in `keywords.md`: only SERP checks q1–q3 (DuckDuckGo, at-de) were run, and English (and Turkish) demand was not measured. After launch, use Search Console data to confirm or adjust titles and descriptions.
