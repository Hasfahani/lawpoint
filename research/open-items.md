# Open items – to be confirmed by Dr. Akyürek

Generated 2026-12-11 by `npm run open-items` from `src/data/firm.ts` and `src/i18n/de.ts`. Do not edit by hand.

The **presentation build** (`PRESENTATION_MODE=true`) hides the demo banner and every “[ZU BESTÄTIGEN]” badge.
The values below are therefore shown **without a marker** in the pitch version, although none of them is confirmed yet.
Where a value is missing, the presentation build shows a neutral text instead (column “Presentation shows”), never an invented fact.

Once Dr. Akyürek has confirmed a value: set `confirmed: true` in `src/data/firm.ts` (or remove the `tbc` note in the
language files) and run `npm run open-items` again.

## 1. Firm and contact data (18 items)

| # | Item | Value in the draft | Public source | Shown on | Presentation shows |
|---|---|---|---|---|---|
| 1 | Firm name | Akyürek Rechtsanwalts GmbH | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum, footer, privacy policy, schema | the draft value, unmarked |
| 2 | Legal form | Gesellschaft mit beschränkter Haftung | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum | the draft value, unmarked |
| 3 | Company register number (FN) | FN 629896v | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum, footer, schema | the draft value, unmarked |
| 4 | Register court | Handelsgericht Wien | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum | the draft value, unmarked |
| 5 | Registered seat | Wien | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum | the draft value, unmarked |
| 6 | Business purpose | Ausübung der Rechtsanwaltschaft, einschließlich der erforderlichen Hilfstätigkeiten und der Verwaltung des Gesellschaftsvermögens (§ 21c Z 6 RAO) | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026) | Impressum | the draft value, unmarked |
| 7 | Address | Köstlergasse 1/23, 1060 Wien | https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026); identisch: https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich) | contact, footer, Impressum, map, schema | the draft value, unmarked |
| 8 | Map coordinates | 48.19764, 16.35983 | https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich) (Kartenlink) | map (after click), schema | the draft value, unmarked |
| 9 | Phone | +43 1 585 01 08 | https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich) | header, hero, deadline band, mobile call bar, contact, footer, Impressum, schema | the draft value, unmarked |
| 10 | Fax | +43 1 585 01 08-20 | https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich) | Impressum | the draft value, unmarked |
| 11 | E-mail | m.akyuerek@akyuerek.at | https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich) | contact, footer, Impressum, schema | the draft value, unmarked |
| 12 | VAT ID (UID) | **missing** | nicht öffentlich verfügbar | Impressum | “wird ergänzt” |
| 13 | Opening hours | **missing** | nicht öffentlich verfügbar | contact block, schema | “Termine nach Vereinbarung” |
| 14 | Nearest public transport | U4 Kettenbrückengasse | Lage laut Koordinaten | contact block | the draft value, unmarked |
| 15 | Bar association membership | Rechtsanwaltskammer Wien | abgeleitet aus Sitz Wien (§ 21c RAO); Eintrag in der Anwaltsliste [ZU BESTÄTIGEN] | About, Impressum | the draft value, unmarked |
| 16 | Typical reply time to an enquiry | **missing** | nicht öffentlich verfügbar | contact page | No specific reply time stated. |
| 17 | Professional liability insurance (§ 21a RAO) | **missing** | nicht öffentlich verfügbar | Impressum | “wird ergänzt” |
| 18 | Portrait photo – photographer / rights | **missing** | Bildrechte nicht geklärt | Impressum (image credits) | “wird ergänzt” |

## 2. About Dr. Akyürek

1. **Role in the firm:** “Geschäftsführer und Gesellschafter” – source: https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026).
2. **Other consultation languages:** Italian and Spanish are listed on the professional profile. Confirm availability for legal advice before offering either in the enquiry form.
3. **CV – ab 2009:** “Lehrtätigkeit an der Universität Salzburg und der Donau-Universität Krems” – open point: aktueller Stand der Lehrtätigkeit.

## 3. Statements in the texts

1. **Costs:** Honorarmodelle (homepage “Kosten”, FAQ “Was kostet eine Beratung?”).
2. **Ways of working (homepage “Wie ein Mandat verläuft”, “Diskretion”):** meetings by video call, ongoing support for companies (Laufende Betreuung), coordination with tax advisers and relocation providers, secure document exchange on request.
3. **New legal statements (repositioning 11.12.2026):** § 44 NAG (own income twice the § 293 ASVG rate, quota, no employment); § 10 Abs 6 StbG (special interest of the Republic, no citizenship by investment); ICT permit and EU Blue Card; family of Red-White-Red Card and Blue Card holders receive the Red-White-Red Card plus.
4. **Privacy policy – 5. Kontaktaufnahme per Telefon, E-Mail oder Formular:** Auftragsverarbeitungsvertrag und Drittlandtransfer-Grundlage für Resend (USA).
5. **Legal statements:** 23 statements (deadlines, § references, fee rules) to be checked by Dr. Akyürek – see `research/proofreading.md`.

## 4. Outside the data files

1. **Domain:** akyuerek.at is registered but does not serve a website. Confirm the final domain (`SITE_URL`).
2. **Portrait:** confirm the right to use the photo on the website and the photographer credit.
3. **Further photos:** office interiors and a working portrait – see `research/missing-images.md`.
3b. **About page:** an earlier draft named a co-founded venture (“ma law”) and a second person. That sentence was removed because the site names no other persons and the claim is not in the verified sources; restore it only with Dr. Akyürek’s approval.
4. **Contact form:** mail service account (Resend), data processing agreement, recipient address – see README, “Contact form”.
5. **Go-live:** steps for switching off demo mode – see `research/placeholders.md`, section 5.
