import type { Dict } from './types';

/**
 * English (international / British usage).
 * Legal information: as of December 2026, general information, not legal advice.
 */
export const en: Dict = {
  slugs: {
    about: 'dr-metin-akyuerek',
    contact: 'contact',
    imprint: 'legal-notice',
    privacy: 'privacy-policy',
  },

  ui: {
    skipLink: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    footerNav: 'Legal information',
    langSwitch: 'Choose language',
    langSwitchCurrent: 'Current language',
    call: 'Call',
    appointment: 'Arrange a consultation',
    appointmentShort: 'Contact',
    writeEmail: 'Send an email',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    onThisPage: 'On this page',
    faqTitle: 'Frequently asked questions',
    faqEyebrow: 'Questions and answers',
    faqNote:
      'As of December 2026. These answers provide general guidance and are no substitute for advice on your specific case.',
    demoBanner:
      'Draft preview: details marked “TO CONFIRM” are under final review prior to launch.',
    tbc: 'TO CONFIRM',
    phone: 'Phone',
    fax: 'Fax',
    email: 'Email',
    address: 'Address',
    hours: 'Office hours',
    hoursMissing: 'office hours',
    transit: 'Public transport',
    contactPerson: 'Your lawyer',
    externalLink: '(opens external website)',
    legal: 'Legal',
    copyright: 'Akyürek Rechtsanwalts GmbH',
    registerLink: 'Company register entry',
    byAppointment: 'Appointments by arrangement',
    toBeAdded: 'to be added',
    photo: 'Photo',
    backToTop: 'Back to top',
  },

  nav: {
    about: 'The firm',
    contact: 'Contact',
  },

  pages: {
    home: {
      title: 'Public Law Firm in Vienna | Akyürek Rechtsanwalts GmbH',
      description:
        'Law firm in Vienna for administrative law, residence, Austrian citizenship and establishing businesses. Representation up to the highest courts.',
    },
    about: {
      title: 'The firm | Akyürek Rechtsanwalts GmbH, Vienna',
      description:
        'Akyürek Rechtsanwalts GmbH in Vienna, led by Dr. Metin Akyürek: Austrian lawyer since 2013, former clerk at the Constitutional Court and university assistant in Salzburg.',
    },
    contact: {
      title: 'Consultation in Vienna | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Vienna, in the Otto Wagner building. Arrange a confidential consultation by phone, email or the enquiry form.',
    },
    imprint: {
      title: 'Legal Notice | Akyürek Rechtsanwalts GmbH',
      description:
        'Legal notice and statutory disclosure of Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Vienna, under §\u00a05\u00a0ECG, §\u00a014\u00a0UGB and §\u00a025\u00a0MedienG.',
    },
    privacy: {
      title: 'Privacy Policy | Akyürek Rechtsanwalts GmbH',
      description:
        'Privacy policy of Akyürek Rechtsanwalts GmbH: which data we process, why the map loads only when you click it, and your rights under the GDPR.',
    },
    notFound: {
      title: 'Page not found | Akyürek Rechtsanwalts GmbH',
      description: 'The requested page could not be found.',
      h1: 'This page could not be found',
      text: 'The web address may have changed. You can reach every page of the site from the home page.',
      back: 'Return to home page',
    },
  },

  brand: {
    name: 'Akyürek Rechtsanwalts GmbH',
    tagline: 'Residence and citizenship law · Vienna',
  },

  home: {
    hero: {
      eyebrow: 'Law firm in Vienna · Otto Wagner building',
      h1: 'Public law, residence and citizenship in Austria',
      lead: 'Akyürek Rechtsanwalts GmbH advises and represents clients in administrative law, residence and citizenship matters and on establishing businesses in Austria, before the authorities and up to the highest courts.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Managing director · lawyer since 2013 · former clerk at the Constitutional Court',
      },
      callLabel: 'or call the office',
      portraitAlt: 'Dr. Metin Akyürek, Austrian lawyer in Vienna, wearing a navy jacket against a light background',
    },

    facts: {
      label: 'At a glance',
      items: [
        { value: 'Since 2013', label: 'lawyer in Vienna' },
        { value: 'VfGH', label: 'clerk at the Austrian Constitutional Court 2006–2008' },
        { value: 'Dr. iur.', label: 'doctorate and assistantship in public law, University of Salzburg' },
        { value: 'DE · EN · TR', label: 'advice in German, English and Turkish' },
      ],
    },

    clients: {
      eyebrow: 'Practice',
      title: 'Areas of practice',
      intro: 'Our focus is public law: wherever authorities decide on residence, citizenship or business activity.',
      groups: [
        {
          title: 'Residence and settlement',
          text: 'Residence permits for individuals and families, from the first application to permanent residence.',
          items: [
            'Residence without employment (§\u00a044\u00a0NAG)',
            'Family reunification',
            'Renewals and change of purpose',
            'EU long-term residence',
          ],
          practice: 'fremdenrecht',
          anchor: 'privat',
          linkLabel: 'Residence and settlement',
        },
        {
          title: 'Companies and key staff',
          text: 'Establishing a business in Austria, and permits for managing directors, executives and specialists.',
          items: [
            'Red-White-Red\u00a0Card and EU Blue Card',
            'Intra-corporate transfer (ICT)',
            'Branch office and subsidiary',
            'Posting staff to Austria',
          ],
          practice: 'fremdenrecht',
          anchor: 'unternehmen',
          linkLabel: 'Companies and key staff',
        },
        {
          title: 'Citizenship',
          text: 'Naturalisation, special routes, and keeping Austrian citizenship.',
          items: [
            'Naturalisation at MA\u00a035',
            'Citizenship in the special interest of the Republic',
            'Retention for Austrians abroad',
            'Declaratory proceedings',
          ],
          practice: 'staatsbuergerschaft',
          linkLabel: 'Citizenship',
        },
        {
          title: 'Administrative and EU law',
          text: 'Proceedings before authorities and administrative courts, beyond immigration as well.',
          items: [
            'Administrative procedure and appeals',
            'Public commercial law',
            'EU law and fundamental freedoms',
            'Supreme Administrative and Constitutional Court',
          ],
          linkLabel: 'The firm and its focus',
        },
      ],
    },

    courts: {
      eyebrow: 'Proceedings',
      title: 'Representation up to Austria’s highest courts',
      text: 'If an authority delays a case or refuses an application, we represent you before the administrative court and, where needed, before the Supreme Administrative Court and the Constitutional Court. Dr. Akyürek knows the standards a supreme court applies from his years as a clerk at the Constitutional Court.',
      courts: [
        { name: 'Vienna Administrative Court', text: 'appeals against MA\u00a035 decisions and delay complaints' },
        { name: 'Federal Administrative Court', text: 'appeals against decisions of the BFA' },
        { name: 'Supreme Administrative Court', text: 'appeals on points of law (Revision) against administrative court rulings' },
        { name: 'Constitutional Court', text: 'complaints that constitutionally guaranteed rights were violated' },
      ],
      link: 'Read about appeals and delay complaints',
    },

    credentials: {
      title: 'Led by Dr. Metin Akyürek',
      items: [
        {
          year: '2003',
          label: 'University of Salzburg',
          text: 'Doctorate in law (Dr. iur.) in 2003; university assistant in public law, with research and teaching',
        },
        {
          year: '2006–2008',
          label: 'Constitutional Court',
          text: 'Clerk (Schriftführer) at Austria’s Constitutional Court in Vienna from 2006 to 2008',
        },
        {
          year: '2007',
          label: 'Academic publication',
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">Article on the legal status of third-country family members</a> (in German), Zeitschrift für öffentliches Recht 62 (2007)',
        },
        {
          year: 'since 2013',
          label: 'Lawyer',
          text: 'Austrian bar examination passed with distinction in 2012, independent practice in Vienna since 2013',
        },
        {
          year: '2026',
          label: 'Akyürek Rechtsanwalts GmbH',
          text: 'Partner and managing director of the firm in the Otto Wagner building, Vienna',
        },
      ],
      sourceNote: 'View full CV and publications',
    },

    process: {
      eyebrow: 'Working together',
      title: 'How a mandate runs',
      intro: 'You deal with one lawyer, from the first meeting to the authority’s decision.',
      steps: [
        {
          title: 'Confidential first meeting',
          text: 'At the office or by video call. We discuss your goal, your timeline and the position of your family or company.',
        },
        {
          title: 'Strategy and fees',
          text: 'You receive a written assessment of the routes open to you, how long each takes and what the mandate will cost.',
        },
        {
          title: 'Preparation and filing',
          text: 'We assemble the file and coordinate with your employer, tax adviser or relocation provider before the application is filed.',
        },
        {
          title: 'Through to the decision and beyond',
          text: 'We follow the case with the authority and keep track of renewals, long-term residence and citizenship for you.',
        },
      ],
      discretionTitle: 'Discretion',
      discretion: [
        'Legal professional secrecy under §\u00a09\u00a0RAO for everything you tell us',
        'Information about your mandate only to people you authorise',
        'Secure document exchange on request',
        'Advice in German, English and Turkish',
      ],
      discretionNote: 'The same applies to companies: employee data is used only for the procedure it was provided for.',
    },

    costs: {
      eyebrow: 'Fees',
      title: 'Fees and terms of engagement',
      intro: 'Fees are agreed in writing before any work begins.',
      models: [
        {
          title: 'Fixed fee',
          text: 'For clearly defined mandates, such as an application including preparation of all documents.',
        },
        {
          title: 'Hourly rate',
          text: 'For advice and proceedings whose scope cannot be estimated reliably in advance, at an agreed hourly rate.',
        },
        {
          title: 'Ongoing support',
          text: 'For companies with recurring applications, on terms agreed in advance.',
        },
      ],
      fees: 'Government fees and charges are billed separately. We tell you what to expect in advance.',
      tbcNote: 'fee models',
    },

    aboutCard: {
      facadeAlt: 'Gilded medallion of a woman’s head by Koloman Moser between golden palm fronds on the facade of the Otto Wagner building at Linke Wienzeile 38',
      cornerAlt: 'The Otto Wagner building on the corner of Linke Wienzeile and Köstlergasse, home of the firm',
    },

    about: {
      eyebrow: 'The firm',
      paragraphs: [
        'Akyürek Rechtsanwalts GmbH has its office in the Otto Wagner building on Linke Wienzeile. It is led by Dr. Metin Akyürek, a lawyer in Vienna since 2013. His years at the University of Salzburg and at Austria’s Constitutional Court shape our work: we approach every question from the statute and the constitution.',
      ],
      link: 'More about the firm',
      portraitAlt: 'Portrait of Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'Can I live in Austria without working here?',
        a: 'Yes. Non-EU nationals who live on their own means can apply for a settlement permit without employment (Niederlassungsbewilligung „ausgenommen Erwerbstätigkeit“, §\u00a044\u00a0NAG). You need regular income of your own of at least twice the reference rate under §\u00a0293\u00a0ASVG, suitable accommodation and full health insurance. The permit is subject to an annual quota and does not allow employment in Austria. The first application is normally filed at the Austrian embassy or consulate before you enter.',
      },
      {
        q: 'Can I obtain Austrian citizenship through investment?',
        a: 'No. Austrian law has no route to citizenship through a set investment. §\u00a010\u00a0Abs\u00a06\u00a0StbG allows citizenship to be granted where the Federal Government confirms that it is in the special interest of the Republic because of extraordinary achievements already made and still expected. This confirmation is given only in individual cases, and there is no legal right to it.',
      },
      {
        q: 'How does a company bring an executive from outside the EU to Austria?',
        a: 'Depending on the profile, through the Red-White-Red\u00a0Card, the EU Blue Card or, for a transfer within a corporate group, the ICT permit. The labour-market conditions are usually assessed by the Public Employment Service (AMS). We agree the category, salary and documents with the company in advance so that the application is complete when it is filed.',
      },
      {
        q: 'Can my family come with me?',
        a: 'In many cases, yes. The requirements depend on the permit of the main applicant. Family members of a Red-White-Red\u00a0Card holder, for example, receive the Red-White-Red\u00a0Card plus. We plan your family’s applications together with your own.',
      },
      {
        q: 'Can I keep Austrian citizenship if I acquire another?',
        a: 'Only if retention was approved before you acquire the foreign nationality (§§\u00a027 and 28\u00a0StbG). Otherwise Austrian citizenship is lost by law when the other nationality is acquired, so the application should be prepared early.',
      },
      {
        q: 'How long does a procedure take?',
        a: 'By law the authority generally has six months to decide (§\u00a073\u00a0AVG). In practice the time depends on the permit, the authority and how complete the file is. If the authority does not decide in time, a delay complaint (Säumnisbeschwerde) to the administrative court may be possible.',
      },
      {
        q: 'How are fees agreed?',
        a: 'In writing and before we start work: as a fixed fee for clearly defined mandates, by time spent or, for companies, as ongoing support. Government fees are charged separately.',
      },
    ],

    faqAside: {
      title: 'Prefer to discuss it directly?',
      text: 'Send us a short note on what it concerns, or call the office. You will receive a personal reply.',
    },

    location: {
      eyebrow: 'The office',
      title: 'In the Otto Wagner building on Linke Wienzeile',
      intro: 'The office is in Otto Wagner’s building on the corner of Köstlergasse and Linke Wienzeile in Vienna’s 6th district, by the Naschmarkt and a few minutes’ walk from Kettenbrückengasse underground station (U4). Meetings are by appointment.',
      privacyNote: 'The street map loads only if you click to open it.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'immigration-and-residence-law',
      navLabel: 'Residence & Relocation',
      meta: {
        title: 'Residence & Relocation to Austria | Dr. Metin Akyürek',
        description:
          'Residence without employment, Red-White-Red\u00a0Card, EU Blue Card, ICT and family reunification: advice and representation in Vienna.',
      },
      eyebrow: 'Area of practice',
      h1: 'Residence and relocation to Austria',
      lead: 'For individuals and families moving to Austria, for executives and specialists, and for the companies that employ them: we work out the right permit, prepare the file and represent you if a decision has to be challenged.',
      imageAlt: 'Corner tower of the Otto Wagner building at Linke Wienzeile 38 with gilded facade ornament against a blue sky',
      keyFactsTitle: 'Key points at a glance',
      keyFacts: [
        { term: 'Without employment (§\u00a044\u00a0NAG)', detail: 'Own income of twice the ASVG reference rate; subject to an annual quota.' },
        { term: 'Permit renewal (§\u00a024\u00a0Abs\u00a01\u00a0NAG)', detail: 'File before your current card expires, and at the earliest three months before expiry.' },
        { term: 'EU long-term residence (§\u00a045\u00a0NAG)', detail: 'After five years of continuous settlement plus German at B1 level (Module 2).' },
        { term: 'Decision period (§\u00a073\u00a0AVG)', detail: 'Six months as a general rule; after that a delay complaint may be filed.' },
      ],
      sections: [
        {
          id: 'privat',
          title: 'Living in Austria without working here',
          paragraphs: [
            'Non-EU nationals who live on their own wealth, investment income or a pension can obtain a settlement permit without employment (Niederlassungsbewilligung „ausgenommen Erwerbstätigkeit“, §\u00a044\u00a0NAG). You need regular income of your own of at least twice the reference rate under §\u00a0293\u00a0ASVG, a legal right to suitable accommodation and full health insurance.',
            'The permit is subject to an annual quota, so only a limited number of places are available each year. The first application is normally filed at the Austrian embassy or consulate before you enter Austria. The permit does not allow employment in Austria.',
          ],
          list: {
            intro: 'In particular, we take care of:',
            items: [
              'checking whether your income meets the statutory requirement',
              'coordinating with your tax adviser where your residence and income change',
              'filing at the embassy or consulate and liaising with MA\u00a035 in Vienna',
              'your family members’ applications and the later move to EU long-term residence',
            ],
          },
          topicKey: 'private',
          enquireLabel: 'Request a consultation on residence',
        },
        {
          id: 'familie',
          title: 'Family reunification',
          paragraphs: [
            'Which rules apply depends on the sponsor living in Austria: an Austrian citizen, an EU/EEA national who has exercised free-movement rights, or a non-EU national holding an Austrian residence permit. Family members of Red-White-Red\u00a0Card or EU Blue Card holders normally receive the Red-White-Red\u00a0Card plus.',
            'Applicants typically need to show regular, sufficient income, a legal right to customary housing and full health insurance, and in some cases basic German before entry. Certain categories are subject to annual quotas.',
          ],
          note: 'The constitutional and EU-law status of third-country family members is also a focus of Dr. Akyürek’s academic work, including his <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">article in the Zeitschrift für öffentliches Recht (ZÖR)</a>, the Austrian public-law journal (in German).',
          topicKey: 'family',
          enquireLabel: 'Request a consultation on family reunification',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Executives and specialists',
          paragraphs: [
            'The Red-White-Red\u00a0Card gives qualified professionals from outside the EU combined residence and work authorisation. Categories cover very highly qualified individuals, skilled workers in shortage occupations, other key workers, graduates of Austrian universities and regular workers (Stammmitarbeiter). Points and statutory salary thresholds are assessed by the Public Employment Service (AMS).',
            'Highly qualified people may also qualify for the EU Blue Card. Managers, specialists and trainees transferred to Austria within an international group normally receive an ICT permit (Aufenthaltsbewilligung ICT).',
          ],
          list: {
            intro: 'For executives, specialists and their employers:',
            items: [
              'checking the category, points and salary thresholds before filing',
              'filing through the employee or directly through the Austrian employer',
              'the accompanying family’s applications at the same time',
              'employer changes, renewals and the move to the Red-White-Red\u00a0Card plus',
            ],
          },
          topicKey: 'rwr',
          enquireLabel: 'Request a consultation for executives',
        },
        {
          id: 'unternehmen',
          title: 'For companies: establishment, postings and ongoing support',
          paragraphs: [
            'We advise international companies on establishing themselves in Austria: from securing residence for founders and managing directors to setting up a branch or subsidiary and posting staff.',
            'Companies that regularly bring employees from outside the EU to Austria can also rely on us for ongoing support, with one point of contact for management and HR.',
          ],
          list: {
            items: [
              'residence permits for self-employed key workers and start-up founders',
              'incorporating Austrian branch offices and subsidiaries',
              'posting notifications and cross-border work authorisations',
              'coordinated applications for several employees and their families',
            ],
          },
          topicKey: 'business',
          enquireLabel: 'Send a corporate enquiry',
        },
        {
          id: 'aufenthaltstitel',
          title: 'Renewals, change of purpose and long-term residence',
          paragraphs: [
            'The right Austrian residence permit depends on the purpose of your stay: employment, family, studies or long-term settlement. In Vienna, Municipal Department 35 (MA\u00a035) handles applications under the Settlement and Residence Act (NAG).',
            'First-time applicants generally have to file abroad at the competent Austrian embassy or consulate before entering Austria; filing inside Austria is permitted only in specific statutory cases. Renewal applications must be submitted before your existing permit expires.',
          ],
          list: {
            intro: 'We assist you with:',
            items: [
              'fully documented renewal applications',
              'changing your residence purpose, such as moving from a student permit to a Red-White-Red\u00a0Card',
              'moving to EU long-term residence (Daueraufenthalt EU), a permit without time limit, after five years of settlement',
            ],
          },
          topicKey: 'permit',
          enquireLabel: 'Request a consultation on residence permits',
        },
        {
          id: 'wartezeit',
          title: 'Still waiting for a decision from MA\u00a035?',
          paragraphs: [
            'When an application remains pending for months, we review the filing date, the MA\u00a035 reference number and the correspondence so far. We check whether any document requests are still open, when the statutory decision period expires and whether a delay complaint (Säumnisbeschwerde) would move the case forward.',
            'Waiting on a naturalisation file? See <a href="../austrian-citizenship/#saeumnis">delays and delay complaints in citizenship cases</a>.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Enquire about a delayed MA\u00a035 application',
        },
        {
          id: 'beschwerde',
          title: 'Received a decision: appeals and court remedies',
          paragraphs: [
            'Appeals against MA\u00a035 decisions are heard by the Vienna Administrative Court (Verwaltungsgericht Wien); appeals against decisions of the Federal Office for Immigration and Asylum (BFA) go to the Federal Administrative Court (BVwG). Further remedies may lie before the Supreme Administrative Court (VwGH) and the Constitutional Court (VfGH).',
            'Most appeals must be filed within four weeks of service, though certain BFA decisions carry shorter deadlines. Keep the envelope and any collection slip: where a registered letter is deposited at the post office, the period generally starts on the first day it is available for collection.',
            'Where a return decision is at stake, the balancing of private and family life under Article 8 of the European Convention on Human Rights is often decisive and requires a careful account of your ties to Austria.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Have a decision reviewed',
        },
      ],
      faq: [
        {
          q: 'Can I work in Austria with a settlement permit without employment?',
          a: 'No. The permit assumes that you live on your own means and does not allow employment in Austria. Anyone who wants to take up work here needs a different permit, such as a Red-White-Red\u00a0Card. A change of purpose should be checked in advance.',
        },
        {
          q: 'Can I switch employers while holding a Red-White-Red\u00a0Card?',
          a: 'A standard Red-White-Red\u00a0Card ties you to a specific employer for the first two years. Moving to a new company generally requires a fresh admission approval before you start the new role, so have the change reviewed before you resign.',
        },
        {
          q: 'How much income is required for family reunification?',
          a: 'You must show regular income of your own that rules out reliance on social assistance (§\u00a011\u00a0Abs\u00a05\u00a0NAG). The benchmarks are the annually adjusted reference rates under §\u00a0293\u00a0ASVG (Ausgleichszulagenrichtsätze), raised by regular commitments such as rent, loan repayments and maintenance obligations. An amount equal to the value of free board and lodging (freie Station, §\u00a0292\u00a0Abs\u00a03\u00a0ASVG) is disregarded.',
        },
        {
          q: 'What does EU long-term residence (Daueraufenthalt EU) offer?',
          a: 'It grants non-EU nationals an unlimited right to reside and work in Austria after five years of uninterrupted settlement, provided Module 2 of the Integration Agreement (German at level B1) is fulfilled. Only the card itself is renewed every five years.',
        },
      ],
      cta: {
        title: 'Planning a move to Austria, for yourself or your team?',
        text: 'Send a short outline of your plans. We will reply personally with a first assessment.',
      },
    },

    staatsbuergerschaft: {
      slug: 'austrian-citizenship',
      navLabel: 'Citizenship',
      meta: {
        title: 'Austrian Citizenship Lawyer Vienna | Dr. Metin Akyürek',
        description:
          'Naturalisation, citizenship in the special interest of the Republic, retention for Austrians abroad, and proceedings before MA\u00a035 and the courts.',
      },
      eyebrow: 'Area of practice',
      h1: 'Austrian citizenship and naturalisation',
      lead: 'We check in advance whether, and by which route, Austrian citizenship is open to you, guide you through the MA\u00a035 procedure, and advise Austrians who want to acquire a second nationality.',
      imageAlt: 'Vienna City Hall with its central tower against a blue sky',
      keyFactsTitle: 'Key rules in Austrian citizenship law',
      keyFacts: [
        { term: 'Residence period (§§\u00a010, 11a StbG)', detail: 'Standard route: ten years (five settled); six years in certain cases.' },
        { term: 'Special interest (§\u00a010\u00a0Abs\u00a06\u00a0StbG)', detail: 'Confirmed by the Federal Government case by case; no legal right to it.' },
        { term: 'Retention (§\u00a028\u00a0StbG)', detail: 'Must be applied for and approved before acquiring another nationality.' },
        { term: 'Decision period (§\u00a073\u00a0AVG)', detail: 'Six months from application; a delay complaint can be considered after that.' },
      ],
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Requirements for naturalisation',
          paragraphs: [
            'The most common route to Austrian citizenship requires ten years of lawful and uninterrupted residence in Austria, including at least five years with a permit that allows settlement (Niederlassung). Shorter six-year routes exist under the Citizenship Act (StbG), including for spouses of Austrian citizens, EEA citizens and applicants with exceptional personal or professional integration.',
          ],
          list: {
            intro: 'Across routes, applicants generally need to show:',
            items: [
              'secure means of subsistence over the statutory calculation period, without relying on social assistance',
              'German proficiency (normally level B1, or B2 on certain six-year routes) and a pass in the citizenship exam',
              'a clean record free of disqualifying criminal convictions or serious administrative penalties',
              'renunciation of their previous nationality after formal assurance of Austrian citizenship, unless an exception applies',
            ],
          },
          note: 'Victims of persecution by the Nazi regime and their direct descendants can acquire citizenship through a separate, fee-exempt notification procedure (§\u00a058c StbG) while keeping their existing nationality.',
          topicKey: 'citizenship',
          enquireLabel: 'Request a citizenship eligibility check',
        },
        {
          id: 'besonderes-interesse',
          title: 'Citizenship in the special interest of the Republic',
          paragraphs: [
            'Besides naturalisation based on residence, the law provides a separate route: citizenship can be granted where the Federal Government confirms that it is in the special interest of the Republic because of extraordinary achievements already made and still expected (§\u00a010\u00a0Abs\u00a06\u00a0StbG). The achievements must be well above the average in their field.',
            'Austria does not grant citizenship in return for a set investment, and there is no legal right to the confirmation. We assess openly with you whether an application has a realistic prospect, and prepare it for the competent provincial government.',
          ],
          topicKey: 'citizenship',
          enquireLabel: 'Request a confidential assessment',
        },
        {
          id: 'feststellung',
          title: 'Retaining and confirming Austrian citizenship',
          paragraphs: [
            'Voluntarily acquiring a foreign nationality normally means automatic loss of Austrian citizenship unless permission to retain it (Beibehaltung) was granted in writing beforehand (§§\u00a027 and 28\u00a0StbG). This often concerns Austrians who live, work or run a business abroad.',
            'Where it is unclear whether a person holds Austrian citizenship, the authority decides in formal declaratory proceedings. We represent clients in retention applications and in declaratory proceedings.',
          ],
          topicKey: 'retention',
          enquireLabel: 'Enquire about retention or confirmation',
        },
        {
          id: 'ablauf',
          title: 'The MA\u00a035 procedure',
          paragraphs: [
            'In Vienna, MA\u00a035 handles citizenship applications. Once an application has been lodged, the authority checks every period of residence, the income calculation and criminal-record information from several agencies. Incomplete paperwork or miscalculated income averages frequently add many months to processing.',
          ],
          list: {
            intro: 'How we support your application:',
            items: [
              'auditing your residence history, income window and administrative record before filing',
              'structuring documents and clarifying apostille, legalisation and certified-translation requirements',
              'drafting formal replies when MA\u00a035 raises objections (right to be heard / Parteiengehör)',
              'guiding you from the assurance (Zusicherung) to proof of release from your previous citizenship',
            ],
          },
          topicKey: 'citizenship',
          enquireLabel: 'Request a consultation on an MA\u00a035 citizenship file',
        },
        {
          id: 'saeumnis',
          title: 'When naturalisation stalls: delay complaints (Säumnisbeschwerde)',
          paragraphs: [
            'Under §\u00a073\u00a0AVG, the authority must decide on a citizenship application within six months. Where no decision is issued, a delay complaint (Säumnisbeschwerde) may be lodged with the Vienna Administrative Court (§\u00a08\u00a0VwGVG). It is filed at MA\u00a035, which then has a final three months to decide before the case passes to the court.',
            'A delay complaint succeeds only where the delay is predominantly the authority’s responsibility, not the result of missing documents. Where possible, we inspect the case file beforehand to confirm that your application is ready for decision.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Have a delay complaint assessed',
        },
        {
          id: 'beschwerde',
          title: 'Refusal of citizenship: administrative court appeal',
          paragraphs: [
            'If MA\u00a035 refuses an application, an appeal to the Vienna Administrative Court can be lodged within four weeks of service. Further review may be sought before the Supreme Administrative Court (VwGH) and, on constitutional grounds, the Constitutional Court (VfGH).',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Challenge a citizenship decision',
        },
      ],
      faq: [
        {
          q: 'Can I obtain Austrian citizenship through investment?',
          a: 'No. Austrian law does not grant citizenship in return for a set investment. The separate route under §\u00a010\u00a0Abs\u00a06\u00a0StbG requires extraordinary achievements in the special interest of the Republic, confirmed by the Federal Government in the individual case.',
        },
        {
          q: 'How long does a citizenship application take in Vienna?',
          a: 'Although the statutory decision period is six months (§\u00a073\u00a0AVG), citizenship proceedings in Vienna regularly take longer in practice, particularly if further documents are requested. A thoroughly checked, complete file from day one is the most effective way to avoid delay.',
        },
        {
          q: 'Do I have to give up my current citizenship?',
          a: 'As a general principle, Austrian law restricts dual citizenship on naturalisation. MA\u00a035 first issues a conditional assurance (Zusicherung), which typically gives you two years to document your release from your previous nationality. Statutory exceptions exist where release is impossible or unreasonable, and for §\u00a058c StbG declarations.',
        },
        {
          q: 'What official fees apply to naturalisation?',
          a: 'Both federal fees and Vienna provincial charges apply, depending on the provision under which citizenship is granted. Certificate, apostille and certified translation costs also arise. We give you the current rates at our first meeting.',
        },
      ],
      cta: {
        title: 'Planning naturalisation, or to keep your Austrian citizenship?',
        text: 'We review your position in confidence and tell you which route is legally open to you.',
      },
    },
  },

  about: {
    eyebrow: 'The firm',
    h1: 'Dr. Metin Akyürek',
    lead: 'Founder and managing director of Akyürek Rechtsanwalts GmbH, lawyer in Vienna since 2013.',
    portraitAlt: 'Dr. Metin Akyürek, lawyer in Vienna, smiling in a navy jacket',
    intro: [
      'Akyürek Rechtsanwalts GmbH is a Vienna law firm for Austrian public law, in particular residence, settlement and citizenship. Dr. Metin Akyürek has practised as an independent lawyer in Vienna since 2013 and has run his practice as a GmbH since 2026.',
      'Before his admission to the bar, he served as a university assistant in the Department of Public Law at the University of Salzburg and as a clerk (Schriftführer) at Austria’s Constitutional Court in Vienna. His time at the Constitutional Court showed him first-hand how authorities and the highest courts assess public-law cases. That insight goes into every mandate today.',
      'The firm also advises companies on establishing themselves in Austria and on residence permits for executives and specialists.',
    ],
    focusTitle: 'Areas of focus',
    focus: [
      'Immigration and residence law',
      'Austrian citizenship and naturalisation law',
      'Administrative and public commercial law',
      'European Union law',
      'Business establishment in Austria and employee postings',
    ],
    cvTitle: 'Career and education',
    cv: [
      { when: '2026', what: 'Shareholder and managing director, Akyürek Rechtsanwalts GmbH, Vienna' },
      { when: 'since 2013', what: 'Independent lawyer (Rechtsanwalt) in Vienna' },
      { when: '2012', what: 'Austrian bar examination, passed with distinction' },
      { when: '2010 to 2013', what: 'Trainee lawyer (Rechtsanwaltsanwärter) at commercial law firms in Vienna' },
      { when: '2009 to 2012', what: 'Member of the Human Rights Advisory Board (Menschenrechtsbeirat)' },
      {
        when: 'from 2009',
        what: 'University lecturer at the University of Salzburg and the University for Continuing Education Krems',
        tbc: 'current teaching status',
      },
      { when: '2006 to 2008', what: 'Clerk at Austria’s Constitutional Court (Verfassungsgerichtshof); civil service examination 2008' },
      { when: '2003', what: 'Doctorate in law (Dr. iur.), University of Salzburg' },
      { when: '2001 to 2009', what: 'University assistant in public law, University of Salzburg (with interruption)' },
      { when: '2000', what: 'Law degree (Mag. iur.), University of Salzburg' },
    ],
    publicationsTitle: 'Selected publications',
    publications: [
      {
        text: 'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder [Exercising free-movement rights as the benchmark for the legal status of third-country family members]. Zeitschrift für öffentliches Recht (ZÖR) 62 (2007), 595–610.',
        url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
        linkLabel: 'View article at Springer',
      },
      {
        text: 'Legal opinion (co-author, in German): Ist die Schlechterstellung von Angehörigen von Österreichern im Vergleich zu Angehörigen von „EWR-Bürgern, die ihr Recht auf Freizügigkeit in Anspruch nehmen“, wie sie im FPG, NAG und im AuslBG anzutreffen ist, aus verfassungsrechtlicher Sicht zulässig? [Is the less favourable treatment of family members of Austrians, compared with family members of EEA citizens exercising free movement, under the FPG, NAG and AuslBG constitutionally permissible?] University of Salzburg, Department of Public Law, May 2006.',
        url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
        linkLabel: 'Open legal opinion (PDF)',
      },
    ],
    principlesTitle: 'How we work',
    principles: [
      {
        title: 'An honest assessment',
        text: 'You know where your case stands, which deadlines apply and what legal fees to expect before decisions are made.',
      },
      {
        title: 'Public-law rigour',
        text: 'We verify service dates, documentary evidence and administrative reasoning closely, because procedural details often decide outcomes.',
      },
      {
        title: 'Discretion',
        text: 'What you tell us is protected by legal professional secrecy. Information goes only to people you authorise.',
      },
    ],
    languagesTitle: 'Languages',
    languagesText:
      'Dr. Akyürek advises in German and Turkish at native level and in fluent professional English.',
    languagesTbc: 'consultation languages',
    membershipTitle: 'Bar admission and regulation',
    membershipText:
      'Member of the Vienna Bar Association (Rechtsanwaltskammer Wien), governed by the Austrian Lawyers’ Act (RAO) and the Guidelines for the Practice of the Legal Profession (RL-BA).',
    cta: {
      title: 'Let’s discuss your plans',
      text: 'In our first meeting we clarify your goal, the legal route to it and the timeline.',
    },
  },

  contact: {
    meeting:
      'Outline your plans briefly. Submitting this form does not yet book a fixed slot; the office will reply to arrange a meeting at the office or by video call.',
    preview: 'Preview mode: you can test validation on this form. No enquiry is transmitted to the firm.',
    eyebrow: 'Contact',
    h1: 'Arrange a consultation',
    lead: 'In our first meeting we clarify your goal, the legal routes to Austria and the timeline. Everything you tell us is covered by legal professional secrecy.',
    deadlineHint: 'Has a decision been served on you with a deadline running? Then please call the office directly:',
    detailsTitle: 'Office details',
    formTitle: 'Send an enquiry',
    mapTitle: 'Directions',
  },

  form: {
    name: 'Full name',
    email: 'Email address',
    phone: 'Phone number',
    optional: 'optional',
    required: 'required',
    topic: 'Your matter',
    topicChoose: 'Please select a topic',
    topics: [
      { key: 'private', label: 'Residence without employment' },
      { key: 'family', label: 'Family reunification' },
      { key: 'rwr', label: 'Executives and specialists (Red-White-Red\u00a0Card, EU Blue Card, ICT)' },
      { key: 'business', label: 'Companies: establishment, postings, ongoing support' },
      { key: 'citizenship', label: 'Austrian citizenship and naturalisation' },
      { key: 'retention', label: 'Retention or confirmation of Austrian citizenship' },
      { key: 'permit', label: 'Renewal or change of a residence permit' },
      { key: 'delay', label: 'Long wait / delay complaint' },
      { key: 'appeal', label: 'Appeal against a decision' },
      { key: 'other', label: 'Other public-law enquiry' },
    ],
    topicPrefilledHint: 'Topic pre-selected based on the service you chose.',
    deliveryDate: 'Delivery date of a decision',
    deliveryDateHint: 'If you have received a written decision, the delivery date determines when the appeal window closes.',
    language: 'Consultation language',
    languages: ['German', 'English', 'Turkish'],
    message: 'What does your matter concern?',
    messageHint: 'A few sentences are enough. Please do not send documents yet; we will go through them at the meeting.',
    consent: 'Data protection',
    consentText:
      'I agree to the processing of my details in order to answer my enquiry. Full information is set out in the <a href="{privacy}">privacy policy</a>.',
    noMandate: 'Submitting an enquiry does not by itself establish a lawyer-client relationship.',
    submit: 'Send enquiry',
    errorSummary: 'Please complete or correct the highlighted fields.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address (for example name@example.com).',
      message: 'Please briefly describe what you need assistance with.',
      consent: 'Please confirm the privacy notice to proceed.',
    },
    unavailable:
      'The online form is currently inactive, so your message was not transmitted. Please contact the office by phone or email.',
    sending: 'Sending your enquiry …',
    success:
      'Thank you, your enquiry has been received and we will respond as soon as possible. If an appeal deadline is running, please also call the office.',
    sendError:
      'Your enquiry could not be transmitted. Please try again later or contact the office directly by phone or email.',
    honeypot: 'Please leave this field blank',
  },

  map: {
    title: 'Office location',
    preview: 'Gilded Jugendstil lettering reading “Köstlergasse 1 · Linke Wienzeile No 38” above the entrance to the office building',
    button: 'Load map (OpenStreetMap)',
    consentText: 'Clicking “Load map” connects to the OpenStreetMap Foundation and transmits technical connection data including your IP address.',
    openExternal: 'Open directly on OpenStreetMap',
    iframeTitle: 'Street map showing the office at Köstlergasse 1, 1060 Vienna',
  },

  imprint: {
    h1: 'Legal notice',
    intro:
      'Statutory disclosures pursuant to §\u00a05 of the Austrian E-Commerce Act (ECG), §\u00a014 of the Austrian Business Code (UGB) and §\u00a025 of the Austrian Media Act (MedienG).',
    rows: {
      owner: 'Media owner and service provider',
      address: 'Office address',
      legalForm: 'Legal form',
      seat: 'Registered seat',
      register: 'Company register number',
      registerCourt: 'Register court',
      vatId: 'VAT identification number',
      contact: 'Contact details',
      purpose: 'Corporate object',
      management: 'Managing director',
      shareholder: 'Shareholder',
      shareholderValue: 'Dr. Metin Akyürek (100%)',
      title: 'Professional title',
      titleValue: 'Rechtsanwalt (lawyer admitted in the Republic of Austria)',
      chamber: 'Competent bar association',
      rules: 'Applicable professional regulations',
      rulesValue:
        'Austrian Lawyers’ Act (RAO), Disciplinary Statute for Lawyers and Trainee Lawyers (DSt), Lawyers’ Tariff Act (RATG), Guidelines for the Practice of the Legal Profession (RL-BA 2015) and the European Lawyers’ Act (EIRAG). Authentic German texts are published free of charge in the <a href="https://www.ris.bka.gv.at" rel="noopener" hreflang="de">Federal Legal Information System (RIS)</a> and by the <a href="https://www.oerak.at" rel="noopener">Austrian Bar (ÖRAK)</a>.',
      insurance: 'Professional liability insurance (§\u00a021a RAO)',
      direction: 'Editorial purpose (§\u00a025\u00a0Abs\u00a04\u00a0MedienG)',
      directionValue:
        'Information about Akyürek Rechtsanwalts GmbH, its areas of legal practice and general topics of Austrian public law.',
    },
    disclaimerTitle: 'Disclaimer regarding website content',
    disclaimer:
      'All content on this website is provided for general informational purposes only and does not constitute legal advice for an individual case. Although the content has been compiled with great care, we give no warranty that it is complete or up to date. A lawyer-client relationship arises solely through express acceptance of engagement.',
    linksTitle: 'External links',
    links:
      'Responsibility for linked third-party websites rests exclusively with their respective operators. No unlawful content was apparent when the links were created.',
    creditsTitle: 'Image and typography credits',
    creditsPortrait: 'Portrait of Dr. Metin Akyürek',
    creditsFonts:
      'Typefaces: Source Serif 4 and Source Sans 3 (SIL Open Font License 1.1), self-hosted locally without external font requests.',
    creditsStock:
      'Architectural photographs from Wikimedia Commons under free licences, cropped and compressed for this website:',
  },

  privacy: {
    previewHosting:
      'Preview notice: this public draft is served via GitHub Pages, which receives technical connection data such as your IP address upon access. Entries typed into the preview form are not transmitted. The Cloudflare and Resend disclosures below describe the intended live production setup.',
    h1: 'Privacy policy',
    updated: 'As of December 2026',
    sections: [
      {
        title: '1. Data controller',
        paragraphs: [
          'The controller responsible for personal data processing on this website under the General Data Protection Regulation (GDPR) is Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Vienna, Austria (“we”). Full contact information appears in our <a href="/en/legal-notice/">legal notice</a>.',
        ],
      },
      {
        title: '2. Core principles and professional secrecy',
        paragraphs: [
          'We process personal data strictly in accordance with the EU GDPR and the Austrian Data Protection Act (DSG). In addition, all client communications are protected by statutory legal professional secrecy under §\u00a09 of the Austrian Lawyers’ Act (RAO).',
        ],
      },
      {
        title: '3. Cookies and analytics',
        paragraphs: [
          'At present this website sets no cookies and loads no analytics, tracking pixels or external font servers. Third-party servers are contacted only if you actively click to load the interactive street map.',
          'Cookies and analytics tools are planned for the future. Any that are not strictly necessary will be used only with your prior consent, which you can withdraw at any time (§\u00a0165(3) of the Austrian Telecommunications Act 2021 (TKG\u00a02021), Art\u00a06(1)(a) GDPR). Before they are introduced, this privacy policy will be updated to name the specific services.',
        ],
      },
      {
        title: '4. Web hosting and server log files',
        paragraphs: [
          'In live operation this website is hosted on Cloudflare Pages by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. To deliver pages reliably and defend against network attacks, Cloudflare processes essential connection metadata (IP address, timestamp, requested URL and browser headers).',
          'Processing rests on our legitimate interest in secure, resilient operation under Art\u00a06(1)(f) GDPR. Cloudflare holds active certification under the EU-US Data Privacy Framework (European Commission adequacy decision pursuant to Art\u00a045\u00a0GDPR).',
        ],
      },
      {
        title: '5. Enquiries by phone, email or contact form',
        paragraphs: [
          'When you contact us by phone, email or the enquiry form, we process the information you provide (name, contact details, selected topic and message) solely to handle and answer your request. The legal basis is taking steps prior to entering into a contract under Art\u00a06(1)(b) GDPR and, where special-category data is shared, establishing, exercising or defending legal claims under Art\u00a09(2)(f) GDPR.',
          'Form submissions are handled by a serverless function on Cloudflare and forwarded to our firm inbox via the email delivery processor Resend (Resend, Inc., USA) under Art\u00a028\u00a0GDPR. Form entries are not stored in any website database.',
          'Where no engagement follows, enquiry records are deleted once your query has been concluded, unless statutory retention duties apply.',
        ],
        tbc: 'data processing agreement and international transfer mechanism for Resend (USA)',
      },
      {
        title: '6. Client engagements',
        paragraphs: [
          'During a formal legal engagement we process personal data necessary to provide advice, representation and billing (Art\u00a06(1)(b) and (c) GDPR, Art\u00a09(2)(f) GDPR). Case files are retained in compliance with professional and tax-law retention rules (§\u00a012\u00a0RAO, §\u00a0132\u00a0BAO).',
        ],
      },
      {
        id: 'karte',
        title: '7. Two-click street map (OpenStreetMap)',
        paragraphs: [
          'Our home and contact pages offer an optional OpenStreetMap view protected by a two-click mechanism. Only when you click “Load map” does your browser connect to servers operated by the OpenStreetMap Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, United Kingdom, transmitting technical data including your IP address.',
          'Processing is based on your consent under Art\u00a06(1)(a) GDPR, which you can end at any time by reloading the page. Transfers to the United Kingdom are covered by a European Commission adequacy decision under Art\u00a045\u00a0GDPR. Details: <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">OpenStreetMap Foundation privacy policy</a>.',
        ],
      },
      {
        title: '8. Your data protection rights',
        paragraphs: [
          'Subject to statutory conditions, you hold the right of access (Art\u00a015\u00a0GDPR), rectification (Art\u00a016), erasure (Art\u00a017), restriction of processing (Art\u00a018), data portability (Art\u00a020) and objection (Art\u00a021), as well as the right to withdraw consent for the future at any time (Art\u00a07(3) GDPR). Please note that statutory legal professional secrecy may restrict some of these rights.',
          'You also have the right to lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde), Barichgasse 40–42, 1030 Vienna, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.',
        ],
      },
      {
        title: '9. Connection security',
        paragraphs: [
          'All pages of this website are served over encrypted HTTPS connections. Because standard unencrypted email can potentially be intercepted in transit, we are happy to arrange a secure transmission channel before you send sensitive documents.',
        ],
      },
    ],
  },
};
