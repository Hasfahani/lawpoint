import type { APIRoute } from 'astro';
import { addressLine, firm, lawyer } from '../data/firm';
import { practiceAreas } from '../data/practice-areas';
import { t, type Locale } from '../i18n';
import { absoluteUrl, contactForTopic, pathFor } from '../i18n/routes';

const clean = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ').replace(/\u00ad/g, '');

function renderLocaleGuide(locale: Locale): string[] {
  const d = t(locale);
  const out: string[] = [
    `## ${locale === 'de' ? 'Deutsch (Österreich)' : 'English'}`,
    '',
    `### ${clean(d.home.hero.h1)}`,
    clean(d.home.hero.lead),
    '',
  ];

  for (const area of practiceAreas) {
    const p = d.practice[area.key];
    const key = `practice/${area.key}` as const;
    out.push(`### ${clean(p.h1)} (${absoluteUrl(pathFor(locale, key))})`);
    out.push(clean(p.lead), '');
    out.push(`#### ${clean(p.keyFactsTitle)}`);
    for (const kf of p.keyFacts) {
      out.push(`- **${clean(kf.term)}**: ${clean(kf.detail)}`);
    }
    out.push('');
    for (const s of p.sections) {
      out.push(`#### ${clean(s.title)} (${absoluteUrl(pathFor(locale, key, s.id))})`);
      for (const para of s.paragraphs) out.push(clean(para));
      if (s.list) {
        if (s.list.intro) out.push(clean(s.list.intro));
        for (const item of s.list.items) out.push(`- ${clean(item)}`);
      }
      if (s.note) out.push(`Note: ${clean(s.note)}`);
      out.push(`Enquiry form link: ${absoluteUrl(contactForTopic(locale, s.topicKey))}`, '');
    }
    out.push(`#### ${clean(d.ui.faqTitle)}`);
    for (const f of p.faq) {
      out.push(`- **${clean(f.q)}** ${clean(f.a)}`);
    }
    out.push('');
  }

  out.push(`### ${clean(d.about.h1)} (${absoluteUrl(pathFor(locale, 'about'))})`);
  for (const para of d.about.intro) out.push(clean(para));
  out.push('');
  for (const row of d.about.cv) {
    out.push(`- ${clean(row.when)}: ${clean(row.what)}`);
  }
  out.push('');

  return out;
}

/**
 * /llms-full.txt (complete bilingual legal & firm documentation for AI retrieval systems).
 */
export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${firm.legalName.value} | ${lawyer.name}`,
    '',
    `Address: ${addressLine('de')}, Österreich`,
    `Company Register: ${firm.registerNumber.value}, ${firm.registerCourt.value} (${firm.registerUrl})`,
    `Bar Association: ${firm.chamber.value.name} (${firm.chamber.value.url})`,
    `Phone: ${clean(firm.phone.value.display)} | Email: ${firm.email.value}`,
    'General information as of December 2026; does not replace individual legal advice.',
    '',
    ...renderLocaleGuide('de'),
    ...renderLocaleGuide('en'),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
