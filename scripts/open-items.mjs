/**
 * Generates research/open-items.md: everything that is still to be confirmed by Dr. Akyürek.
 * Reads the data straight from the source files, so the list stays in sync with the site.
 *
 *   npm run open-items
 *
 * Node ≥ 22.18 / 24 (imports the .ts sources via built-in type stripping).
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { firm, lawyer } from '../src/data/firm.ts';
import { de } from '../src/i18n/de.ts';

const out = fileURLToPath(new URL('../research/open-items.md', import.meta.url));

/** Field labels and where each value appears on the site. */
const FIRM_FIELDS = {
  legalName: ['Firm name', 'Impressum, footer, privacy policy, schema'],
  legalForm: ['Legal form', 'Impressum'],
  registerNumber: ['Company register number (FN)', 'Impressum, footer, schema'],
  registerCourt: ['Register court', 'Impressum'],
  seat: ['Registered seat', 'Impressum'],
  purpose: ['Business purpose', 'Impressum'],
  address: ['Address', 'contact, footer, Impressum, map, schema'],
  geo: ['Map coordinates', 'map (after click), schema'],
  phone: ['Phone', 'header, hero, deadline band, mobile call bar, contact, footer, Impressum, schema'],
  fax: ['Fax', 'Impressum'],
  email: ['E-mail', 'contact, footer, Impressum, schema'],
  vatId: ['VAT ID (UID)', 'Impressum'],
  openingHours: ['Opening hours', 'contact block, schema'],
  transit: ['Nearest public transport', 'contact block'],
  chamber: ['Bar association membership', 'About, Impressum'],
  responseTime: ['Typical reply time to an enquiry', 'contact page'],
  insurance: ['Professional liability insurance (§ 21a RAO)', 'Impressum'],
  portraitCredit: ['Portrait photo – photographer / rights', 'Impressum (image credits)'],
};

/** What the presentation build shows where a value is missing (never an invented fact). */
const PRESENTATION_FALLBACK = {
  vatId: `“${de.ui.toBeAdded}”`,
  insurance: `“${de.ui.toBeAdded}”`,
  portraitCredit: `“${de.ui.toBeAdded}”`,
  openingHours: `“${de.ui.byAppointment}”`,
  responseTime: `No specific reply time stated.`,
};

function show(value) {
  if (value === null || value === undefined) return '**missing**';
  if (Array.isArray(value)) return value.length ? value.map(show).join('; ') : '**missing**';
  if (typeof value === 'object') {
    if ('display' in value) return value.display.replace(/ /g, ' ');
    if ('street' in value) return `${value.street}, ${value.postalCode} ${value.locality}`;
    if ('lat' in value) return `${value.lat}, ${value.lng}`;
    if ('name' in value) return value.name;
    return JSON.stringify(value);
  }
  return String(value);
}

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');

const lines = [];
const today = new Date().toISOString().slice(0, 10);
lines.push(
  '# Open items – to be confirmed by Dr. Akyürek',
  '',
  `Generated ${today} by \`npm run open-items\` from \`src/data/firm.ts\` and \`src/i18n/de.ts\`. Do not edit by hand.`,
  '',
  'The **presentation build** (`PRESENTATION_MODE=true`) hides the demo banner and every “[ZU BESTÄTIGEN]” badge.',
  'The values below are therefore shown **without a marker** in the pitch version, although none of them is confirmed yet.',
  'Where a value is missing, the presentation build shows a neutral text instead (column “Presentation shows”), never an invented fact.',
  '',
  'Once Dr. Akyürek has confirmed a value: set `confirmed: true` in `src/data/firm.ts` (or remove the `tbc` note in the',
  'language files) and run `npm run open-items` again.',
  '',
);

// 1. Firm data
const firmRows = Object.entries(firm).filter(([, f]) => f && typeof f === 'object' && 'confirmed' in f && !f.confirmed);
lines.push(`## 1. Firm and contact data (${firmRows.length} items)`, '');
lines.push('| # | Item | Value in the draft | Public source | Shown on | Presentation shows |', '|---|---|---|---|---|---|');
firmRows.forEach(([key, f], i) => {
  const [label, where] = FIRM_FIELDS[key] ?? [key, '–'];
  lines.push(
    `| ${i + 1} | ${cell(label)} | ${cell(show(f.value))} | ${cell(f.source)} | ${cell(where)} | ${cell(PRESENTATION_FALLBACK[key] ?? 'the draft value, unmarked')} |`,
  );
});
lines.push('');

// 2. Person
lines.push('## 2. About Dr. Akyürek', '');
let n = 0;
if (!lawyer.role.confirmed) lines.push(`${++n}. **Role in the firm:** “${lawyer.role.value}” – source: ${lawyer.role.source}.`);
lines.push(`${++n}. **Other consultation languages:** Italian and Spanish are listed on the professional profile. Confirm availability for legal advice before offering either in the enquiry form.`);
for (const row of de.about.cv) {
  if (row.tbc) lines.push(`${++n}. **CV – ${row.when}:** “${row.what}” – open point: ${row.tbc}.`);
}
lines.push('');

// 3. Statements in the texts
lines.push('## 3. Statements in the texts', '');
n = 0;
lines.push(`${++n}. **Costs:** ${de.home.costs.tbcNote} (homepage “Kosten”, FAQ “Was kostet eine Beratung?”).`);
lines.push(
  `${++n}. **Ways of working (homepage “Wie ein Mandat verläuft”, “Diskretion”):** meetings by video call, ongoing support for companies (Laufende Betreuung), coordination with tax advisers and relocation providers, secure document exchange on request.`,
  `${++n}. **New legal statements (repositioning 11.12.2026):** § 44 NAG (own income twice the § 293 ASVG rate, quota, no employment); § 10 Abs 6 StbG (special interest of the Republic, no citizenship by investment); ICT permit and EU Blue Card; family of Red-White-Red Card and Blue Card holders receive the Red-White-Red Card plus.`,
);
for (const s of de.privacy.sections) {
  if (s.tbc) lines.push(`${++n}. **Privacy policy – ${s.title}:** ${s.tbc}.`);
}
lines.push(
  `${++n}. **Legal statements:** 23 statements (deadlines, § references, fee rules) to be checked by Dr. Akyürek – see \`research/proofreading.md\`.`,
  '',
);

// 4. Not in the data files
lines.push(
  '## 4. Outside the data files',
  '',
  '1. **Domain:** akyuerek.at is registered but does not serve a website. Confirm the final domain (`SITE_URL`).',
  '2. **Portrait:** confirm the right to use the photo on the website and the photographer credit.',
  '3. **Further photos:** office interiors and a working portrait – see `research/missing-images.md`.',
  '3b. **About page:** an earlier draft named a co-founded venture (“ma law”) and a second person. That sentence was removed because the site names no other persons and the claim is not in the verified sources; restore it only with Dr. Akyürek’s approval.',
  '4. **Contact form:** mail service account (Resend), data processing agreement, recipient address – see README, “Contact form”.',
  '5. **Go-live:** steps for switching off demo mode – see `research/placeholders.md`, section 5.',
  '',
);

writeFileSync(out, lines.join('\n'));
console.log(`research/open-items.md: ${firmRows.length} firm items written.`);
