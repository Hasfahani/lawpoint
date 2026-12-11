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
    appointment: 'Request a consultation',
    appointmentShort: 'Enquire',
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
    about: 'About',
    contact: 'Contact',
  },

  pages: {
    home: {
      title: 'Immigration & Citizenship Lawyer Vienna | Akyürek GmbH',
      description:
        'Lawyer in 1060 Vienna for residence permits, Red-White-Red\u00a0Card, family reunification and Austrian citizenship. Representation before MA\u00a035 and courts.',
    },
    about: {
      title: 'Dr. Metin Akyürek | Public & Immigration Lawyer in Vienna',
      description:
        'Austrian lawyer since 2013, former clerk at the Constitutional Court and university assistant in Salzburg. Residence and citizenship law in Vienna.',
    },
    contact: {
      title: 'Initial Consultation in Vienna | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Vienna. Request an initial consultation by phone, email or enquiry form. If an appeal deadline is running, please call directly.',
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
      eyebrow: 'Law firm in Vienna · 1060 Mariahilf',
      h1: 'Austrian residence permits and citizenship',
      lead: 'I review your application, follow up on delays at Vienna’s immigration authority (MA\u00a035) and represent you before the courts if you need to challenge a refusal.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Austrian lawyer since 2013 · former clerk at the Constitutional Court',
      },
      reassurance: {
        confidential: 'Protected by legal professional secrecy',
        languages: 'Advice in German, English and Turkish',
      },
      feeLink: 'What does a consultation cost?',
      portraitAlt: 'Dr. Metin Akyürek, Austrian lawyer in Vienna, wearing a navy jacket against a light background',
    },

    facts: {
      label: 'At a glance',
      items: [
        { value: 'Since 2013', label: 'independent lawyer in Vienna' },
        { value: 'VfGH', label: 'clerk at the Austrian Constitutional Court 2006–2008' },
        { value: 'Vienna Bar', label: 'member of the Vienna Bar Association' },
        { value: '3 languages', label: 'advice in German, English and Turkish' },
      ],
    },

    deadline: {
      title: 'Is an appeal deadline running?',
      text: 'Check the appeal instructions (Rechtsmittelbelehrung) at the end of your decision letter. When you call, please keep the envelope or proof of delivery to hand.',
      call: 'Call the office',
      more: 'Read about decisions and appeals',
    },

    situations: {
      eyebrow: 'Your situation',
      title: 'Which of these applies to you?',
      intro: 'Choose your situation to read more, or send a consultation request with the topic already filled in.',
      items: [
        {
          title: 'Received a refusal: what happens next?',
          text: 'You can challenge a negative decision before the administrative court. In most cases the appeal window is four weeks from formal delivery.',
          note: 'Keep the decision letter together with its postal envelope, as the date of service sets your legal deadline.',
          figure: { value: '4 weeks', label: 'usual appeal period from service' },
          featured: true,
          practice: 'fremdenrecht',
          anchor: 'beschwerde',
          topicKey: 'appeal',
          enquireLabel: 'Request a decision review',
          icon: 'letter',
        },
        {
          title: 'Applying for or renewing a residence permit',
          text: 'I check which permit category fits your plans and make sure your supporting documents meet MA\u00a035 requirements.',
          practice: 'fremdenrecht',
          anchor: 'aufenthaltstitel',
          topicKey: 'permit',
          enquireLabel: 'Enquire about residence permits',
          icon: 'permit',
        },
        {
          title: 'Bringing your family to Austria',
          text: 'Family reunification for relatives of Austrian citizens, EEA nationals and third-country nationals.',
          practice: 'fremdenrecht',
          anchor: 'familie',
          topicKey: 'family',
          enquireLabel: 'Enquire about family reunification',
          icon: 'family',
        },
        {
          title: 'Red-White-Red\u00a0Card and employers',
          text: 'Work and residence permits for skilled professionals, employer changes, company setup in Austria and staff postings.',
          practice: 'fremdenrecht',
          anchor: 'rot-weiss-rot-karte',
          topicKey: 'rwr',
          enquireLabel: 'Enquire for skilled workers & employers',
          icon: 'work',
        },
        {
          title: 'Citizenship and delayed MA\u00a035 applications',
          text: 'Eligibility reviews for naturalisation, guidance through MA\u00a035 proceedings and formal delay complaints.',
          practice: 'staatsbuergerschaft',
          anchor: 'saeumnis',
          topicKey: 'citizenship',
          enquireLabel: 'Enquire about Austrian citizenship',
          icon: 'citizenship',
        },
      ],
    },

    credentials: {
      title: 'Experience you can verify',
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
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">Article on the legal status of third-country family members</a> (in German), Zeitschrift für öffentliches Recht (ZÖR), 2007',
        },
        {
          year: 'since 2013',
          label: 'Independent lawyer',
          text: 'Austrian bar examination passed with distinction in 2012, independent practice in Vienna since 2013',
        },
      ],
      sourceNote: 'View full CV and publications',
    },

    process: {
      eyebrow: 'Working together',
      title: 'How your case moves forward',
      intro: 'From the first enquiry to representation, you always know where your case stands.',
      steps: [
        {
          title: 'Initial enquiry',
          text: 'Outline your matter briefly by phone, email or the enquiry form. Please mention straight away if an official deadline is running.',
        },
        {
          title: 'Document review',
          text: 'I examine official letters, decisions and draft filings to establish the exact deadline and identify any missing evidence.',
        },
        {
          title: 'Assessment and fees',
          text: 'You get a realistic view of your options and know in advance what the work will cost.',
        },
        {
          title: 'Representation',
          text: 'I prepare submissions, legal statements and court appeals, representing you before MA\u00a035, the BFA and the administrative courts.',
        },
      ],
      bringTitle: 'What to bring to our first meeting',
      bring: [
        'your passport and current Austrian residence card (if applicable)',
        'all letters and decisions from the authority, including the postal envelope so the delivery date can be verified',
        'available proof of income, lease or housing rights, and health insurance',
        'birth and marriage certificates together with any existing translations',
      ],
      bringNote: 'Missing a document? Come to the consultation anyway. We will work out together what can be submitted later.',
    },

    costs: {
      eyebrow: 'Fees',
      title: 'How legal fees are structured',
      intro: 'The initial consultation, further representation and government fees are itemised separately.',
      models: [
        {
          title: 'Fixed fee',
          text: 'An agreed flat amount for a clearly defined scope of work, such as preparing an application or filing an appeal.',
        },
        {
          title: 'Hourly rate',
          text: 'Billed by the time actually spent, at an hourly rate agreed in advance.',
        },
        {
          title: 'Statutory tariff',
          text: 'Calculated under the Austrian Lawyers’ Tariff Act (RATG) and the General Fee Criteria (AHK).',
        },
      ],
      fees: 'Government application charges and naturalisation fees are billed separately by the authorities. I will outline the expected official charges in advance.',
      firstMeeting:
        'Feel free to ask about the fee for an initial consultation when you get in touch. At that meeting we clarify your legal options and the expected cost of any further representation.',
      firstMeetingLabel: 'Initial consultation',
      tbcNote: 'fee models and cost of the initial consultation',
    },

    aboutCard: {
      facadeAlt: 'Gilded medallion of a woman’s head by Koloman Moser between golden palm fronds on the facade of the Otto Wagner building at Linke Wienzeile 38',
      cornerAlt: 'The Otto Wagner building on the corner of Linke Wienzeile and Köstlergasse, home of the firm',
    },

    about: {
      eyebrow: 'About',
      paragraphs: [
        'My years at the University of Salzburg and at Austria’s Constitutional Court continue to shape my legal work today. I approach every case from its statutory and constitutional foundations and represent clients from the first application through to administrative court proceedings.',
      ],
      link: 'More about my background',
      portraitAlt: 'Portrait of Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'How long do I have to appeal against a negative decision?',
        a: 'In most proceedings under the Settlement and Residence Act (NAG) and the Citizenship Act (StbG), the appeal period is four weeks from formal service of the decision (§\u00a07\u00a0Abs\u00a04\u00a0VwGVG). Certain procedures before the BFA carry shorter deadlines. Check the legal remedies section (Rechtsmittelbelehrung) at the end of your decision and seek advice promptly.',
      },
      {
        q: 'What can I do if MA\u00a035 has not decided after many months?',
        a: 'Austrian administrative authorities generally have six months to issue a decision (§\u00a073\u00a0AVG). Once six months have elapsed, you can lodge a formal delay complaint (Säumnisbeschwerde), which goes to the Vienna Administrative Court (§\u00a08\u00a0VwGVG). Because the complaint succeeds only where the authority is predominantly at fault for the delay, inspecting the case file first is advisable.',
      },
      {
        q: 'When should I apply to renew my residence permit?',
        a: 'You must file your renewal application before your current card expires, and no earlier than three months prior to expiry (§\u00a024\u00a0Abs\u00a01\u00a0NAG). Filing on time preserves your lawful residence in Austria while you wait for a decision. A late application is normally treated as a new first-time application.',
      },
      {
        q: 'Is a lawyer mandatory for an application at MA\u00a035?',
        a: 'No, you are allowed to apply in person without legal counsel. Engaging a lawyer is particularly valuable where an application has been refused, a strict deadline is running, your file has stalled for months, or complex questions arise around income thresholds, gaps in residence or administrative offences.',
      },
      {
        q: 'How can an Austrian employer hire a skilled professional from outside the EU?',
        a: 'In most cases through the Red-White-Red\u00a0Card. Eligibility is assessed by the Public Employment Service (AMS) using qualification, experience, language and salary criteria across categories such as shortage occupations, key workers and Austrian university graduates. I assist both employers and applicants throughout the admission process.',
      },
      {
        q: 'How will I know what legal representation costs?',
        a: 'We agree on the billing arrangement before I take any billable steps on your behalf. Wherever the scope of a procedure is clearly predictable, a fixed fee can be discussed. Official government charges apply separately.',
      },
    ],

    faqAside: {
      title: 'Can’t find your question?',
      text: 'Call the office or describe your situation briefly in the enquiry form. You will hear back about the next steps.',
    },

    location: {
      eyebrow: 'Office',
      title: 'Practice in 1060 Vienna',
      intro: 'Our office is in Otto Wagner’s building on the corner of Köstlergasse and Linke Wienzeile in Vienna’s 6th district, right by the Naschmarkt and a few minutes’ walk from Kettenbrückengasse underground station (U4). Meetings are arranged by appointment.',
      privacyNote: 'The street map loads only if you click to open it.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'immigration-and-residence-law',
      navLabel: 'Immigration & Residence',
      meta: {
        title: 'Immigration & Residence Lawyer Vienna | Dr. Metin Akyürek',
        description:
          'Residence permits, Red-White-Red\u00a0Card, family reunification and EU long-term residence: advice and representation before MA\u00a035, BFA and Austrian courts.',
      },
      eyebrow: 'Area of practice',
      h1: 'Immigration and residence law',
      lead: 'If you want to live or work in Austria, bring your family here or hire staff from abroad, I work out the right permit with you, prepare the file and represent you if a decision has to be challenged.',
      imageAlt: 'Corner tower of the Otto Wagner building at Linke Wienzeile 38 with gilded facade ornament against a blue sky',
      keyFactsTitle: 'Key statutory deadlines at a glance',
      keyFacts: [
        { term: 'Permit renewal (§\u00a024\u00a0Abs\u00a01\u00a0NAG)', detail: 'File before your current card expires, and at the earliest three months before expiry.' },
        { term: 'Authority decision period (§\u00a073\u00a0AVG)', detail: 'Six months as a general rule; after that a formal delay complaint may be filed.' },
        { term: 'Court appeal window (§\u00a07\u00a0Abs\u00a04\u00a0VwGVG)', detail: 'Usually four weeks from formal delivery; shorter windows apply in certain BFA cases.' },
        { term: 'EU long-term residence (§\u00a045\u00a0NAG)', detail: 'Available after five years of continuous settlement plus German at B1 level (Module 2).' },
      ],
      sections: [
        {
          id: 'aufenthaltstitel',
          title: 'Applying for and renewing a residence permit',
          paragraphs: [
            'The right Austrian residence permit depends on the purpose of your stay: skilled employment, family life, university studies or long-term settlement. In Vienna, Municipal Department 35 (MA\u00a035) handles applications under the Settlement and Residence Act (NAG).',
            'First-time applicants are generally required to file abroad at the competent Austrian embassy or consulate before entering Austria; filing inside Austria is permitted only under specific statutory exceptions. Renewal applications must always be submitted before your existing permit expires.',
          ],
          list: {
            intro: 'I assist you with:',
            items: [
              'identifying the permit category best suited to your personal or professional plans',
              'preparing complete first-time and renewal submissions',
              'changing your residence purpose, such as transitioning from a student permit to a Red-White-Red\u00a0Card',
              'moving to EU long-term residence (Daueraufenthalt EU), a permit without time limit, after five years of uninterrupted settlement',
            ],
          },
          topicKey: 'permit',
          enquireLabel: 'Request a consultation on residence permits',
        },
        {
          id: 'familie',
          title: 'Family reunification',
          paragraphs: [
            'Which legal regime governs family reunification depends on the sponsor living in Austria: an Austrian citizen, an EU/EEA national who has exercised free-movement rights, or a third-country national holding an Austrian residence permit.',
            'Applicants typically need to demonstrate regular, sufficient independent income, a legal entitlement to customary housing, comprehensive health insurance and, in many cases, basic German proficiency prior to entry. Certain permit categories are also subject to annual quotas.',
          ],
          note: 'The constitutional and EU-law status of third-country family members is also a focus of my academic work, including my <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">article in the Zeitschrift für öffentliches Recht (ZÖR)</a>, the Austrian public-law journal (in German).',
          topicKey: 'family',
          enquireLabel: 'Request a consultation on family reunification',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Red-White-Red\u00a0Card and skilled professionals',
          paragraphs: [
            'The Red-White-Red\u00a0Card grants qualified professionals from non-EU countries combined residence and work authorisation. Categories cover very highly qualified individuals, skilled workers in shortage occupations, other key workers, graduates of Austrian universities and regular workers (Stammmitarbeiter). Points and statutory salary thresholds are reviewed by the Public Employment Service (AMS).',
          ],
          list: {
            intro: 'Support for professionals and sponsoring employers:',
            items: [
              'assessing eligibility categories, points criteria and salary requirements before filing',
              'preparing and filing the application either via the employee or directly through the Austrian employer',
              'managing employer changes, permit renewals and the upgrade to the unrestricted Red-White-Red\u00a0Card plus',
            ],
          },
          topicKey: 'rwr',
          enquireLabel: 'Request a Red-White-Red\u00a0Card consultation',
        },
        {
          id: 'unternehmen',
          title: 'For businesses: establishing in Austria and posting staff',
          paragraphs: [
            'I advise international founders, executives and companies on setting up operations in Austria. That ranges from securing residence status for founders and managing directors to establishing Austrian branches and coordinating cross-border staff postings.',
          ],
          list: {
            items: [
              'residence permits for self-employed key workers and innovative start-up founders',
              'incorporating Austrian branch offices and subsidiaries',
              'cross-border posting notifications and work authorisations',
              'coordinated immigration filings for multiple relocating employees',
            ],
          },
          topicKey: 'business',
          enquireLabel: 'Send a corporate immigration enquiry',
        },
        {
          id: 'wartezeit',
          title: 'Still waiting for a decision from MA\u00a035?',
          paragraphs: [
            'When an application remains pending for months, I review your filing date, MA\u00a035 reference number and prior correspondence. I verify whether any document requests remain open, calculate when the statutory decision period expires and advise whether a formal delay complaint (Säumnisbeschwerde) is the right step.',
            'Are you waiting on a naturalisation file? See <a href="../austrian-citizenship/#saeumnis">delays and delay complaints in Austrian citizenship cases</a>.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Enquire about a delayed MA\u00a035 application',
        },
        {
          id: 'beschwerde',
          title: 'Received a decision: appeals and court remedies',
          paragraphs: [
            'Appeals against decisions issued by MA\u00a035 are heard by the Vienna Administrative Court (Verwaltungsgericht Wien), whereas appeals against decisions of the Federal Office for Immigration and Asylum (BFA) go to the Federal Administrative Court (BVwG). Further remedies may lie before the Supreme Administrative Court (VwGH) and the Constitutional Court (VfGH).',
            'Most administrative appeals must be filed within four weeks of service, though certain BFA decisions carry shorter deadlines. Always keep the envelope and any postal collection slip: where a registered letter is deposited at the post office, the appeal period generally starts on the first day it is available for collection.',
            'Where a return decision is at stake, balancing private and family life in Austria under Article 8 of the European Convention on Human Rights is often decisive and requires careful factual and legal presentation.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Have your decision reviewed now',
        },
      ],
      faq: [
        {
          q: 'Can I switch employers while holding a Red-White-Red\u00a0Card?',
          a: 'A standard Red-White-Red\u00a0Card ties you to a specific employer for the first two years. Moving to a new company generally requires a fresh admission approval before you begin working in the new role, so have the transition reviewed before resigning.',
        },
        {
          q: 'How much income is required for family reunification?',
          a: 'You must demonstrate regular, independent income high enough to ensure no reliance on social assistance (§\u00a011\u00a0Abs\u00a05\u00a0NAG). The benchmarks are the annually adjusted reference rates under §\u00a0293\u00a0ASVG (Ausgleichszulagenrichtsätze), raised by regular commitments such as rent, loan repayments and maintenance obligations. An amount equal to the value of free board and lodging (freie Station, §\u00a0292\u00a0Abs\u00a03\u00a0ASVG) is disregarded.',
        },
        {
          q: 'What does EU long-term residence (Daueraufenthalt EU) offer?',
          a: 'It grants third-country nationals an unlimited right to reside and work in Austria after five years of uninterrupted eligible settlement, provided Module 2 of the Integration Agreement (German at level B1) is fulfilled. Only the physical card is renewed every five years.',
        },
        {
          q: 'What if my residence card has already expired?',
          a: 'An application lodged after expiry is treated by law as a first-time application (§\u00a024\u00a0Abs\u00a01\u00a0NAG) unless an unforeseen or unavoidable event prevented timely filing. Seek legal advice immediately, because strict deadlines apply to requests for reinstatement.',
        },
      ],
      cta: {
        title: 'Preparing an application or holding a recent decision?',
        text: 'Send a brief summary of your situation. I will let you know which legal steps make sense right now.',
      },
    },

    staatsbuergerschaft: {
      slug: 'austrian-citizenship',
      navLabel: 'Citizenship',
      meta: {
        title: 'Austrian Citizenship Lawyer Vienna | Dr. Metin Akyürek',
        description:
          'Naturalisation in Vienna: eligibility check, MA\u00a035 procedure, delay complaints (Säumnisbeschwerde) and appeals to the Vienna Administrative Court.',
      },
      eyebrow: 'Area of practice',
      h1: 'Austrian citizenship and naturalisation in Vienna',
      lead: 'I check whether you meet every statutory requirement before you apply, guide you through MA\u00a035 scrutiny, and represent you before the Vienna Administrative Court if your file stalls or is refused.',
      imageAlt: 'Vienna City Hall with its central tower against a blue sky',
      keyFactsTitle: 'Key rules in Austrian citizenship cases',
      keyFacts: [
        { term: 'Residence period (§§\u00a010, 11a StbG)', detail: 'Standard route: ten years (five settled); six years for qualifying spouses, EEA citizens or strong integration.' },
        { term: 'Income calculation (§\u00a010\u00a0Abs\u00a01\u00a0Z\u00a07\u00a0StbG)', detail: 'Assessed across 36 months within the six years immediately preceding the application.' },
        { term: 'Statutory decision time (§\u00a073\u00a0AVG)', detail: 'Six months from application; a delay complaint to the court can be assessed thereafter.' },
        { term: 'Retaining citizenship (§\u00a028\u00a0StbG)', detail: 'Written approval must be obtained before voluntarily acquiring another nationality.' },
      ],
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Requirements for naturalisation',
          paragraphs: [
            'The most common route to Austrian citizenship requires ten years of lawful and uninterrupted residence in Austria, including at least five years with a residence permit that allows settlement (Niederlassung). Reduced six-year residence routes exist under the Citizenship Act (StbG), including for spouses of Austrian citizens, EEA citizens and applicants demonstrating exceptional personal or professional integration.',
          ],
          list: {
            intro: 'Across routes, applicants generally need to demonstrate:',
            items: [
              'secure, independent means of subsistence over the statutory calculation period, without relying on social assistance',
              'German proficiency (normally level B1, or B2 on certain six-year routes) and passing the Austrian citizenship exam',
              'a clean record free of disqualifying criminal convictions or serious administrative penalties',
              'renunciation of their previous nationality following formal assurance of Austrian citizenship, unless an exception applies',
            ],
          },
          note: 'Victims of persecution by the Nazi regime and their direct descendants can acquire citizenship through a separate, fee-exempt notification procedure (§\u00a058c StbG) while keeping their existing nationality.',
          topicKey: 'citizenship',
          enquireLabel: 'Request a citizenship eligibility check',
        },
        {
          id: 'ablauf',
          title: 'The MA\u00a035 procedure',
          paragraphs: [
            'In Vienna, MA\u00a035 handles citizenship applications. Once an application has been lodged, the authority checks every period of residence, the income calculation and criminal-record information from several agencies. Incomplete paperwork or miscalculated income averages frequently add many months to processing times.',
          ],
          list: {
            intro: 'How I support your application:',
            items: [
              'auditing your complete residence history, 36-month income window and administrative record prior to filing',
              'structuring documents and clarifying apostille, legalisation and certified-translation requirements',
              'drafting formal legal replies when MA\u00a035 raises objections (right to be heard / Parteiengehör)',
              'guiding you through the assurance stage (Zusicherung) and proof of release from your prior citizenship',
            ],
          },
          topicKey: 'citizenship',
          enquireLabel: 'Request a consultation on an MA\u00a035 citizenship file',
        },
        {
          id: 'saeumnis',
          title: 'When naturalisation stalls: delay complaints (Säumnisbeschwerde)',
          paragraphs: [
            'Under §\u00a073\u00a0AVG, the authority is required to decide on a citizenship application within six months. Where no decision is issued, applicants may lodge a formal delay complaint (Säumnisbeschwerde) with the Vienna Administrative Court (§\u00a08\u00a0VwGVG). Filed at MA\u00a035, it gives the authority a final three-month window to issue its decision before jurisdiction transfers directly to the court.',
            'For a delay complaint to succeed, the delay must be predominantly the authority’s responsibility, not the result of documents missing from the applicant. Where possible, I inspect the official case file beforehand to verify that your application is ready for decision.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Have a citizenship delay complaint assessed',
        },
        {
          id: 'beschwerde',
          title: 'Refusal of citizenship: administrative court appeal',
          paragraphs: [
            'If MA\u00a035 refuses your application, you have four weeks from service of the decision to lodge an appeal with the Vienna Administrative Court. Subsequent review may be sought before the Supreme Administrative Court (VwGH) and, on constitutional grounds, the Constitutional Court (VfGH).',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Challenge a negative citizenship decision',
        },
        {
          id: 'feststellung',
          title: 'Retaining and confirming Austrian citizenship',
          paragraphs: [
            'Voluntarily acquiring a foreign nationality normally triggers automatic loss of Austrian citizenship unless written permission to retain it (Beibehaltung) was granted beforehand (§§\u00a027 and 28\u00a0StbG). Where an individual’s citizenship status is uncertain, the authority determines it through formal declaratory proceedings.',
            'I represent clients both in retention applications prior to foreign naturalisation and in declaratory citizenship proceedings.',
          ],
          topicKey: 'retention',
          enquireLabel: 'Enquire about citizenship retention or confirmation',
        },
      ],
      faq: [
        {
          q: 'How long does a citizenship application take in Vienna?',
          a: 'Although the statutory decision period is six months (§\u00a073\u00a0AVG), citizenship proceedings in Vienna regularly take longer in practice, particularly if follow-up documents are requested. Submitting a thoroughly audited, complete dossier from day one is the most effective way to prevent avoidable delay.',
        },
        {
          q: 'What official fees apply to naturalisation?',
          a: 'Both federal fees and Vienna provincial charges apply, varying according to the statutory provision under which citizenship is granted. Certificate, apostille and certified translation costs also arise. I go through the current fee rates with you at our first meeting.',
        },
        {
          q: 'Do I have to give up my current citizenship?',
          a: 'As a general principle, Austrian law restricts dual citizenship upon naturalisation. MA\u00a035 first issues a conditional assurance (Zusicherung), which typically gives you two years to document your release from your previous nationality. Statutory exceptions exist where release is legally impossible or unreasonable, as well as for §\u00a058c StbG declarations.',
        },
        {
          q: 'When does a delay complaint (Säumnisbeschwerde) make sense?',
          a: 'Once six months have passed since your application reached MA\u00a035 without a decision. Whether filing immediately helps your case depends on whether all required documents are already on file.',
        },
      ],
      cta: {
        title: 'Planning to apply for citizenship or waiting on MA\u00a035?',
        text: 'I review your documents and give you a reliable assessment of your next steps.',
      },
    },
  },

  about: {
    eyebrow: 'About',
    h1: 'Dr. Metin Akyürek',
    lead: 'Austrian lawyer in Vienna focusing on immigration, residence and citizenship law.',
    portraitAlt: 'Dr. Metin Akyürek, lawyer in Vienna, smiling in a navy jacket',
    intro: [
      'I have practised as an independent lawyer in Vienna since 2013 and have run my practice as Akyürek Rechtsanwalts GmbH since 2026. My work centres on Austrian public law, in particular residence rights and Austrian citizenship.',
      'Before my admission to the bar, I served as a university assistant in the Department of Public Law at the University of Salzburg and as a clerk (Schriftführer) at Austria’s Constitutional Court in Vienna. My time at the Constitutional Court showed me first-hand how authorities and the highest courts assess public-law cases. I bring that insight to every case today.',
      'I also advise international companies, founders and employers on business establishment in Austria and work-residence permits for key personnel.',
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
    principlesTitle: 'How I work',
    principles: [
      {
        title: 'An honest assessment',
        text: 'You know where your case stands, which deadlines apply and what legal fees to expect before decisions are made.',
      },
      {
        title: 'Public-law rigour',
        text: 'I verify service dates, documentary evidence and administrative reasoning closely, because procedural details often decide outcomes.',
      },
      {
        title: 'Plain language',
        text: 'I explain each legal step without jargon, so you can follow every decision.',
      },
    ],
    languagesTitle: 'Languages',
    languagesText:
      'I advise in German and Turkish at native level and in fluent professional English.',
    languagesTbc: 'consultation languages',
    membershipTitle: 'Bar admission and regulation',
    membershipText:
      'Member of the Vienna Bar Association (Rechtsanwaltskammer Wien), governed by the Austrian Lawyers’ Act (RAO) and the Guidelines for the Practice of the Legal Profession (RL-BA).',
    cta: {
      title: 'Let’s discuss your case',
      text: 'In the initial consultation we look at your situation and agree on the concrete next steps.',
    },
  },

  contact: {
    meeting:
      'Describe your situation briefly and feel free to ask about the fee for an initial consultation. Submitting this form does not yet book a fixed slot; our office will reply promptly to arrange an appointment.',
    preview: 'Preview mode: you can test validation on this form. No enquiry is transmitted to the firm.',
    eyebrow: 'Contact',
    h1: 'Your initial consultation in Vienna',
    lead: 'At our first meeting we assess where your case stands, check which documents are still needed and define your next steps.',
    deadlineHint: 'Has a decision already been served with an appeal deadline running? Please call the office directly:',
    detailsTitle: 'Office details',
    formTitle: 'Request a consultation',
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
      { key: 'permit', label: 'Residence permit (first application or renewal)' },
      { key: 'family', label: 'Family reunification' },
      { key: 'rwr', label: 'Red-White-Red\u00a0Card and skilled workers' },
      { key: 'business', label: 'Businesses, setting up in Austria and posting staff' },
      { key: 'citizenship', label: 'Austrian citizenship and naturalisation' },
      { key: 'delay', label: 'Long wait / delay complaint (MA\u00a035)' },
      { key: 'appeal', label: 'Appeal against a negative decision' },
      { key: 'retention', label: 'Retention or confirmation of Austrian citizenship' },
      { key: 'other', label: 'Other public-law enquiry' },
    ],
    topicPrefilledHint: 'Topic pre-selected based on the service you chose.',
    deliveryDate: 'Delivery date of the decision',
    deliveryDateHint: 'If you have received a written decision, the delivery date determines when the appeal window closes.',
    language: 'Consultation language',
    languages: ['German', 'English', 'Turkish'],
    message: 'How can I help you?',
    messageHint: 'A few sentences are enough. Please note any running deadline and bring your documents to the meeting itself.',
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
