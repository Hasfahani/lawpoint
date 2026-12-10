# Proofreading and legal review: demo site Dr. Metin Akyürek

Status: 10.12.2026. All copy lives in `src/i18n/de.ts` (Austrian German, formal "Sie") and `src/i18n/en.ts` (British spelling). The firm data used in the Impressum, footer and schema lives in `src/data/firm.ts`.

## 1. What was checked

| Check | Result |
|---|---|
| Spelling and grammar, DE and EN (all 14 pages, 404, form messages, alt texts) | Clean after the fixes in § 2 |
| Austrian usage | Jänner (where needed), Kuvert, Betriebsansiedelung, MA 35, BFA, VwGH/VfGH, „Anführungszeichen“, `100 %` with a space |
| Formal address | "Sie" throughout; Dr. Akyürek speaks in the first person singular ("ich"), because he is the only person on the site. The Impressum and privacy policy speak as the company ("wir"), because the GmbH is the controller and media owner |
| Typography | Non-breaking spaces after §, Abs, Art, Z, lit, Nr. and in phone numbers (automatic, `src/i18n/index.ts`); en dash with spaces as the dash; soft hyphens in the two long German H1s |
| Professional rules (§ 47 RL-BA 2015, as summarised in `notes.md` § 6.1) | No superlatives, no comparisons with other lawyers, no promised outcomes, no success rates, no testimonials, no "fear" copy. Deadline hints are factual ("Läuft eine Frist? Dann rufen Sie bitte an.") |
| Names | Only Dr. Metin Akyürek is named. The company name Akyürek Rechtsanwalts GmbH appears in the footer, Impressum, privacy policy and schema. No other persons, no lawpoint |
| Facts | Every biographical fact comes from the sources in `notes.md` § 2.1. Unverified data carries a `[ZU BESTÄTIGEN]` badge (see `placeholders.md`) |
| Meta titles and descriptions | All ≤ 60 / ≤ 160 characters, unique per page and language |
| Legal information | Dated "Stand: Dezember 2026" and marked as general information, not legal advice |

## 2. Corrections made during proofreading

| Where | Before | After | Why |
|---|---|---|---|
| Privacy policy § 2 (DE) | „Als Rechtsanwälte unterliegen wir …“ | „Zusätzlich gilt für uns die anwaltliche Verschwiegenheitspflicht nach § 9 RAO.“ | The plural implied several lawyers; he is the only one |
| Privacy policy § 2 (EN) | "As lawyers, we are also bound …" | "We are also bound by lawyers’ professional secrecy …" | Same reason |
| Home, situation tile 4 (DE) | „Einbürgerung – die MA 35 entscheidet nicht“ | „Einbürgerung – wenn die MA 35 nicht entscheidet“ | Describes the visitor's situation instead of making a flat statement about the authority |
| Home, situation tile 4 (EN) | "Naturalisation – MA 35 has not decided" | "Naturalisation – when MA 35 does not decide" | Same reason |
| Contact page (DE/EN) | "… rufen Sie bitte an.+43 …" | Space before the phone link | Missing space between sentence and link |
| Meta descriptions (DE About, EN Home) | 161 characters | ≤ 160 characters | Avoid truncation in search results |

## 3. Legal statements Dr. Akyürek should check before launch

These statements are written carefully and reflect the law as I researched it in December 2026, but a lawyer should sign them off. Page anchors are given so each statement can be found quickly.

### Fremden- und Aufenthaltsrecht (`/fremden-und-aufenthaltsrecht/`)
1. **Appeal deadline four weeks, § 7 Abs 4 VwGVG; shorter in some BFA procedures** (home FAQ 1, `#beschwerde`). The shorter BFA deadlines (§ 16 BFA-VG) are mentioned only in general terms.
2. **Service by deposit:** the deadline "usually starts on the first day of the pick-up period" (`#beschwerde`), based on § 17 Abs 3 ZustG.
3. **Decision within six months, § 73 AVG; Säumnisbeschwerde § 8 VwGVG; dismissed if the delay is not predominantly the authority's fault** (home FAQ 2).
4. **Renewal no earlier than three months before expiry, § 24 Abs 1 NAG; a late application is generally treated as a first application** (home FAQ 3, practice FAQ 4).
5. **First applications generally from abroad before entry** (`#aufenthaltstitel`), § 21 NAG.
6. **Income requirement, § 11 Abs 5 NAG with the reference rates of § 293 ASVG** (practice FAQ 2).
7. **Daueraufenthalt EU: five years of uninterrupted settlement, German B1 (Modul 2 of the Integrationsvereinbarung), card renewed every five years** (practice FAQ 3).
8. **Red-White-Red Card:** list of categories (incl. Stammmitarbeiter), "points system for most categories", "tied to a specific employer; a change usually needs a new admission before starting" (`#rot-weiss-rot-karte`, practice FAQ 1).
9. **Art 8 EMRK balancing in return decisions** (`#beschwerde`).
10. **Quota for some permits** (`#familie`).

### Staatsbürgerschaft (`/staatsbuergerschaft/`)
11. **Ten years of lawful and uninterrupted residence, five of them settled (§ 10 StbG); six years in certain cases, e.g. sustained integration or spouses of Austrian citizens (§ 11a StbG)** (`#voraussetzungen`).
12. **Requirements list:** secure subsistence, B1 and the citizenship test, no relevant convictions or serious administrative offences, renunciation of the previous nationality as a rule (`#voraussetzungen`, § 20 StbG for the assurance).
13. **§ 58c StbG for descendants of victims of Nazi persecution** (`#voraussetzungen`, FAQ 3).
14. **Säumnisbeschwerde: filed with MA 35; the authority has three months to issue the decision, then the court decides** (`#saeumnis`), § 16 VwGVG.
15. **Loss of citizenship on voluntary acquisition of another nationality unless retention was approved beforehand (§§ 27, 28 StbG); declaratory proceedings** (`#feststellung`).
16. **Fees: federal fees and provincial administrative charges depending on the legal basis of the grant** (FAQ 2). No amounts are given on purpose.

### Costs (home)
17. **Fee models**: fixed fee, hourly fee, statutory tariff under the RATG and the **Allgemeine Honorar-Kriterien (AHK)**. Please confirm the models you actually offer and whether the first meeting is charged (marked `[ZU BESTÄTIGEN]`).

### Impressum and privacy policy
18. **Impressum**: legal form, register number FN 629896v and register court come from the company register. Please confirm the UID number, professional liability insurer, and whether "Geschäftsführer" and "Gesellschafter (100 %)" are correct as shown.
19. **Professional regulations list**: RAO, DSt, RATG, RL-BA 2015, EIRAG (§ 5 Abs 1 Z 6 ECG).
20. **Hosting**: Cloudflare Pages, Cloudflare Inc. certified under the EU-US Data Privacy Framework. Please confirm the hosting choice and check the current DPF listing before launch.
21. **Map**: OpenStreetMap Foundation (UK), relying on the Commission's adequacy decision for the United Kingdom. The original 2021 decision had an expiry clause, so please check that an adequacy decision for the UK is in force at launch; otherwise section 7 needs a different transfer basis.
22. **Retention**: § 12 RAO (files) and § 132 BAO (tax). Please adjust if the office uses longer retention periods.
23. **Contact form**: legal basis Art 6 Abs 1 lit b DSGVO and Art 9 Abs 2 lit f DSGVO. Enquiries are delivered by Cloudflare (function) and Resend, Inc., USA (e-mail delivery) as processors. Please confirm the data processing agreement with Resend and the basis for the transfer to the USA (e.g. Data Privacy Framework certification or standard contractual clauses) and add it to § 5.

## 4. Copy decisions worth knowing about

- **"Fremden- und Staatsbürgerschaftsrecht in Wien"** as the home H1, instead of a slogan, matches the main search terms in `keywords.md` and describes his work plainly.
- **"Erfahrung, die Sie nachprüfen können"**: every item in the credentials band links to or is backed by a public source; no years-of-experience counts and no case numbers.
- **"Lehrtätigkeit an der Universität Salzburg"** appears as a hero credential. The source says "seit 2009"; whether he still teaches is marked `[ZU BESTÄTIGEN]` on the About page. If the teaching has ended, the hero line should change to "Früher Lehrtätigkeit …" / "Formerly taught …" (in `de.ts` / `en.ts`, `home.hero.credentials`).
- **English legal terms**: German terms are kept in brackets where clients will meet them in letters from the authority (Säumnisbeschwerde, Schriftführer, Rechtsanwalt), so the English pages help readers match the German documents they receive.
