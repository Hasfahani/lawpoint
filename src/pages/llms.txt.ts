import type { APIRoute } from 'astro';
import { withBase } from '../config';
import { addressLine, firm, lawyer } from '../data/firm';
import { practiceAreas } from '../data/practice-areas';
import { t } from '../i18n';
import { absoluteUrl, contactForTopic, pathFor } from '../i18n/routes';

const clean = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ').replace(/\u00ad/g, '');

/**
 * /llms.txt (standard structured overview for AI assistants and answer engines).
 * Generated directly from firm.ts, de.ts and en.ts so every fact stays synchronized.
 */
export const GET: APIRoute = () => {
  const de = t('de');
  const en = t('en');

  const lines: string[] = [
    `# ${firm.legalName.value} (${lawyer.name})`,
    '',
    `> ${clean(de.pages.home.description)}`,
    `> ${clean(en.pages.home.description)}`,
    '',
    '## Firm & Lawyer Facts',
    `- Legal entity: ${firm.legalName.value} (${firm.registerNumber.value}, ${firm.registerCourt.value})`,
    `- Lawyer: ${lawyer.name}, independent Austrian lawyer (Rechtsanwalt) since 2013; bar exam passed with distinction (2012); member of ${firm.chamber.value.name}`,
    `- Public-law background: Clerk (Schriftführer) at the Constitutional Court of Austria (Verfassungsgerichtshof, 2006 to 2008); Dr. iur. (2003) and former university assistant in public law at the University of Salzburg`,
    `- Peer-reviewed scholarship: "${lawyer.publication.title}", ${lawyer.publication.journal} ${lawyer.publication.volume} (${lawyer.publication.year}), https://doi.org/10.1007/s00708-007-0202-5`,
    `- Office address: ${addressLine('de')}, Österreich (near Naschmarkt / ${firm.transit.value})`,
    `- Consultation languages: German, English, Turkish`,
    `- Full machine-readable reference: ${absoluteUrl(withBase('/llms-full.txt'))}`,
    '',
    '## Primary Pages (Deutsch)',
    `- [${clean(de.pages.home.title)}](${absoluteUrl(pathFor('de', 'home'))}): ${clean(de.pages.home.description)}`,
    ...practiceAreas.map((p) => {
      const pc = de.practice[p.key];
      return `- [${clean(pc.h1)}](${absoluteUrl(pathFor('de', `practice/${p.key}`))}): ${clean(pc.meta.description)}`;
    }),
    `- [${clean(de.about.h1)}](${absoluteUrl(pathFor('de', 'about'))}): ${clean(de.pages.about.description)}`,
    `- [${clean(de.contact.h1)}](${absoluteUrl(pathFor('de', 'contact'))}): ${clean(de.pages.contact.description)}`,
    '',
    '## Primary Pages (English)',
    `- [${clean(en.pages.home.title)}](${absoluteUrl(pathFor('en', 'home'))}): ${clean(en.pages.home.description)}`,
    ...practiceAreas.map((p) => {
      const pc = en.practice[p.key];
      return `- [${clean(pc.h1)}](${absoluteUrl(pathFor('en', `practice/${p.key}`))}): ${clean(pc.meta.description)}`;
    }),
    `- [${clean(en.about.h1)}](${absoluteUrl(pathFor('en', 'about'))}): ${clean(en.pages.about.description)}`,
    `- [${clean(en.contact.h1)}](${absoluteUrl(pathFor('en', 'contact'))}): ${clean(en.pages.contact.description)}`,
    '',
    '## Direct Consultation Links by Legal Service (Pre-Filled Form)',
    ...practiceAreas.flatMap((p) =>
      en.practice[p.key].sections.map((s, idx) => {
        const deSec = de.practice[p.key].sections[idx];
        return `- ${clean(s.title)} / ${clean(deSec?.title ?? s.title)}: [EN Form](${absoluteUrl(contactForTopic('en', s.topicKey))}) | [DE Formular](${absoluteUrl(contactForTopic('de', s.topicKey))})`;
      }),
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
