import { SITE_URL, withBase } from '../config';
import { firm, lawyer } from '../data/firm';
import { practiceAreas, type PracticeKey } from '../data/practice-areas';
import { t, locales, localeCodes, type Locale } from '../i18n';
import { absoluteUrl, contactForTopic, pathFor, practiceKeyOf, type PageKey } from '../i18n/routes';
import type { FaqItem } from '../i18n/types';

/**
 * Rich JSON-LD knowledge graph for Google Search, Local Pack, and AI Answer Engines:
 * - ["LegalService", "Attorney"] (the firm, register ID, geo, bar membership, OfferCatalog)
 * - Person (Dr. Metin Akyürek, credentials, Constitutional Court & academic publications)
 * - WebSite, WebPage / ProfilePage / ContactPage (with SpeakableSpecification)
 * - BreadcrumbList and FAQPage
 */

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ').replace(/\u00ad/g, '');

function buildOfferCatalog(locale: Locale, firmId: string, filterPractice?: PracticeKey) {
  const d = t(locale);
  const areas = filterPractice ? practiceAreas.filter((p) => p.key === filterPractice) : practiceAreas;

  return {
    '@type': 'OfferCatalog',
    name: locale === 'de' ? 'Rechtsberatung und Vertretung' : 'Legal Advice and Representation',
    itemListElement: areas.map((area) => {
      const p = d.practice[area.key];
      const practiceKey = `practice/${area.key}` as const;
      return {
        '@type': 'OfferCatalog',
        name: stripHtml(p.h1),
        url: absoluteUrl(pathFor(locale, practiceKey)),
        // Detail belongs on the corresponding practice page.
        itemListElement: filterPractice ? p.sections.map((sec) => ({
          '@type': 'Offer',
          url: absoluteUrl(pathFor(locale, practiceKey, sec.id)),
          itemOffered: {
            '@type': 'Service',
            name: stripHtml(sec.title),
            description: stripHtml(sec.paragraphs[0] ?? p.lead),
            url: absoluteUrl(pathFor(locale, practiceKey, sec.id)),
            provider: { '@id': firmId },
            areaServed: [
              { '@type': 'City', name: 'Wien' },
              { '@type': 'Country', name: 'Österreich' },
            ],
            potentialAction: {
              '@type': 'CommunicateAction',
              name: stripHtml(sec.enquireLabel),
              target: absoluteUrl(contactForTopic(locale, sec.topicKey)),
            },
          },
        })) : undefined,
      };
    }),
  };
}

export function buildSchema(opts: {
  locale: Locale;
  pageKey: PageKey;
  title: string;
  description: string;
  breadcrumbs: Array<{ name: string; path: string }>;
  faq?: FaqItem[];
  imageUrl?: string;
}) {
  const { locale, pageKey, title, description, breadcrumbs, faq, imageUrl } = opts;
  const d = t(locale);
  const firmId = `${SITE_URL}/#kanzlei`;
  const personId = `${SITE_URL}/#dr-metin-akyuerek`;
  const pageUrl = absoluteUrl(pathFor(locale, pageKey));
  const a = firm.address.value;
  const activePractice = practiceKeyOf(pageKey);

  const legalService: Record<string, unknown> = {
    '@type': ['LegalService', 'Attorney'],
    '@id': firmId,
    name: firm.legalName.value,
    legalName: firm.legalName.value,
    alternateName: `${lawyer.name} · ${firm.legalName.value}`,
    url: absoluteUrl(pathFor(locale, 'home')),
    description: stripHtml(d.pages.home.description),
    telephone: firm.phone.value.e164,
    faxNumber: firm.fax.value.e164,
    email: firm.email.value,
    identifier: { '@type': 'PropertyValue', propertyID: 'Firmenbuchnummer', value: firm.registerNumber.value },
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postalCode,
      addressLocality: a.locality,
      addressRegion: 'Wien',
      addressCountry: a.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: firm.geo.value.lat, longitude: firm.geo.value.lng },
    hasMap: `https://www.openstreetmap.org/?mlat=${firm.geo.value.lat}&mlon=${firm.geo.value.lng}#map=18/${firm.geo.value.lat}/${firm.geo.value.lng}`,
    areaServed: [
      { '@type': 'AdministrativeArea', name: '1060 Wien (Mariahilf)' },
      { '@type': 'City', name: 'Wien' },
      { '@type': 'Country', name: 'Österreich' },
    ],
    availableLanguage: [
      { '@type': 'Language', name: 'German', alternateName: 'de' },
      { '@type': 'Language', name: 'English', alternateName: 'en' },
      { '@type': 'Language', name: 'Turkish', alternateName: 'tr' },
    ],
    memberOf: {
      '@type': 'Organization',
      name: firm.chamber.value.name,
      url: firm.chamber.value.url,
    },
    knowsAbout: d.about.focus.map(stripHtml),
    hasOfferCatalog: buildOfferCatalog(locale, firmId, activePractice ?? undefined),
    founder: { '@id': personId },
    employee: { '@id': personId },
    potentialAction: {
      '@type': 'CommunicateAction',
      name: stripHtml(d.ui.appointment),
      target: absoluteUrl(pathFor(locale, 'contact', 'anfrage')),
    },
    ...(imageUrl ? { image: imageUrl } : {}),
  };

  if (firm.openingHours.value.length > 0) {
    legalService.openingHoursSpecification = firm.openingHours.value.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((day) => `https://schema.org/${day}`),
      opens: h.opens,
      closes: h.closes,
    }));
  }

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: lawyer.name,
    honorificPrefix: lawyer.honorificPrefix,
    givenName: lawyer.givenName,
    familyName: lawyer.familyName,
    alternateName: lawyer.alternateName,
    sameAs: [lawyer.profileUrl],
    jobTitle: locale === 'de' ? 'Rechtsanwalt' : 'Lawyer (Rechtsanwalt)',
    worksFor: { '@id': firmId },
    alumniOf: { '@type': 'CollegeOrUniversity', name: lawyer.alumniOf },
    memberOf: {
      '@type': 'Organization',
      name: firm.chamber.value.name,
      url: firm.chamber.value.url,
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Dr. iur. (Universität Salzburg, 2003)',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certification',
        name: 'Rechtsanwaltsprüfung mit Auszeichnung (2012)',
      },
    ],
    knowsLanguage: lawyer.languages.value,
    knowsAbout: d.about.focus.map(stripHtml),
    url: absoluteUrl(pathFor(locale, 'about')),
    subjectOf: [
      {
        '@type': 'ScholarlyArticle',
        headline: lawyer.publication.title,
        isPartOf: { '@type': 'Periodical', name: lawyer.publication.journal },
        datePublished: lawyer.publication.year,
        url: lawyer.publication.url,
        sameAs: 'https://doi.org/10.1007/s00708-007-0202-5',
        inLanguage: 'de',
      },
      {
        '@type': 'ScholarlyArticle',
        headline:
          'Rechtsgutachten zur Gleichbehandlung von Familienangehörigen österreichischer Staatsbürger und von EWR-Bürgern nach FPG, NAG und AuslBG',
        datePublished: lawyer.opinion.year,
        url: lawyer.opinion.url,
        inLanguage: 'de',
      },
    ],
    ...(imageUrl ? { image: imageUrl } : {}),
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: absoluteUrl(withBase('/')),
    name: firm.legalName.value,
    publisher: { '@id': firmId },
    inLanguage: localeCodes.map((code) => locales[code].htmlLang),
  };

  const webpage: Record<string, unknown> = {
    '@type': pageKey === 'about' ? 'ProfilePage' : pageKey === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: stripHtml(title),
    description: stripHtml(description),
    inLanguage: locales[locale].htmlLang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': firmId },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.lead', '.keyfacts'],
    },
    ...(pageKey === 'about' ? { mainEntity: { '@id': personId } } : {}),
  };

  const graph: Array<Record<string, unknown>> = [legalService, person, website, webpage];

  if (breadcrumbs.length > 1) {
    const breadcrumbId = `${pageUrl}#breadcrumb`;
    webpage.breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: stripHtml(b.name),
        item: absoluteUrl(b.path),
      })),
    });
  }

  if (faq && faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      isPartOf: { '@id': `${pageUrl}#webpage` },
      inLanguage: locales[locale].htmlLang,
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: stripHtml(f.q),
        acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a) },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
