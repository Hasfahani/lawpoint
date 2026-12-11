# Research notes: website demo for Dr. Metin Akyürek

Research date: 10.12.2026. Every fact has its source next to it. `[ZU BESTÄTIGEN: …]` marks anything that still needs to be confirmed. Nothing here is guessed.

---

## 0. Read this first: the brief contradicts the official register

The brief treats Dr. Akyürek as a partner of **lawpoint**. The company register no longer says so.

| Fact | Source |
|---|---|
| On 09.10.2026 the firm name changed from "lawpoint Hütthaler-Brandauer & Akyürek Rechtsanwälte GmbH" to "**lawpoint Hütthaler-Brandauer Rechtsanwalts GmbH**" (FN 558453f) | https://www.evi.gv.at/b/fb/bpp-3hx |
| Same publication: "Spaltung zur Aufnahme in die solis III green energy solutions GmbH (FN 629896 v) durch Übertragung des Teilbetrieb Akyürek". Shareholder resolutions dated 17.08.2026 and 22.09.2026 | https://www.evi.gv.at/b/fb/bpp-3hx |
| Same publication: "Geschäftsführer/in Dr. Metin Akyürek gelöscht" and "Gesellschafter/in Dr. Metin Akyürek gelöscht" | https://www.evi.gv.at/b/fb/bpp-3hx |
| The live lawpoint Impressum already shows the new name and a single managing director who is not Dr. Akyürek. This means **the live site is up to date, and the brief is not** | https://www.lawpoint.at/impressum/ |
| Dr. Akyürek now runs **Akyürek Rechtsanwalts GmbH**, FN 629896v, Handelsgericht Wien. Address: **Köstlergasse 1/23, 1060 Wien**. Entered in the register 11.06.2024, previously named solis III green energy solutions GmbH. Business purpose: Ausübung der Rechtsanwaltschaft (§ 21c Z 6 RAO). Share capital EUR 35,000 | https://www.evi.gv.at/f/629896v |
| Managing director of that firm: Dr. Metin Akyürek, with power of representation since 11.06.2024. Sole shareholder: Dr. Metin Akyürek, entered 08.10.2026. Address, name, business purpose and the split were all entered 09.10.2026 | https://www.evi.gv.at/f/629896v |
| A lawyer directory gives the same address (Köstlergasse 1/23, 1060 Wien) and the website akyuerek.at | https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer |
| **akyuerek.at does not work.** The DNS name resolves, but the server times out (tested 10.12.2026). In September 2021 it showed only an Apache default page | Wayback Machine, snapshot 20210921 of akyuerek.at |
| lawpoint's team page no longer lists Dr. Akyürek in the text. He appears only as an image alt text ("Dr. Metin Akyürek Profilfoto", photo from 2021) | https://www.lawpoint.at/team/ |

**Recommendation.** Your brief says "the main target is the lawyer dr metin, the website is his". So build the demo as the **first website of Akyürek Rechtsanwalts GmbH**, not as a lawpoint redesign. Three reasons:
1. lawpoint's brand, domain, team and Life Sciences positioning now belong to a firm he has left. A redesign of lawpoint.at would show him a site he can't use.
2. His own firm has no working website at all. That makes it the bigger opportunity: "before" is a dead domain.
3. Naming him as a lawpoint partner would now be untrue, and § 47 (2) RL-BA 2015 requires advertising to be "wahr" (truthful).

`[ZU BESTÄTIGEN: Should the demo be built for Akyürek Rechtsanwalts GmbH (recommended), or stay a lawpoint redesign?]`

Under the recommended pivot, the lawpoint audit (section 1) still matters: it is the site he worked under until October 2026, and it serves as the reference point for "before".

---

## 1. Audit of the current site lawpoint.at

Pages downloaded on 10.12.2026: home, /en/, Spezialgebiete pages, team, kontakt, impressum, datenschutz, news, robots.txt, sitemap.xml.

### 1.1 Technology
- WordPress 7.2 with the BusinessLounge theme, plus **two page builders** (Elementor 4.4.3 and WPBakery) and Slider Revolution 7.2.2, Yoast SEO and W3 Total Cache. Hosting: Plesk, nginx, PHP 8.3.
- Fonts are self-hosted (OMGF plugin). Lighthouse recorded requests only to www.lawpoint.at: no third-party requests, no tracking and no cookie banner were found. The site already does this well, and the new site must be at least as good.

### 1.2 Performance: Lighthouse 13.8.0, run locally, mobile, 3 runs
The PageSpeed Insights API returned HTTP 429 (anonymous quota used up). Lighthouse was therefore run locally with Chrome, using the same mobile emulation and simulated throttling as PSI.

| Category | Mobile (3 runs) | Desktop |
|---|---|---|
| Performance | 67 / 66 / 67 | 73 |
| Accessibility | 93 | 95 |
| Best Practices | 100 | 100 |
| SEO | 92 | 92 |

Mobile metrics:
- FCP 1.8 s; **LCP about 32.7 s**; TBT 30–70 ms; CLS 0; Speed Index 7.0–7.7 s.
- **Page weight 6,464 KiB.** One PNG ("Untitled-2-3.png") alone is **5,747 KiB**. Lighthouse estimates 5,064 KiB of savings from image delivery.
- Render-blocking resources cost about 940 ms. The main JS bundle is 240 KiB.
- Desktop LCP is 5.4 s.

Failed audits: color-contrast (12 elements); heading-order; landmark-one-main (no `<main>` element); meta-description; unused CSS and JS; cache lifetimes.

### 1.3 SEO and structure
- Homepage title: "lawpoint | Life Sciences, Healthcare & Corporate Law". It contains neither "Wien" nor "Rechtsanwalt".
- **No meta description** on the homepage or on most other pages.
- The homepage's only H1 is "News". Team, Kontakt, Impressum, Datenschutz and Spezialgebiete pages have **no H1 at all**.
- hreflang uses `de-DE` and `en-US` instead of `de-AT`, and og:locale is `de_DE`. Both signal Germany, not Austria.
- The navigation appears 3 times in the DOM.
- Structured data is limited to Yoast's generic WebPage and Organization. There is no LegalService, no PostalAddress, no opening hours and no FAQ markup.
- NAP (name, address, phone) is inconsistent across pages and with the register:

  | Where | Address | Phone |
  |---|---|---|
  | Kontakt page | "Otto-Bauer-Gasse 4" | +43 1 587 05 58 |
  | Impressum | "Otto Bauer Gasse 4" | +43 / 1 / 5870558 |
  | Register | Otto-Bauer-Gasse 4/5 | – |

  Sources: https://www.lawpoint.at/kontakt/, https://www.lawpoint.at/impressum/, https://www.firmenbuchgrundbuch.at.

### 1.4 Content and language
- **German errors:**
  - "Wer wir sind?" (a statement written with a question mark)
  - "Arbeitsmarkförderungsgesetz" (typo for Arbeitsmarktförderungsgesetz)
  - "publiziert regelmäßigen" (wrong grammar)
- **Problematic under the professional rules:**
  - "bis zum positiven Abschluss" (implies a promised outcome)
  - "ausgewiesene Experten" (a self-praising claim)
- **Homepage tiles:** "ARBEITSRECHT" appears 3 times, while Gemeinderecht is missing.
- **English pages:**

  | Live wording | Problem | Correct |
  |---|---|---|
  | "Alien / Residence Law" | dated term | Immigration and Residence Law |
  | "Community Law" for Gemeinderecht | means EU law in English | Municipal Law |
  | "Labor Law" | US spelling | Employment Law |
  | "CORPORATE LAW UND M&A" | German "und" | Corporate Law and M&A |
  | "Who we are?" | wrong question mark | Who we are |
  | "Job Title: Attorneys at law" | raw label | – |

  The menu item "Gesellschaftsrecht und M&A" is not translated. The news items on the EN pages are in German, and the EN team page's title and meta description are in German too.
- The news feed covers only Life Sciences. The firm's positioning is Life Sciences and corporate law, which is a different profile from Dr. Akyürek's.

### 1.5 Summary
The site is technically outdated: two page builders plus a slider, a 6.4 MB homepage and a mobile LCP of about 33 s. Its basic SEO is missing: no H1s, no meta descriptions, and hreflang pointing to Germany. Its content contains errors and wording that is risky under the professional rules. And for the pivot, the main point: **Dr. Akyürek's areas of practice (immigration and public law) do not appear on it at all.**

---

## 2. Verified profile of Dr. Metin Akyürek

### 2.1 Facts that may be used on the site

| Fact | Source |
|---|---|
| Title "Dr.", and "Univ. Lektor" (university lecturer) | team lex profile, Wayback snapshot of 20.09.2024: http://web.archive.org/web/20240920102805/https://teamlex.at/team/metinakyuerek/ |
| "seit 2013 selbständiger Rechtsanwalt" (self-employed lawyer since August 2013), with focus on Verwaltungsrecht, öffentliches Wirtschaftsrecht, Fremden- und Europarecht | same |
| "Er berät ausländische Unternehmer bei der Betriebsansiedelung in Österreich" (advises foreign entrepreneurs on setting up a business in Austria) | same |
| Mag. iur., Universität Salzburg (Nov 2000); Dr. iur., Universität Salzburg (Apr 2003) | same, CV |
| University assistant, Universität Salzburg: Jun 2001–2006 and 2008–2009 | same, CV |
| **Schriftführer (clerk) at the Constitutional Court (VfGH)**, Aug 2006–2008; Dienstprüfung (civil-service exam) at the VfGH, Jan 2008 | same, CV |
| Rechtsanwaltsanwärter (trainee lawyer) "in namhaften Wirtschaftskanzleien", Jan 2010–2013 | same, CV |
| Rechtsanwaltsprüfung (bar exam) "mit Auszeichnung" (with distinction), Apr 2012 | same, CV |
| Lecturer at Universität Salzburg (since 2009) and Donau-Universität Krems | same |
| Member of the Menschenrechtsbeirat (human rights advisory board), CV row 2009–2012 | same |
| Head of Department Law and Ethics, Siemens Academy of Life, 2010–2015 | same |
| team lex, practice area "Corporate Migration und Enterprise Settlement": Betriebsansiedelung (setting up a business), founding branches in Austria, posting of employees | Wayback snapshot of the teamlex.at practice page (file `wb_cm.html`) |
| Article: Akyürek, M., "Die Ausübung des 'Freizügigkeitsrechtes' als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder", *Zeitschrift für öffentliches Recht* 62(4), 2007, p. 595. Affiliation given: Verfassungsgerichtshof Wien | https://link.springer.com/article/10.1007/s00708-007-0202-5 |
| Legal opinion (co-author), 05.05.2006, Universität Salzburg, Fachbereich Öffentliches Recht, commissioned by Volkshilfe OÖ and migrare. Topic: whether it is constitutional to treat Austrians' family members worse than EEA citizens' family members under FPG, NAG and AuslBG. **On the site, cite only the title and his own role; do not name the co-author** | https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf |
| Firm, managing director and address: see section 0 | https://www.evi.gv.at/f/629896v |

### 2.2 Directory data only: confirm before use
| Data | Source | Status |
|---|---|---|
| Languages: English, Turkish, Italian | meinanwalt.at (URL above) | `[ZU BESTÄTIGEN: languages and level]` |
| Phone 01 585 0108, fax 01 585 0108-20, e-mail m.akyuerek@akyuerek.at | meinanwalt.at | `[ZU BESTÄTIGEN: still current?]` |
| Areas: Verwaltungsrecht, Wirtschaftsrecht, Fremden- und Asylrecht, Europarecht | meinanwalt.at | matches team lex |
| Areas: Baurecht und Bauträgerrecht, Europarecht und Internationales Recht, Fremden-, Asyl- und Migrationsrecht, Verwaltungsrecht, Wirtschafts- und Unternehmensrecht. Address still Otto-Bauer-Gasse 4/5 (outdated) | https://www.rechteasy.at/anwalt/metin-akyuerek/ | `[ZU BESTÄTIGEN: Is Baurecht still an area of practice?]` |
| Entry in the Rechtsanwaltskammer Wien (Vienna bar) register | rechtsanwaelte.at (ÖRAK directory) did not resolve via DNS on 10.12.2026 | `[ZU BESTÄTIGEN: RAK Wien entry and Rechtsanwaltscode]` |

### 2.3 Personal: publish only with his consent
- projektXchange (an integration project of the Austrian Red Cross) has an ambassador profile of him (Wayback snapshot 20240521). It describes his parents coming to Austria from Ankara as guest workers in 1972, and his Matura in 1994 and his law studies in Salzburg. **Do not publish his date of birth.** The family story would make a strong "Über mich" (about me) section, but only with his express consent. `[ZU BESTÄTIGEN: Approval to use his personal background]`

### 2.4 Unknown: placeholders needed
`[ZU BESTÄTIGEN: …]` for each of these:
- Opening hours
- Current phone and e-mail
- UID number (VAT ID)
- Geo coordinates of the office
- Professional liability insurer
- Current teaching posts
- Fees and initial consultation (whether there is one, and what it costs)
- Professional photos and the right to use them (the 2021 lawpoint photo belongs to lawpoint, so the rights are unclear)
- Whether there are other staff. The team section uses `[PLATZHALTER]` cards only.

---

## 3. Competitor analysis

Method:
- Each homepage (or the relevant page) was downloaded and checked for title, H1, hreflang, schema, phone links, CTAs and tracking.
- Lighthouse 13.8.0 was run locally, mobile, once per site, on 10.12.2026.
- Rankings come from DuckDuckGo HTML (region at-de) as a stand-in for Google, because Google showed a CAPTCHA.

**This comparison is for internal use only.** § 47 (3) Z 2 RL-BA 2015 forbids naming another law firm in a comparison, so none of it may appear on the site.

### 3.1 Competitors named in the brief

| Firm | Positioning and USP | Languages | Trust and conversion | Schema | Lighthouse mobile (Perf / A11y / BP / SEO; LCP) | Weak points |
|---|---|---|---|---|---|---|
| **fremdenrecht.at** (exact-match domain) | Immigration and asylum law in Vienna. Title "Fremdenrecht \| Asylrecht in Wien". Ranks #2 and #6 for "Anwalt Fremdenrecht Wien" | DE only | Phone link, plain layout | Person, Organization | **100 / 100 / 96 / 100; 1.5 s; 139 KiB** | No EN or TR, so foreign clients without German are not served. Minimal design and little trust content |
| **Bajrami Pateter Partner** (bpp.law, Graben 14–15) | Full-service partnership. H1 "Ihr Erfolg ist unser Maßstab." | DE / EN, x-default | No phone links | none | 82 / 85 / 100 / 100; 4.4 s | No schema; weaker accessibility; generic H1 |
| **HSP** (hsp.law) | Large commercial firm. H1 "Erfolg. Durch Expertise. HSP.law." | DE / EN / RU / **TR** | Google Analytics and Tag Manager (tracking) | – | 72 / 92 / 100 / 100; 9.1 s; 4.0 MB | No meta description; slow; immigration law is a side topic |
| **Schmelz** (rechtampunkt.at, Währinger Str. 16/14, 1090; schmelz.at is a school) | General practice. Immigration law is a minor area | DE / EN | "Termin online buchen" (book online); Google Analytics; Google Maps iframe loaded directly (GDPR issue) | LegalService, LocalBusiness, OpeningHours | 62 / 100 / 96 / 100; 8.6 s | Joomla; slow |
| **Taylor Wessing, International Turkish Desk** (Vienna-led since April 2023) | B2B: Turkish companies in the CEE region | EN page, Turkish CTA "Buraya tıklayın" | Google Analytics | – | 72 / 91 / 100 / 100; 4.9 s | Not aimed at private clients or SMEs; impersonal |
| **mtrlegal.com** (pattern reference, Berlin page for Turkish-speaking clients) | City landing pages for Turkish-speaking clients | DE / TR / … | "Jetzt Termin vereinbaren" (book now), many phone links | LegalService, City, Geo, OpeningHours | 61 / 89 / 77 / 92; **TBT 12.5 s** | Very heavy JS. Worth copying: city landing page, local schema, phone CTA |

### 3.2 Other competitors found through keyword searches

| Firm | Where it ranks (DuckDuckGo at-de) | USP | Languages | Lighthouse mobile | Notes |
|---|---|---|---|---|---|
| **dikme-law.at** (sole practitioner) | q1 "Anwalt Fremdenrecht Wien", q2 "Rechtsanwalt Aufenthaltstitel Wien" | Criminal law, administrative (penal) law, immigration and residence law. "8+ Jahre", 4-step process, fees explained (RATG / AHK / flat fee), "kostenlose Einschätzung" (free assessment), FAQ | DE / EN / FR / **TR** | **98 / 96 / 100 / 100; 2.1 s** | **Closest direct competitor:** same profile, Turkish, fast. Loads Google Fonts. Weakness: no academic or VfGH background |
| **anwaltklammer.com** | q1, q2, q3 | Flat-fee packages, "Erstberatung € 180" (initial consultation €180), WhatsApp, 3-step process | ar / de / en / es / fa / ru (6) | 95 / 97 / 100 / 92; TBT 230 ms | HubSpot (tracking). Strong brand: also shows up in autocomplete ("dr. klammer säumnisbeschwerde") |
| **lawandbeyond.at** | **#1** for "Rot-Weiß-Rot-Karte Anwalt Wien"; q1 | "Termin buchen" (book an appointment), initial consultation section | DE / EN | 81 / 100 / 100 / 100; 3.8 s | Strong on the Red-White-Red Card |
| **advokat-wien.at** | q3 | Red-White-Red Card "Fixpreis € 5.000" (fixed price) | 6 languages incl. TR | – | FAQPage schema |
| **rechtsanwalt-raidl.at** | **#1** for "Rechtsanwalt Aufenthaltstitel Wien" | Reviews, "Jetzt Termin buchen" | DE / EN / UK | **37** / 91 / 100 / 92; TBT 1.65 s | Slow, but ranks #1, so content and links count for a lot |
| **aj-rechtsanwalt.at** | q2 | Immigration law | ar / de / en | – | – |
| **rihs.law** | q2, q3 | Public-law boutique | DE / EN | – | Closest in academic profile |
| **ra-pogorzelski.at** | q1 | – | DE / EN / PL | – | Attorney and FAQPage schema |
| Directories: meinanwalt.at, anwaltfinden.at, anwalt-wien.co.at | q1 top places | – | – | – | Directories take the top spots, so a complete directory profile pointing to the new site is part of the plan |
| Public sources: wien.gv.at, oesterreich.gv.at, AK Wien | q3 | – | – | – | Informational intent is served by public authorities. Answer it on the site with FAQs |

**Open:** queries q4–q13 were blocked by DuckDuckGo's rate limit on 10.12.2026, so they returned no results:

| Query | Topic |
|---|---|
| q4 | Anwalt Staatsbürgerschaft Wien |
| q5 | Arbeitsrecht |
| q6 | Gesellschaftsrecht |
| q7 | Familienzusammenführung |
| q8 | Beschwerde MA 35 |
| q9 | Verwaltungsrecht |
| q10 | türkischer Anwalt Wien |
| q11 | immigration lawyer Vienna |
| q12 | Turkish speaking lawyer Vienna |
| q13 | Avukat Viyana |

`[ZU BESTÄTIGEN: Repeat these later or check them in Search Console. They are not needed for the build.]`

### 3.3 Patterns in the market
1. **Fast and accessible is already normal.** fremdenrecht.at scores 100/100/96/100 and dikme-law 98/96/100/100. 95+ in every category is the minimum, not a differentiator.
2. **Languages are a competitive factor.** dikme (TR), anwaltklammer (6 languages), advokat-wien (6 incl. TR) and HSP (TR) all offer more than DE and EN.
3. **Conversion elements:** clear booking CTAs, phone links, a process in 3–4 steps, transparency about fees and initial consultation, and FAQs.
4. **Weak spots:**
   - Most sites use tracking (Google Analytics, Tag Manager, HubSpot) or load Google Maps or Google Fonts directly.
   - **No competitor shows experience at the Constitutional Court or academic publications** in this field.
   - Schema is patchy.
   - The citizenship and "Säumnisbeschwerde" (complaint about authority inaction) niche is served mainly by a single brand.

---

## 4. How the new site will stand out

These are internal positioning points. On the site they appear only as factual statements, never as comparisons.

1. **Authority you can verify, not claims.**
   - Experience at the Constitutional Court (2006–2008).
   - Doctorate, a 2007 journal article on the rights of family members from third countries, and a 2006 legal opinion on FPG, NAG and AuslBG.
   - University teaching.
   - All of these are facts that can be checked and are permitted under RL-BA. No other site in this market shows them.
2. **A specific angle:** constitutional and administrative law used for residence and citizenship procedures, including Beschwerde (appeals) and Säumnisbeschwerde. Plus corporate immigration (Betriebsansiedelung) for businesses.
3. **Privacy as part of the trust message:**
   - No cookies, no tracking, self-hosted fonts, and the map loads only after a click.
   - For a firm that handles residence matters, this is a credible signal: "Ihre Anfrage bleibt bei uns" (your enquiry stays with us).
4. **Native multilingualism, in the right order:**
   - DE and EN at the same high quality from the start.
   - Turkish next, once confirmed.
   - The structure is ready for right-to-left languages (Arabic, Farsi), since Syrian citizens are now Vienna's second-largest foreign group (section 7).
5. **Transparency without promises:**
   - Process in steps.
   - What documents to bring.
   - How fees work (RATG, AHK, or agreed), as on dikme and klammer, but with no prices invented. `[ZU BESTÄTIGEN: fee model]`
6. **Speed:** a static site with no client JS, WebP images and an LCP under 2 s, matching the best in this market.
7. **Local SEO done properly:**
   - de-AT hreflang, consistent NAP, and LegalService, Attorney and FAQPage schema.
   - Pages that match search intent, e.g. "Staatsbürgerschaft Wien" and "MA 35 Säumnisbeschwerde".

---

## 5. Psychology principles and design decisions

| Principle | Source | Design decision |
|---|---|---|
| A first impression forms within about 50 ms and mostly depends on visual appeal | Lindgaard et al. 2006, *Behaviour & Information Technology* 25(2):115–126, doi:10.1080/01449290500330448 | The hero is calm and has a clear visual hierarchy: portrait, one statement, one CTA. No slider and no clutter |
| Trust comes from design quality, upfront disclosure, current content and links to the wider web. Typos hurt credibility | NN/g, https://www.nngroup.com/articles/trustworthy-design/ | Proofread everything (`proofreading.md`). Show fee model, process and response time upfront. Link to the register entry, RAK Wien and publications (Springer DOI). Show a "Stand" (last updated) date |
| People scan in an F-pattern | NN/g, https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ | Put key information at the start of headings and paragraphs, use short bullets and front-load keywords in H2s. In RTL languages the pattern is mirrored (logical CSS properties) |
| Blue is associated with competence | Labrecque & Milne 2012, *Journal of the Academy of Marketing Science* 40:711–727 | A deep, muted blue as the main colour. Accents sparingly |
| Images of people with faces increase appeal and trust | Cyr, Head, Larios & Pan 2009, *MIS Quarterly* 33(3):539–566 | A real portrait of Dr. Akyürek above the fold. **No stock people presented as the team** (that would be misleading) |
| People prefer content in their own language | CSA Research 2020 "Can't Read, Won't Buy" (8,709 consumers in 29 countries; 76 % prefer content in their own language, 40 % never buy from sites in other languages): https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Consumers-Prefer-their-Own-Language | A language switcher with each language's own name, visible in the header. EN equal to DE. TR next |
| Hick's law: more choices mean slower decisions | (standard HCI principle) | At most 5 top-level menu items. One primary CTA ("Termin vereinbaren", book an appointment) and one secondary (phone) |
| Reducing uncertainty: show the process | NN/g, trustworthy design (disclosure) | A 3–4 step section: enquiry, assessment of documents, strategy and fees, representation before authority or court |
| **No pressure tactics** | § 47 (3) Z 3 RL-BA 2015: no acquiring clients by "Ausnützung einer Zwangssituation" (exploiting someone's distress) | No countdowns, no fear marketing ("Abschiebung droht!", deportation looming), no scarcity tricks. Calm, factual language. Deadlines are stated as information only (e.g. appeal deadlines) |

---

## 6. What lawyers want from their website, and the rules it must follow

### 6.1 Rules: RL-BA 2015 (ÖRAK, version of 29.09.2023)
Source: https://www.oerak.at/fileadmin/user_upload/Gesetzestexte/RL-BA/RL-BA_2015_29092023.pdf
- § 47 (1): a lawyer advertises primarily through the quality of their work.
- § 47 (2): advertising must be "wahr, sachlich, in Einklang mit Ehre und Ansehen des Standes" (true, factual, in keeping with the profession's honour and standing).
- § 47 (3) prohibits in particular:

  | Item | Prohibited |
  |---|---|
  | Z 1 | Loud, boastful self-praise |
  | Z 2 | Comparisons with a named other law firm |
  | Z 3 | Acquiring clients by exploiting someone's distress |
  | Z 5 | Naming clients without their consent |
  | Z 6 | Benefits for referrals |

- § 48: the lawyer must stop improper advertising by third parties. § 49: rules for media.
- What this means for the copy:
  - Use "Tätigkeitsschwerpunkte" (areas of focus), never "Spezialist" or "Experte".
  - No superlatives ("führend", "beste" — leading, best).
  - No success rates, testimonials, rankings or case numbers.
  - No promised outcomes.

### 6.2 What a lawyer like Dr. Akyürek is likely to value
- Being presented with dignity and accuracy (academic background and VfGH experience). No "salesy" look.
- Enquiries that are better qualified: a form with area of law, type of procedure, deadline and language, so the first call is efficient.
- Low maintenance: a static site, content in one file per language, and no plugins to update.
- Legal certainty: a complete Impressum (§ 5 ECG, § 14 UGB, § 25 MedienG), a privacy policy, no cookies and no tracking.
- Ownership: his own domain and his own code (GitHub plus Cloudflare Pages), no lock-in to an agency.
- Something that can be extended: a new language or practice-area page can be added without a developer (see README).

---

## 7. Recommended extra languages (based on Vienna's population)

Source: Wiener Integrations- & Diversitätsmonitor 2026, https://www.wien.gv.at/spezial/integrationsmonitor/integrationsmonitor/demografie-and-einwanderungsrecht/
- Population on 01.01.2026: 2,040,914. Foreign citizens: 36.8 %. Foreign origin: 46.8 %.
- Largest groups by **origin**: Serbia 98,864 (4.8 %), **Turkey 77,568 (3.8 %)**, Germany 75,871 (3.7 %).
- Largest groups by **citizenship**: Serbia 76,220, **Syria 71,273 (now second largest)**, Germany 64,019.
- 591,325 people of third-country origin. Migration from Ukraine since 2022; from Afghanistan, Iraq and Syria since 2015.

| Priority | Language | Reason | Condition |
|---|---|---|---|
| 1 | **Türkisch** (Turkish) | Second-largest origin group; listed as his language in a directory; demand shown by "anwalt türkisch wien" in autocomplete; competitors offer it (dikme, HSP, advokat-wien) | `[ZU BESTÄTIGEN: Is his Turkish good enough for legal advice?]` |
| 2 | BKS (Bosnian/Croatian/Serbian) | Largest group (Serbia) | Only if he or a member of staff speaks it |
| 3 | Arabic (RTL) | Syria is now the second-largest citizenship group; immigration and family reunification demand | Only with a qualified translation **and** someone who can advise in Arabic or work with an interpreter |
| 4 | Russian / Ukrainian; Farsi / Dari (RTL) | Arrivals since 2015 and 2022 | Same condition |
| – | Italian | Listed in the directory, but local demand is low | Optional |

**Recommendation:** for now, DE (default) and EN only, as the brief requires. Build the i18n and RTL structure so that TR, and later AR or FA, can be added by adding one content file each. No language goes live until Dr. Akyürek has confirmed it.

---

## 8. Second area of practice: recommendation

The brief asks for Fremden- und Aufenthaltsrecht (immigration and residence law) plus the area with the most local demand that fits Dr. Akyürek.

| Option | Demand (Google autocomplete, gl=at) | Fit with his profile | Competition |
|---|---|---|---|
| **A: Staatsbürgerschaftsrecht** (citizenship: naturalisation, MA 35, Säumnisbeschwerde) | High: "staatsbürgerschaft österreich" plus beantragen / kosten / voraussetzungen / wie lange dauert / wartezeit / anwalt; "anwalt staatsbürgerschaft wien"; "staatsbürgerschaftsrecht anwalt wien"; "ma 35 staatsbürgerschaft"; "säumnisbeschwerde ma 35 kosten" / wien / anwalt | Very strong: public law, VfGH, administrative court procedure | Medium. Klammer is visible for Säumnisbeschwerde. Few dedicated pages |
| B: Corporate Immigration / Betriebsansiedelung (setting up a business; Red-White-Red Card for staff) | Medium to high for "rot weiß rot karte" (mostly informational intent); low for "Betriebsansiedelung" | Very strong: his own verified focus (team lex) | Lower for business clients. lawandbeyond leads on the Red-White-Red Card |

**Recommendation: A, Staatsbürgerschaftsrecht**, with demand that is clearly local (MA 35, Vienna) and a strong fit. B is covered as a block on the homepage and as a section on the immigration law page (Red-White-Red Card, posting of employees, setting up a business), and can become its own page later.

Note: the last autocomplete check (administrative penal law, trade law, building law, employment law, business set-up, key workers, 1060/Mariahilf; EN and TR seeds) was stopped while it ran. No results were saved. It isn't needed to decide between A and B. `[ZU BESTÄTIGEN: repeat if wanted]`

`[ZU BESTÄTIGEN: Dr. Akyürek confirms option A as an area of practice]`

---

## 9. Before and after: targets for the demo

| Metric | lawpoint.at (live, mobile) | akyuerek.at | Target |
|---|---|---|---|
| Performance | 66–67 | not reachable | ≥ 95 |
| Accessibility | 93 | – | ≥ 95 (aim for 100), WCAG 2.2 AA |
| Best Practices | 100 | – | 100 |
| SEO | 92 | – | 100 (demo: noindex lowers the SEO score; also measure with that tag removed) |
| LCP | about 32.7 s | – | < 2.0 s |
| Page weight | 6,464 KiB | – | < 400 KiB (home) |
| H1 / meta description | missing | – | present on every page |
| Schema | generic | – | LegalService, Attorney/Person, BreadcrumbList, FAQPage |
| Cookies / tracking | none | – | none |

Note: `noindex` makes Lighthouse fail the "is-crawlable" audit, which costs SEO points. That is expected for the demo. The SEO score is therefore measured a second time without the tag (documented in the summary).

---

## Design-System

Approved on 10.12.2026: concept **"quiet authority"** for **Akyürek Rechtsanwalts GmbH**. This section is binding for the build. Refinements during the build must stay inside this system.

### Concept
The site should look like a careful, academic lawyer: calm, precise, Viennese and approachable. The portrait (light background, navy suit) sets the colours, so that photo and page read as one piece. No visual noise, no sliders, no animation for its own sake.

### Colours (CSS custom properties)

| Token | Value | Use | Contrast (WCAG) |
|---|---|---|---|
| `--c-navy` | `#1C2A4A` | primary colour: headings, primary button, footer background | 13.4 : 1 on paper; white on navy 14.2 : 1 |
| `--c-navy-2` | `#2C4A7A` | links, hover of primary button | 8.4 : 1 on paper; white on it 8.9 : 1 |
| `--c-ink` | `#1B2333` | body text | 14.8 : 1 on paper |
| `--c-muted` | `#4A5263` | secondary text, captions | 7.4 : 1 on paper, 6.5 : 1 on stone |
| `--c-paper` | `#FAF8F4` | page background (warm off-white) | – |
| `--c-stone` | `#EFEAE1` | alternating section background | – |
| `--c-white` | `#FFFFFF` | cards, form fields | – |
| `--c-line` | `#D6CFC2` | decorative dividers only (not used for meaning) | 1.5 : 1 (decorative) |
| (form field borders) | `--c-muted` | borders of form fields (non-text contrast ≥ 3 : 1) | 7.4 : 1 |
| `--c-brass` | `#7A5820` | accent: thin rules, small labels, step numbers. < 5 % of the area | 6.1 : 1 on paper, 5.4 : 1 on stone |
| `--c-brass-light` | `#C9A45C` | focus ring and accent on navy; decorative rules (eyebrow rule, card and column rules, panel edges) | 6.0 : 1 on navy |
| `--c-brass-tint` | `#F8F1E3` | background of the deadline band only | ink 14.0 : 1, navy-2 links 7.9 : 1 |
| `--c-brass-line` | `#E3D3B0` | hairlines of the deadline band (decorative) | – |
| `--c-error` | `#A1262B` | form errors | 7.0 : 1 |
| `--c-ok` | `#2E6B3F` | form confirmation | 6.0 : 1 |

Focus: `outline: 3px solid` (navy on light backgrounds, brass-light on navy), offset 3px. Never `outline: none` without a replacement.

Psychology: blue = competence (Labrecque & Milne 2012); warm off-white = paper and care instead of a clinical feel; brass = a quiet nod to Viennese Jugendstil, used sparingly.

### Typography
- **Headings:** Source Serif 4 (variable, SIL OFL 1.1), weights 500–650 (weight axis only; the optical-size file is 122 KB and was dropped for performance). Stands for the academic and constitutional-law profile.
- **Body:** Source Sans 3 (variable, SIL OFL 1.1), 400 / 600.
- Both **self-hosted** as WOFF2 (Latin and Latin Extended, so ş ğ İ ı are covered for Turkish later). `font-display: swap`; the Latin files of both fonts are preloaded (preloading only the heading font caused CLS 0.05 when the body font swapped in); fallback fonts are metric-adjusted (`size-adjust`, `ascent-override`) to avoid layout shift.
- Later for Arabic and Farsi: IBM Plex Sans Arabic (OFL).
- Scale (fluid with `clamp`):

| Token | Size |
|---|---|
| `--fs-h1` | 2.25 rem → 3.75 rem |
| `--fs-h2` | 1.875 rem → 2.5 rem |
| `--fs-h3` | 1.3 rem → 1.5 rem |
| `--fs-body` | 1.125 rem (18 px) → 1.1875 rem (19 px) |
| `--fs-small` | 0.95 rem |
| `--fs-eyebrow` | 0.85 rem, letter-spacing 0.08em, uppercase, brass |

- Line height 1.6 for body text, 1.15–1.25 for headings. Line length max. 68ch.
- German: `hyphens: auto` for body text and h2–h4 with `lang="de-AT"`, because long compound words (Staatsbürgerschaftsverfahren) would otherwise break mobile layouts. H1s use `hyphens: manual` with soft hyphens placed by hand in the copy (Staats·bürger·schafts·recht), so the break points are always correct.

### Space, grid, shapes
- Spacing scale (rem): 0.25 / 0.5 / 0.75 / 1 / 1.5 / 2 / 3 / 4 / 6 / 8. Section padding vertically `clamp(4rem, 8vw, 7rem)`.
- Container max. 72 rem; text column max. 68ch; gutter `clamp(1.25rem, 4vw, 2rem)`.
- Breakpoints: 40 rem (tablet), 64 rem (desktop).
- Corner radius 4 px (buttons, cards, fields). Shadows: none, or very subtle (`0 1px 2px rgb(28 42 74 / .06)`). Structure comes from whitespace and thin lines.
- Touch targets ≥ 44 × 44 px (WCAG 2.2 requires 24 px; 44 px chosen deliberately).
- Use logical CSS properties throughout (`margin-inline`, `padding-inline-start`, `inset-inline`) so RTL languages work without separate CSS.

### Motion
No animations apart from short colour transitions on hover/focus (150 ms) and the slide-in of the mobile call bar. `prefers-reduced-motion: reduce` switches off all transitions and smooth scrolling.

### Images
- **Portrait** (`assets/raw/akyuerek-portrait.jpg`, 2560 × 2560, studio, light background) is the main trust image. Never retouch, recolour, filter or cut it out, and never overwrite the original. Crops are generated by `astro:assets` only:
  - Hero: 4:5, face in the upper third, `fetchpriority="high"`, preloaded, no lazy loading. On mobile the face and glasses always stay fully visible (`object-position: 50% 20%`).
  - About page: 1:1.
- The light photo background blends into `--c-paper` / `--c-stone`; no frame, no drop shadow.
- Stock images per `image-list.md` only; free Freepik images are credited in the Impressum. If an image is missing, use a neutral placeholder and log it in `research/missing-images.md`.
- Icons: custom inline SVG line icons (1.5 px stroke, `currentColor`), no icon font.

### Homepage section order (binding)

| # | Section | Background |
|---|---|---|
| 0 | Header: wordmark "Dr. Metin Akyürek · Rechtsanwalt in Wien", 4 menu items (Fremden- und Aufenthaltsrecht, Staatsbürgerschaft, Über mich, Kontakt), DE/EN switcher, phone. Sticky, slim | paper |
| 1 | Hero: H1 = practice-area line (keywords, eyebrow style) + outcome headline ("Klarheit für Ihren Aufenthalt in Österreich", no soft hyphens); portrait with a one-line caption (name, "Rechtsanwalt seit 2013, zuvor am Verfassungsgerichtshof") – right on desktop, small and directly under the H1 on phones; one sentence; primary CTA "Termin vereinbaren" plus phone; reassurance row (confidential · reply · languages) | paper |
| 1b | Deadline band "Frist läuft?": usual appeal deadline in one sentence, direct call, link to the appeal section | brass tint |
| 2 | "Wobei ich Sie unterstütze": 1 featured deadline tile (navy, larger) + 4 situation tiles (stone), linking to anchors on the practice pages | paper |
| 3 | Credentials band – the only full version on the homepage: VfGH, doctorate in Salzburg, publication (link), lawyer since 2013 | navy (light text) |
| 4 | Process in 4 steps plus "Was Sie mitbringen" (what to bring) | paper |
| 5 | Costs explained (how fees work, no invented prices) | stone |
| 6 | About (short): second crop of the portrait, one paragraph on his approach, link (no repeated CV, no repeated languages) | paper |
| 7 | FAQ (native `<details>`) with FAQPage schema | stone |
| 8 | Location and contact: address, opening hours, two-click map, CTA, "Keine Cookies, kein Tracking" note | paper |
| 9 | Footer: legal company name, Impressum, Datenschutz, register link, RAK Wien | navy |

**Team section:** removed from the homepage (decision 10.12.2026). `TeamSection` / `TeamPlaceholderCard` remain as an optional component, switched off by default (`FEATURES.team = false` in `src/config.ts`). When switched on it shows only neutral `[PLATZHALTER]` cards with a monogram, never stock faces.

Mobile: a slim bar at the bottom with "Anrufen" (call) and "Termin" (CSS only, no JS). It slides in after 35vh of scrolling (CSS scroll-driven animation; browsers without support show it immediately), so it never covers tap targets on the first screen, and it comes to rest at the end of `<main>` (`position: sticky`), so it never covers the footer.

### Components
- **Buttons:** primary = navy background, white text, 600, min. height 48 px; secondary = navy outline 2 px; text links underlined (`text-underline-offset: .2em`), never colour alone.
- **Situation tiles:** stone tile on paper (no border, no shadow; brass-light border on hover), icon in brass, title (serif) and one line of text; the whole tile is one link (a single `<a>` containing the heading). The deadline tile is `featured`: navy, brass-light top rule, larger title, plus one practical note. Grid: desktop 3 columns with the featured tile spanning two rows on the left; tablet featured tile full width over 2 × 2; phone one column, featured first.
- **Eyebrow:** small caps-style label with a short brass-light rule in front (on phones, inside the hero H1, the rule sits above the line).
- **Deadline band:** brass-tint strip, clock icon in a white circle, serif title, one sentence, secondary phone button. Calm wording only – no red, no countdown.
- **Credentials band:** 4 items, brass rule above each, short label plus source link.
- **Process steps:** numbered with large brass serif digits (`01`–`04`), `<ol>`.
- **FAQ:** `<details>`/`<summary>`, plus/minus marker in CSS; answer dated ("Stand: …").
- **Contact form:** visible labels (never placeholders as labels), required fields marked with text, error messages linked via `aria-describedby`, consent checkbox with a link to the privacy policy. Front-end only in the demo.
- **Map:** static SVG preview plus the button "Karte laden (OpenStreetMap)". The embed loads only after the click; the button text says which provider gets the data.
- **Demo marker `[ZU BESTÄTIGEN]`:** unverified firm data (phone, e-mail, opening hours, UID, etc.) gets a small dashed badge, shown only while `DEMO_MODE = true` The badge wraps onto several lines if needed, so it never causes horizontal scrolling at 320 px.

### Tone and copy rules
- Formal "Sie", Austrian German (Jänner, MA 35, BFA, BVwG, VwGH, NAG, FPG, StbG). Natural British/international English ("lawyer", "residence permit", "Red-White-Red Card").
- First person singular for Dr. Akyürek ("Ich vertrete Sie …"), because he is the only person on the site.
- Calm and factual. No superlatives, no comparisons, no promised outcomes, no success rates, no testimonials, no countdowns or fear-based copy (§ 47 RL-BA 2015, including Z 3, the ban on exploiting someone's distress).
- Legal information is dated ("Stand: Dezember 2026") and marked as general information, not legal advice.
- No mention of lawpoint or any person other than Dr. Metin Akyürek. The company name appears in the Impressum and footer.

### Performance budget
- Home < 400 KB transferred, LCP < 2 s (mobile, Lighthouse), CLS 0, TBT < 50 ms.
- JS only where strictly needed: map loader, form validation and the mobile menu toggle (each < 2 KB, inline, no bundle). The menu uses a `<button aria-expanded>` instead of `<details>`, because screen readers announce it reliably and Esc can close it; without JS the navigation is simply shown open.
- Lighthouse mobile ≥ 95 in all four categories (SEO measured once with `noindex` removed, because demo mode costs points by design).

### Refinements made during the build (December 2026)
All within the approved direction; recorded here so the design system matches the code.
- Both Latin font files preloaded; serif without the optical-size axis (see Typography).
- Smaller minimum H1 size (2.25 rem) plus manual soft hyphens, so the German H1s fit at 320 px.
- Mobile call bar slides in after scrolling instead of hiding at the contact section (accessibility: no covered tap targets).
- Mobile menu as a button with a tiny inline script instead of `<details>` (see Performance budget).
- The home "Über mich" teaser uses a small square crop of the same portrait; there is no second photo (see `missing-images.md`).
- Result: Lighthouse mobile 100 / 100 / 100 / 100 on all pages of the production variant (`lighthouse-demo.md`).

### Homepage design and psychology pass (11.12.2026)
Same colours, fonts and tokens; two new tint tokens for the deadline band only.

| Change | Principle |
|---|---|
| Outcome headline ("Klarheit für …"), practice area moved into the H1's first line | People scan for their goal, not the category (benefit framing); the keyword line keeps the H1 relevant for search. "Klarheit" promises understanding, not a result (RL-BA § 47) |
| Small portrait right under the H1 on phones | Faces build trust (Cyr et al. 2009) – now within the first screen on mobile, not after all the text |
| Reassurance row under the CTAs: confidential, reply, languages | Reducing perceived risk at the moment of decision; own-language reassurance (CSA Research 2020). No time promise until confirmed |
| "Frist läuft?" band right below the hero | Urgent visitors find the one thing they need first (task-based information scent); calm, factual – § 47 (3) Z 3 RL-BA |
| Credentials in full only in the navy band; short caption in the hero; About block without the CV | Less repetition = lower cognitive load; one strong proof point instead of three weak ones |
| Featured deadline tile, balanced 1 + 4 grid | Visual hierarchy / von Restorff effect: the most time-critical case stands out; balanced layout avoids the "missing tile" gap of 3 + 2 |
| Brass rules before eyebrows, on columns and panel edges; fewer white boxes | Consistent wayfinding cue; rhythm instead of a repeating card pattern |


### Repositioning: a quieter, more established design (11.12.2026)
Decided by the site owner on 11.12.2026: the firm wants clients who choose carefully (well-off individuals and families, executives, companies), not visitors in distress. The premium signal comes from the DESIGN only. The wording never names the audience or mentions wealth (no "private clients", "exclusive", "premium"), and it covers his whole public-law practice, not residence permits alone. Full reasoning with sources: `research/design-rationale/Design rationale.pdf` (source: `design-rationale.html`). This section overrides the homepage order and the tokens above where they differ.

| Change | Principle |
|---|---|
| H1 covers the whole practice ("Öffentliches Recht, Aufenthalt und Staatsbürgerschaft"), no audience named; one button, phone as a text link; reassurance row, fee link and mobile call bar removed | Restraint signals quality (Pracejus, Olsen & O'Guinn 2006; Berger & Ward 2010); one action (Hick 1952) |
| Situation tiles, featured refusal tile, deadline band and "come anyway" checklist removed from the homepage | Self-congruity (Sirgy 1982): the site must look like the clients it wants |
| "Tätigkeitsschwerpunkte" in four columns: Aufenthalt und Niederlassung · Unternehmen und Fachkräfte · Staatsbürgerschaft · Verwaltungs- und Europarecht | Readers find their matter first and see a public-law practice, not a permit service; companies decide mostly internally (Gartner 2019) |
| Dark "courts" band: Verwaltungsgericht, BVwG, VwGH, VfGH, framed by the VfGH clerkship | Legal advice is a credence good; checkable signals carry the weight (Darby & Karni 1973; Fogg 2002) |
| "How a mandate runs" with written assessment + "Discretion" panel | Predictability and visible confidentiality (design reasoning) |
| "Fees and terms of engagement": fixed fee, hourly rate, ongoing support; written agreement | Terms, not prices (design reasoning; Fogg 2002) |
| New content: § 44 NAG, § 10 Abs 6 StbG (no citizenship by investment), EU Blue Card, ICT, retention for Austrians abroad | Answer the questions clients actually ask; honest "no" on investment citizenship |

Homepage order now: Hero · Facts · Areas of practice (paper) · Courts (deep navy) · About + career (paper) · Mandate + Discretion (stone) · Fees (paper) · FAQ (stone) · Office (paper) · Footer.

Token changes: `--c-paper` #FCFBF9 (was #FAF8F4), `--c-stone` #F1EFEA, `--c-line` #DEDAD2, `--c-ink` #171E2C, new `--c-deep` #111A2E for dark bands; radius 2 px; buttons 1 px border, min. 50 px; headings use the Source Serif 4 file with the optical-size axis (display cut, 122 KB) at weight 400–420; body 17–18 px, line height 1.65; eyebrows in sentence case with a 2 rem brass hairline instead of spaced capitals; section padding up to 9 rem. Measured after the change (presentation build, EN home): desktop 100/100/100, LCP 0.4 s; slow phone LCP 1.6 s, performance 98–99 in settled runs.

### Firm voice (12.12.2026)
Decided by the site owner: the site speaks for Akyürek Rechtsanwalts GmbH, not for Dr. Akyürek in the first person. Copy uses "wir" / "we"; Dr. Akyürek appears in the third person as founder and managing director (hero caption, "Geführt von Dr. Metin Akyürek", About page). Nav "Über mich" → "Kanzlei" / "The firm"; home and About meta titles carry the firm name; the home timeline ends with the GmbH (2026). Kept in the visitor's voice: FAQ questions and the consent line. The About page URL (/dr-metin-akyuerek/) is unchanged so existing links keep working.

### Redesign (12.12.2026)
The site owner still found the design cheap after the repositioning. Diagnosis: a template look (the same gold label + serif heading + ruled columns in every section), navy/gold/beige as the default law-firm palette, amateur Wikimedia photos with credit lines, a homepage that said everything at once, and anonymous type.

| Change | Why |
|---|---|
| Headings in Bodoni Moda (opsz variable, 46 KB instead of 122 KB), body stays Source Sans 3 | A high-contrast display serif at large sizes reads as established and editorial; recognisable, not a default |
| Palette: near-black ink `#17191d` on warm white `#fbfaf8`, dark bands `#151514`, one bronze accent `#7d6235`; token names `--c-navy` / `--c-deep` kept, values changed | Navy + gold is the stock law-firm look; ink + white + one accent is quieter and more expensive |
| Labels: small tracked capitals in muted ink, no gold hairline | Removes the repeated template pattern |
| Homepage cut to five parts: Hero · The firm (one statement + four facts) · Areas of practice as a numbered index · Courts (dark) · Office | A premium homepage says few things well; detail one click deeper |
| Mandate steps, Discretion and fees moved to the Kanzlei page; FAQ moved to the contact page | Content kept, homepage freed |
| Portrait in black and white, framed 4:5 on desktop (also on the Kanzlei page and the practice-page card) | Editorial; removes the studio's blue-grey cast; no backdrop colour across the hero |
| Wikimedia photos of the Otto Wagner building and the Rathaus removed (home and practice pages); only the entrance photo remains in the map preview | Stock snapshots with credit lines were the clearest cheap signal. Open item: commission own photography of the office |

Measured (presentation build, EN home): desktop 100/100/100, LCP 0.4 s, 172 KB; slow phone LCP 1.4 s, performance 92. SEO is 69 only because preview builds are noindex.

Correction the same day: the site owner rejected the black-and-white look. Restored: colour portrait everywhere, deep navy (`--c-navy` #1C2A4A, `--c-deep` #111A2E) for headings, buttons and dark bands, brass (#7A5820 / #C9A45C) for the small capital labels. Bodoni Moda and the five-part homepage stay.
