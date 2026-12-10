import { SITE_URL, withBase } from '../config';
import { firm, lawyer } from '../data/firm';
import { practiceAreas } from '../data/practice-areas';
import { t, locales, localeCodes, type Locale } from '../i18n';
import { absoluteUrl, pathFor, type PageKey } from '../i18n/routes';
import type { FaqItem } from '../i18n/types';

/**
 * JSON-LD graph: LegalService (the firm), Person (Dr. Akyürek, worksFor the firm),
 * PostalAddress, GeoCoordinates, OpeningHoursSpecification (once confirmed),
 * WebSite, WebPage, BreadcrumbList and FAQPage.
 * All values come from src/data/firm.ts and the language files.
 */

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/ /g, ' ').replace(/­/g, '');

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

  const legalService: Record<string, unknown> = {
    '@type': 'LegalService',
    '@id': firmId,
    name: firm.legalName.value,
    legalName: firm.legalName.value,
    url: absoluteUrl(pathFor(locale, 'home')),
    description: d.pages.home.description,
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
      { '@type': 'City', name: 'Wien' },
      { '@type': 'Country', name: 'Österreich' },
    ],
    knowsAbout: practiceAreas.map((p) => stripHtml(d.practice[p.key].h1)),
    founder: { '@id': personId },
    employee: { '@id': personId },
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
    jobTitle: locale === 'de' ? 'Rechtsanwalt' : locale === 'tr' ? 'Avukat' : 'Lawyer',
    worksFor: { '@id': firmId },
    alumniOf: { '@type': 'CollegeOrUniversity', name: lawyer.alumniOf },
    knowsLanguage: lawyer.languages.value,
    url: absoluteUrl(pathFor(locale, 'about')),
    subjectOf: {
      '@type': 'ScholarlyArticle',
      headline: lawyer.publication.title,
      isPartOf: { '@type': 'Periodical', name: lawyer.publication.journal },
      datePublished: lawyer.publication.year,
      url: lawyer.publication.url,
      inLanguage: 'de',
    },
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
    name: title,
    description,
    inLanguage: locales[locale].htmlLang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': firmId },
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
