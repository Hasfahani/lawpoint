/**
 * Central firm data – the single source for the visible contact details,
 * the Impressum and the JSON-LD structured data.
 *
 * Every value carries its source. `confirmed: false` means: not yet confirmed
 * by Dr. Akyürek. While DEMO_MODE is on, such values are shown with a
 * "[ZU BESTÄTIGEN]" badge. Before going live every value must be confirmed.
 */

export interface Fact<T> {
  value: T;
  /** Confirmed by the client. */
  confirmed: boolean;
  /** Public source the value comes from (or why it is missing). */
  source: string;
}

const REGISTER = 'https://www.evi.gv.at/f/629896v (Firmenbuch, Stand 10.12.2026)';
const DIRECTORY = 'https://www.meinanwalt.at/a/dr-metin-akyuerek_dhtxer (Anwaltsverzeichnis, nicht amtlich)';

export const firm = {
  legalName: { value: 'Akyürek Rechtsanwalts GmbH', confirmed: false, source: REGISTER } as Fact<string>,
  legalForm: { value: 'Gesellschaft mit beschränkter Haftung', confirmed: false, source: REGISTER } as Fact<string>,
  registerNumber: { value: 'FN 629896v', confirmed: false, source: REGISTER } as Fact<string>,
  registerCourt: { value: 'Handelsgericht Wien', confirmed: false, source: REGISTER } as Fact<string>,
  registerUrl: 'https://www.evi.gv.at/f/629896v',
  seat: { value: 'Wien', confirmed: false, source: REGISTER } as Fact<string>,
  purpose: {
    value:
      'Ausübung der Rechtsanwaltschaft, einschließlich der erforderlichen Hilfstätigkeiten und der Verwaltung des Gesellschaftsvermögens (§ 21c Z 6 RAO)',
    confirmed: false,
    source: REGISTER,
  } as Fact<string>,

  address: {
    value: {
      street: 'Köstlergasse 1/23',
      postalCode: '1060',
      locality: 'Wien',
      localityEn: 'Vienna',
      countryCode: 'AT',
      country: 'Österreich',
      countryEn: 'Austria',
    },
    confirmed: false,
    source: `${REGISTER}; identisch: ${DIRECTORY}`,
  },

  /** Map coordinates of the office. */
  geo: {
    value: { lat: 48.19764, lng: 16.35983 },
    confirmed: false,
    source: `${DIRECTORY} (Kartenlink)`,
  },

  phone: {
    value: { display: '+43\u00a01\u00a0585\u00a001\u00a008', href: 'tel:+4315850108', e164: '+43-1-5850108' },
    confirmed: false,
    source: DIRECTORY,
  },
  fax: {
    value: { display: '+43\u00a01\u00a0585\u00a001\u00a008-20', e164: '+43-1-585010820' },
    confirmed: false,
    source: DIRECTORY,
  },
  email: { value: 'm.akyuerek@akyuerek.at', confirmed: false, source: DIRECTORY } as Fact<string>,

  /** UID number – not public. */
  vatId: { value: null, confirmed: false, source: 'nicht öffentlich verfügbar' } as Fact<string | null>,

  /**
   * Opening hours – not public. Format when confirmed:
   * [{ days: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '09:00', closes: '17:00' }]
   * The JSON-LD OpeningHoursSpecification is emitted as soon as entries exist here.
   */
  openingHours: {
    value: [] as Array<{ days: string[]; opens: string; closes: string }>,
    confirmed: false,
    source: 'nicht öffentlich verfügbar',
  },

  /** Nearest public transport – from the map position, not confirmed. */
  transit: { value: 'U4 Kettenbrückengasse', confirmed: false, source: 'Lage laut Koordinaten' } as Fact<string>,

  /** Bar association. A Rechtsanwalts-GmbH with seat in Vienna belongs to the RAK Wien. */
  chamber: {
    value: { name: 'Rechtsanwaltskammer Wien', nameEn: 'Vienna Bar Association', url: 'https://www.rakwien.at' },
    confirmed: false,
    source: 'abgeleitet aus Sitz Wien (§ 21c RAO); Eintrag in der Anwaltsliste [ZU BESTÄTIGEN]',
  },

  /**
   * Typical reply time to an enquiry (shown in the hero), e.g. "innerhalb eines Werktags".
   * Not public – until confirmed the hero says "so bald wie möglich".
   */
  responseTime: { value: null, confirmed: false, source: 'nicht öffentlich verfügbar' } as Fact<string | null>,
  /** Professional liability insurance (§ 21a RAO) – not public. */
  insurance: { value: null, confirmed: false, source: 'nicht öffentlich verfügbar' } as Fact<string | null>,

  /** Rights to the portrait photo. */
  portraitCredit: { value: null, confirmed: false, source: 'Bildrechte nicht geklärt' } as Fact<string | null>,
} as const;

/** Professional profile supplied by the firm’s website editor. */
export const lawyer = {
  name: 'Dr. Metin Akyürek',
  honorificPrefix: 'Dr.',
  givenName: 'Metin',
  familyName: 'Akyürek',
  alternateName: ['Metin Akyurek', 'Metin Akyuerek'],
  role: { value: 'Geschäftsführer und Gesellschafter', confirmed: false, source: REGISTER } as Fact<string>,
  alumniOf: 'Universität Salzburg',
  profileUrl: 'https://www.linkedin.com/in/metin-akyuerek-b349baa1/',
  languages: { value: ['de', 'en', 'tr', 'it', 'es'], confirmed: true, source: 'Public professional profile, supplied 11.12.2026. Levels specified for DE, EN and TR only.' } as Fact<string[]>,
  languagesToConfirm: ['Italienisch und Spanisch als Beratungssprachen'],
  publication: {
    title:
      'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder',
    journal: 'Zeitschrift für öffentliches Recht',
    volume: '62',
    year: '2007',
    url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
  },
  opinion: {
    url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
    year: '2006',
  },
} as const;

/** Formatted single-line address, e.g. for the footer. */
export function addressLine(locale: 'de' | 'en' | string = 'de'): string {
  const a = firm.address.value;
  return `${a.street}, ${a.postalCode} ${locale === 'tr' ? 'Viyana' : locale === 'de' ? a.locality : a.localityEn}`;
}
