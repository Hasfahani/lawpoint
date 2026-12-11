import type { IconName, PracticeKey } from '../data/practice-areas';

/**
 * Shape of a language file. Every language file must provide all keys;
 * TypeScript (npm run check / build) reports missing translations.
 *
 * Strings marked "HTML" may contain simple inline markup (<a>, <abbr>, <strong>, <em>).
 * Everything else is plain text.
 */

export interface PageMeta {
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  /** HTML */
  a: string;
}

export type TopicKey =
  | 'permit'
  | 'family'
  | 'rwr'
  | 'business'
  | 'citizenship'
  | 'delay'
  | 'appeal'
  | 'retention'
  | 'other';

export interface ContentSection {
  id: string;
  title: string;
  /** HTML, one entry per paragraph */
  paragraphs: string[];
  list?: { intro?: string; items: string[] };
  /** HTML, shown as a highlighted note */
  note?: string;
  /** Pre-selected contact form topic and tailored action label for this service */
  topicKey: TopicKey;
  enquireLabel: string;
}

export interface PracticeContent {
  slug: string;
  navLabel: string;
  meta: PageMeta;
  eyebrow: string;
  h1: string;
  lead: string;
  imageAlt: string;
  keyFactsTitle: string;
  keyFacts: Array<{ term: string; detail: string }>;
  sections: ContentSection[];
  faq: FaqItem[];
  cta: { title: string; text: string };
}

export interface Dict {
  slugs: { about: string; contact: string; imprint: string; privacy: string };

  ui: {
    skipLink: string;
    menu: string;
    mainNav: string;
    footerNav: string;
    langSwitch: string;
    langSwitchCurrent: string;
    call: string;
    appointment: string;
    appointmentShort: string;
    writeEmail: string;
    breadcrumb: string;
    home: string;
    onThisPage: string;
    faqTitle: string;
    faqEyebrow: string;
    faqNote: string;
    demoBanner: string;
    tbc: string;
    phone: string;
    fax: string;
    email: string;
    address: string;
    hours: string;
    hoursMissing: string;
    transit: string;
    contactPerson: string;
    externalLink: string;
    legal: string;
    copyright: string;
    registerLink: string;
    backToTop: string;
    /** Presentation mode: neutral text where opening hours are not yet known. */
    byAppointment: string;
    /** Presentation mode: neutral text for missing Impressum values. */
    toBeAdded: string;
    /** Prefix of photo credit lines */
    photo: string;
  };

  nav: { about: string; contact: string };

  pages: {
    home: PageMeta;
    about: PageMeta;
    contact: PageMeta;
    imprint: PageMeta;
    privacy: PageMeta;
    notFound: PageMeta & { h1: string; text: string; back: string };
  };

  brand: { name: string; tagline: string };

  home: {
    hero: {
      /** Practice-area line above the H1 (part of the H1 for search engines). */
      eyebrow: string;
      /** Outcome-focused headline, no soft hyphens: must not break inside a word. */
      h1: string;
      lead: string;
      /** Short caption next to / under the portrait. */
      caption: { name: string; line: string };
      reassurance: {
        confidential: string;
        languages: string;
      };
      feeLink: string;
      portraitAlt: string;
    };
    aboutCard: {
      facadeAlt: string;
      cornerAlt: string;
    };
    /** Four checkable facts in a band under the hero (no invented figures). */
    facts: {
      label: string;
      items: Array<{ value: string; label: string }>;
    };
    deadline: {
      title: string;
      text: string;
      call: string;
      more: string;
    };
    situations: {
      eyebrow: string;
      title: string;
      intro: string;
      /** The first item with `featured` is shown larger (deadline case). */
      items: Array<{
        title: string;
        text: string;
        note?: string;
        /** Large key figure on the featured tile, e.g. the usual appeal period. */
        figure?: { value: string; label: string };
        featured?: boolean;
        practice: PracticeKey;
        anchor: string;
        topicKey: TopicKey;
        enquireLabel: string;
        icon: IconName;
      }>;
    };
    credentials: {
      title: string;
      /** HTML in `text` */
      /** `year`: large key date shown above the label */
      items: Array<{ year: string; label: string; text: string }>;
      sourceNote: string;
    };
    process: {
      eyebrow: string;
      title: string;
      intro: string;
      steps: Array<{ title: string; text: string }>;
      bringTitle: string;
      bring: string[];
      bringNote: string;
    };
    costs: {
      eyebrow: string;
      title: string;
      intro: string;
      models: Array<{ title: string; text: string }>;
      fees: string;
      firstMeeting: string;
      /** Label of the highlighted first-meeting card */
      firstMeetingLabel: string;
      tbcNote: string;
    };
    about: {
      eyebrow: string;
      /** HTML */
      paragraphs: string[];
      link: string;
      portraitAlt: string;
    };
    faq: FaqItem[];
    /** Side panel next to the homepage FAQ */
    faqAside: { title: string; text: string };
    location: {
      eyebrow: string;
      title: string;
      intro: string;
      privacyNote: string;
    };
  };

  practice: Record<PracticeKey, PracticeContent>;

  about: {
    eyebrow: string;
    h1: string;
    lead: string;
    portraitAlt: string;
    /** HTML */
    intro: string[];
    focusTitle: string;
    focus: string[];
    cvTitle: string;
    cv: Array<{ when: string; what: string; tbc?: string }>;
    publicationsTitle: string;
    publications: Array<{ text: string; url: string; linkLabel: string }>;
    principlesTitle: string;
    principles: Array<{ title: string; text: string }>;
    languagesTitle: string;
    languagesText: string;
    languagesTbc: string;
    membershipTitle: string;
    membershipText: string;
    cta: { title: string; text: string };
  };

  contact: {
    eyebrow: string;
    h1: string;
    lead: string;
    deadlineHint: string;
    detailsTitle: string;
    formTitle: string;
    meeting: string;
    preview: string;
    mapTitle: string;
  };

  form: {
    name: string;
    email: string;
    phone: string;
    optional: string;
    required: string;
    topic: string;
    topicChoose: string;
    topics: Array<{ key: TopicKey; label: string }>;
    topicPrefilledHint: string;
    deliveryDate: string;
    deliveryDateHint: string;
    language: string;
    languages: string[];
    message: string;
    messageHint: string;
    consent: string;
    /** HTML: contains the link to the privacy policy (placeholder {privacy}) */
    consentText: string;
    noMandate: string;
    submit: string;
    errorSummary: string;
    errors: { name: string; email: string; message: string; consent: string };
    /** Endpoint missing or not configured: ask the visitor to call or e-mail. */
    unavailable: string;
    sending: string;
    success: string;
    sendError: string;
    /** Label of the hidden anti-spam field (never visible). */
    honeypot: string;
  };

  map: {
    title: string;
    preview: string;
    button: string;
    consentText: string;
    openExternal: string;
    iframeTitle: string;
  };

  imprint: {
    h1: string;
    intro: string;
    rows: {
      owner: string;
      address: string;
      legalForm: string;
      seat: string;
      register: string;
      registerCourt: string;
      vatId: string;
      contact: string;
      purpose: string;
      management: string;
      shareholder: string;
      shareholderValue: string;
      title: string;
      titleValue: string;
      chamber: string;
      rules: string;
      /** HTML */
      rulesValue: string;
      insurance: string;
      direction: string;
      directionValue: string;
    };
    disclaimerTitle: string;
    disclaimer: string;
    linksTitle: string;
    links: string;
    creditsTitle: string;
    creditsPortrait: string;
    creditsFonts: string;
    creditsStock: string;
  };

  privacy: {
    previewHosting: string;
    h1: string;
    updated: string;
    /** Each section: title + HTML paragraphs */
    sections: Array<{ id?: string; title: string; paragraphs: string[]; /** Demo badge text */ tbc?: string }>;
  };
}
