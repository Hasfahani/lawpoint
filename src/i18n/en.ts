import type { Dict } from './types';

/**
 * English (international / British spelling).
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
    appointment: 'Book an appointment',
    appointmentShort: 'Appointment',
    writeEmail: 'Send an email',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    onThisPage: 'On this page',
    faqTitle: 'Frequently asked questions',
    faqEyebrow: 'Questions and answers',
    faqNote:
      'As of December 2026. These answers are general information and do not replace advice on your individual case.',
    demoBanner:
      'Demo version: this website is a non-public draft. Details marked “ZU BESTÄTIGEN” (to be confirmed) are still being checked.',
    tbc: 'ZU BESTÄTIGEN',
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
    noTracking: 'This website uses no cookies and no tracking.',
    registerLink: 'Company register entry',
    byAppointment: 'Appointments by arrangement',
    toBeAdded: 'to be added',
    backToTop: 'Back to top',
  },

  nav: {
    about: 'About',
    contact: 'Contact',
  },

  pages: {
    home: {
      title: 'Immigration & Citizenship Lawyer Vienna | Dr. Akyürek',
      description:
        'Lawyer in Vienna: residence permits, Red-White-Red Card, family reunification and citizenship – advice and representation before authorities and courts.',
    },
    about: {
      title: 'Dr. Metin Akyürek – Lawyer in Vienna',
      description:
        'Lawyer since 2013, formerly a clerk at Austria’s Constitutional Court and a university assistant in Salzburg. Focus: immigration and citizenship law.',
    },
    contact: {
      title: 'Contact & Appointments – Lawyer in Vienna | Dr. Akyürek',
      description:
        'Köstlergasse 1/23, 1060 Vienna. Book an appointment by phone, email or via the contact form. If a deadline is running, please call.',
    },
    imprint: {
      title: 'Legal Notice | Akyürek Rechtsanwalts GmbH',
      description:
        'Legal notice and disclosure of Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Vienna, under Austrian law (§ 5 ECG, § 14 UGB, § 25 MedienG).',
    },
    privacy: {
      title: 'Privacy Policy | Akyürek Rechtsanwalts GmbH',
      description:
        'How Akyürek Rechtsanwalts GmbH processes personal data: no cookies, no tracking, map only after a click. Your rights under the GDPR.',
    },
    notFound: {
      title: 'Page not found | Dr. Metin Akyürek',
      description: 'The requested page does not exist.',
      h1: 'This page does not exist',
      text: 'The address may have changed. You will find all content via the home page.',
      back: 'Go to the home page',
    },
  },

  brand: {
    name: 'Dr. Metin Akyürek',
    tagline: 'Lawyer in Vienna',
  },

  home: {
    hero: {
      eyebrow: 'Immigration and citizenship law in Vienna',
      h1: 'Clarity on your residence in Austria',
      lead: 'I support you with residence permits, family reunification and naturalisation – from the first assessment to representation before Vienna’s immigration authority (MA 35), the Federal Office for Immigration and Asylum (BFA) and the administrative courts.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Lawyer since 2013, formerly at the Constitutional Court',
      },
      reassurance: {
        confidential: 'Confidential – bound by professional secrecy',
        response: 'Reply as soon as possible',
        responseTbc: 'reply time, e.g. “within one working day”',
        languages: 'Advice in German and English',
        languagesTbc: 'further languages',
      },
      portraitAlt: 'Dr. Metin Akyürek, lawyer, in a navy jacket against a light background',
    },

    deadline: {
      title: 'Deadline running?',
      text: 'An appeal against a decision usually has to be filed within four weeks of service, before the BFA sometimes less. Feel free to call me – together we will clarify which deadline applies to you.',
      call: 'Call',
      more: 'More on decisions and appeals',
    },

    situations: {
      eyebrow: 'Areas of practice',
      title: 'How I can help',
      intro: 'Choose the situation closest to yours.',
      items: [
        {
          title: 'You received a decision\u00a0– what now?',
          text: 'You can appeal against a negative decision to the administrative court. The deadline is usually four weeks from service.',
          note: 'Keep the decision together with its envelope – the date of service determines the deadline.',
          featured: true,
          practice: 'fremdenrecht',
          anchor: 'beschwerde',
          icon: 'letter',
        },
        {
          title: 'Applying for or renewing a residence permit',
          text: 'First application, renewal or change of purpose – fully prepared and filed on time.',
          practice: 'fremdenrecht',
          anchor: 'aufenthaltstitel',
          icon: 'permit',
        },
        {
          title: 'Bringing your family to Austria',
          text: 'Family reunification with Austrian citizens, EEA citizens and third-country nationals.',
          practice: 'fremdenrecht',
          anchor: 'familie',
          icon: 'family',
        },
        {
          title: 'Red-White-Red Card and businesses',
          text: 'For skilled workers and employers: admission, changing employer, setting up in Austria and posting staff.',
          practice: 'fremdenrecht',
          anchor: 'rot-weiss-rot-karte',
          icon: 'work',
        },
        {
          title: 'Naturalisation – when MA 35 does not decide',
          text: 'Citizenship applications, long processing times and complaints about delay.',
          practice: 'staatsbuergerschaft',
          anchor: 'saeumnis',
          icon: 'citizenship',
        },
      ],
    },

    credentials: {
      eyebrow: 'Background',
      title: 'Experience you can verify',
      intro:
        'Immigration and citizenship law is public law. My path to it led through university and the Constitutional Court.',
      items: [
        {
          label: 'Constitutional Court',
          text: 'Clerk (Schriftführer) at Austria’s Constitutional Court, 2006 to 2008',
        },
        {
          label: 'University of Salzburg',
          text: 'Doctorate in law in 2003, then university assistant in public law',
        },
        {
          label: 'Publication',
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">Article on the legal status of third-country family members</a> (in German), Journal of Public Law (ZÖR), 2007',
        },
        {
          label: 'Lawyer',
          text: 'Bar examination passed with distinction in 2012, independent lawyer since 2013',
        },
      ],
      sourceNote: 'Full background and publications',
    },

    process: {
      eyebrow: 'Process',
      title: 'How we work together',
      intro: 'Four steps – so you always know where your case stands.',
      steps: [
        {
          title: 'Enquiry',
          text: 'Describe your situation by phone, email or via the contact form. Please tell me straight away if a deadline is running.',
        },
        {
          title: 'Review of your documents',
          text: 'I look at decisions, applications and letters from the authority and establish which deadline applies and what is missing.',
        },
        {
          title: 'Assessment and costs',
          text: 'You receive a clear assessment of your options and know in advance what costs to expect.',
        },
        {
          title: 'Representation',
          text: 'I file applications, draft statements and appeals, and represent you before the authority and the administrative court.',
        },
      ],
      bringTitle: 'What to bring to the first meeting',
      bring: [
        'passport and current residence permit',
        'all letters and decisions from the authority – including the envelope, because the date of service determines the deadline',
        'proof of income, accommodation and health insurance, if available',
        'birth and marriage certificates with translations',
      ],
      bringNote: 'Something missing? Come anyway – we will work out together what still needs to be submitted.',
    },

    costs: {
      eyebrow: 'Costs',
      title: 'Costs – transparent from the start',
      intro: 'Before I start working for you, we agree how fees are charged. Three models are common:',
      models: [
        {
          title: 'Fixed fee',
          text: 'An agreed fixed amount for a clearly defined task, such as an application or an appeal.',
        },
        {
          title: 'Hourly fee',
          text: 'Charged by the actual time spent, at an hourly rate agreed in advance.',
        },
        {
          title: 'Statutory tariff',
          text: 'Charged under the Austrian Lawyers’ Tariff Act (RATG) and the General Fee Criteria (AHK).',
        },
      ],
      fees: 'Fees and charges of the authorities – for example for applications or for the grant of citizenship – are added separately. I will tell you about them in advance.',
      firstMeeting: 'In the first meeting we clarify your situation, the next steps and the expected costs.',
      tbcNote: 'fee models and cost of the first meeting',
    },

    about: {
      eyebrow: 'About',
      title: 'Dr. Metin Akyürek',
      paragraphs: [
        'University and the Constitutional Court still shape my work: I approach every procedure from the law and the constitution – and explain it so that you can stand behind every decision.',
      ],
      link: 'More about my background',
      portraitAlt: 'Portrait of Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'How long do I have to appeal against a decision?',
        a: 'In most procedures under the Settlement and Residence Act (NAG) and the Citizenship Act (StbG), the deadline for an appeal is four weeks from service of the decision (§ 7 Abs 4 VwGVG). In some procedures before the BFA it is shorter. The deadline is stated in the instructions on legal remedies at the end of the decision. Please get in touch as soon as possible after you receive it.',
      },
      {
        q: 'What can I do if MA 35 does not decide on my application?',
        a: 'As a rule, the authority must decide within six months (§ 73 AVG). Once that period has passed, you can file a complaint about the delay (Säumnisbeschwerde) with the Vienna Administrative Court (§ 8 VwGVG). It will be dismissed if the delay is not mainly the authority’s fault – so it is worth looking at the file closely first.',
      },
      {
        q: 'When do I have to renew my residence permit?',
        a: 'The renewal application must be filed before the permit expires, at the earliest three months before (§ 24 Abs 1 NAG). If you apply in time, you remain lawfully in Austria until the decision. A late application is generally treated as a first application – with considerably stricter requirements.',
      },
      {
        q: 'Do I need a lawyer for an application to MA 35?',
        a: 'No, representation by a lawyer is not required. It makes sense above all if an application has already been refused, a deadline is running, the procedure is taking unusually long or the legal situation is unclear – for example after interruptions of your residence or previous convictions.',
      },
      {
        q: 'Can a company hire a skilled worker from a non-EU country?',
        a: 'Yes, usually through the Red-White-Red Card. Different criteria apply depending on qualification, for example for skilled workers in shortage occupations or other key workers; the Public Employment Service (AMS) checks them. I support employers in preparing the application and companies in setting up in Austria.',
      },
      {
        q: 'How much does advice cost?',
        a: 'That depends on the scope of your matter. We discuss the costs before I start work. A fixed fee is possible for clearly defined tasks. Fees charged by the authorities are added separately.',
      },
    ],

    location: {
      eyebrow: 'Contact',
      title: 'Office in Vienna’s 6th district',
      intro: 'The office is close to the Naschmarkt. Appointments by arrangement.',
      privacyNote: 'This website uses no cookies and no tracking. The map is only loaded if you choose to.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'immigration-and-residence-law',
      navLabel: 'Immigration & Residence',
      meta: {
        title: 'Immigration & Residence Law Vienna | Dr. Metin Akyürek',
        description:
          'Residence permits, Red-White-Red Card, family reunification and EU long-term residence: advice and representation before Vienna’s authorities and courts.',
      },
      eyebrow: 'Area of practice',
      h1: 'Immigration and Residence Law',
      lead: 'Whether a first application, a renewal or an appeal: I advise and represent you in procedures under the Settlement and Residence Act (NAG) and the Aliens Police Act (FPG) – before Vienna’s immigration authority MA 35, the Federal Office for Immigration and Asylum (BFA) and the administrative courts.',
      sections: [
        {
          id: 'aufenthaltstitel',
          title: 'Applying for and renewing a residence permit',
          paragraphs: [
            'Which residence permit is right for you depends on the purpose of your stay: work, family, education or a permanent life in Austria. In Vienna, MA 35 is responsible for procedures under the NAG.',
            'First applications must generally be filed before entry, at the Austrian embassy or consulate abroad; an application inside Austria is permitted only in certain cases. Renewal applications must be filed before the permit expires, at the earliest three months before.',
          ],
          list: {
            intro: 'I support you with',
            items: [
              'choosing the right residence permit',
              'first and renewal applications with complete documents',
              'changes of purpose, for example from student to Red-White-Red Card',
              'EU long-term residence after five years of uninterrupted settlement',
            ],
          },
        },
        {
          id: 'familie',
          title: 'Family reunification',
          paragraphs: [
            'Which rules apply depends on whom your family is joining: an Austrian citizen, an EEA citizen exercising the right of free movement, or a third-country national with a residence permit.',
            'Typical requirements are sufficient fixed and regular income, accommodation of a customary standard, health insurance and often German language skills before entry. For some permits a quota also applies.',
          ],
          note: 'The legal status of third-country family members is also a subject of my academic work – including an <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener" hreflang="de">article in the Journal of Public Law</a> (in German).',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Red-White-Red Card and skilled workers',
          paragraphs: [
            'The Red-White-Red Card allows qualified third-country nationals to work in Austria. Categories include very highly qualified workers, skilled workers in shortage occupations, other key workers, graduates of Austrian universities and regular workers. Most categories use a points system; the Public Employment Service (AMS) checks the criteria.',
          ],
          list: {
            intro: 'I support you with',
            items: [
              'checking which category matches your qualification',
              'the application, filed by you or by your future employer',
              'changing employer, renewal and the move to the Red-White-Red Card plus',
            ],
          },
        },
        {
          id: 'unternehmen',
          title: 'For businesses: setting up in Austria and posting staff',
          paragraphs: [
            'I advise foreign entrepreneurs on setting up in Austria: from the right residence status for founders and managers to establishing a branch and posting employees.',
          ],
          list: {
            items: [
              'residence permits for self-employed key workers and start-up founders',
              'establishing branches in Austria',
              'posting of workers and cross-border employment',
              'coordinated applications for several employees',
            ],
          },
        },
        {
          id: 'beschwerde',
          title: 'Received a decision? Appeals and legal remedies',
          paragraphs: [
            'Appeals against decisions of MA 35 are decided by the Vienna Administrative Court; appeals against decisions of the BFA by the Federal Administrative Court. After that, the Supreme Administrative Court or the Constitutional Court can be called upon.',
            'The deadline for an appeal is usually four weeks, and shorter in some procedures before the BFA. Keep the envelope: the date of service determines the deadline. If the letter was deposited at the post office, the deadline usually starts on the first day it could be collected.',
            'If a return decision is threatened, the balancing of interests under Article 8 of the European Convention on Human Rights often matters: your private and family life in Austria must be taken into account.',
          ],
        },
      ],
      faq: [
        {
          q: 'Can I change employer with a Red-White-Red Card?',
          a: 'The Red-White-Red Card is tied to a specific employer. A change is possible but usually requires a new admission before you start with the new employer. So clarify the change before you hand in your notice.',
        },
        {
          q: 'What income do I need for family reunification?',
          a: 'You need fixed and regular income of your own that rules out a financial burden on public funds (§ 11 Abs 5 NAG). The benchmark is the reference rates under § 293 ASVG, which are adjusted every year. Rent, loan repayments and maintenance obligations increase the amount you have to prove.',
        },
        {
          q: 'What is EU long-term residence?',
          a: 'A permanent right of residence for third-country nationals who have been settled in Austria without interruption for the last five years and meet the other requirements – in particular German at level B1 (module 2 of the Integration Agreement). The card itself is renewed every five years; the right of residence remains.',
        },
        {
          q: 'When do I have to renew my residence permit?',
          a: 'Before it expires, at the earliest three months before (§ 24 Abs 1 NAG). You remain lawfully in Austria until the decision. A late application is generally treated as a first application.',
        },
      ],
      cta: {
        title: 'A deadline is running or an application is due?',
        text: 'Briefly describe your situation. I will tell you which steps make sense now.',
      },
    },

    staatsbuergerschaft: {
      slug: 'austrian-citizenship',
      navLabel: 'Citizenship',
      meta: {
        title: 'Austrian Citizenship Lawyer Vienna | Dr. Metin Akyürek',
        description:
          'Naturalisation in Vienna: your application, the MA 35 procedure, complaints about delays and appeals to the Vienna Administrative Court.',
      },
      eyebrow: 'Area of practice',
      h1: 'Austrian Citizenship and Naturalisation in Vienna',
      lead: 'For many people, naturalisation is the last step of a long journey. I advise you on the requirements, accompany your procedure at MA 35 and represent you if it stalls or your application is refused.',
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Requirements for naturalisation',
          paragraphs: [
            'The Citizenship Act (StbG) generally requires ten years of lawful and uninterrupted residence, at least five of them with a settlement permit. In certain cases naturalisation is possible after six years, for example in cases of sustained personal integration or for spouses of Austrian citizens.',
          ],
          list: {
            intro: 'You must also prove, among other things:',
            items: [
              'secure means of subsistence over the period set by law',
              'German language skills (usually level B1) and basic knowledge of Austria (citizenship test)',
              'no relevant criminal convictions and no serious administrative offences',
              'as a rule, renunciation of your previous nationality',
            ],
          },
          note: 'A separate, simplified procedure applies to descendants of people persecuted by the Nazi regime (§ 58c StbG).',
        },
        {
          id: 'ablauf',
          title: 'The procedure at MA 35',
          paragraphs: [
            'In Vienna, MA 35 is responsible for citizenship procedures. After you apply, the authority reviews your documents, obtains information from other authorities and usually invites you to a personal appointment. Missing documents prolong the procedure.',
          ],
          list: {
            intro: 'I support you with',
            items: [
              'checking before you apply whether all requirements are met for the entire period',
              'compiling and translating the documents',
              'written statements if the authority raises concerns (right to be heard)',
              'the assurance of citizenship and proof that you have given up your previous nationality',
            ],
          },
        },
        {
          id: 'saeumnis',
          title: 'When the procedure takes too long: complaint about delay',
          paragraphs: [
            'As a rule, the authority must decide on your application within six months (§ 73 AVG). If it does not, a complaint about the delay (Säumnisbeschwerde) can be filed with the Vienna Administrative Court (§ 8 VwGVG). It is filed with MA 35; the authority then has three more months to issue the decision, otherwise the court decides.',
            'A complaint about delay is not automatic: it is dismissed if the delay is not mainly the authority’s fault – for example because documents were missing. That is why I first check the status of your procedure, where possible by inspecting the file.',
          ],
        },
        {
          id: 'beschwerde',
          title: 'Negative decision: appeal to the administrative court',
          paragraphs: [
            'If your application is refused, you can appeal to the Vienna Administrative Court within four weeks of service. After that, the Supreme Administrative Court or – if constitutionally guaranteed rights have been violated – the Constitutional Court can be called upon.',
          ],
        },
        {
          id: 'feststellung',
          title: 'Loss of citizenship and declaratory proceedings',
          paragraphs: [
            'Anyone who acquires a foreign nationality on application generally loses Austrian citizenship unless they were granted permission to retain it beforehand (§§ 27 and 28 StbG). If there is doubt as to whether someone is an Austrian citizen, the authority clarifies this in declaratory proceedings.',
            'I represent you in declaratory proceedings and in applications to retain Austrian citizenship.',
          ],
        },
      ],
      faq: [
        {
          q: 'How long does a citizenship procedure take in Vienna?',
          a: 'By law, a decision is generally due within six months. In practice a procedure can take longer, especially if documents have to be submitted later. A complete application is therefore the most important contribution to a swift procedure.',
        },
        {
          q: 'How much does naturalisation cost?',
          a: 'There are federal fees and provincial administrative charges, the amount of which depends on the legal basis for the grant. Costs for certificates and translations come on top. MA 35 will tell you the current amounts; I include them in my cost estimate.',
        },
        {
          q: 'Do I have to give up my previous nationality?',
          a: 'As a rule, yes. The authority first gives you an assurance of citizenship; you then prove that you have given up your previous nationality. Exceptions apply, for example, if renunciation is impossible or unreasonable, and for descendants of victims of Nazi persecution.',
        },
        {
          q: 'When can I file a complaint about delay?',
          a: 'As a rule, if no decision has been made six months after your application was received. Whether it makes sense in your case depends on why the procedure has stalled.',
        },
      ],
      cta: {
        title: 'Your procedure has stalled or you are planning to apply?',
        text: 'I review your documents and tell you where you stand and what to do next.',
      },
    },
  },

  about: {
    eyebrow: 'About',
    h1: 'Dr. Metin Akyürek',
    lead: 'Lawyer in Vienna focusing on immigration, residence and citizenship law.',
    portraitAlt: 'Dr. Metin Akyürek, lawyer, smiling, in a navy jacket',
    intro: [
      'I have been an independent lawyer since 2013. My focus is administrative and public commercial law, immigration and residence law, citizenship law and European law.',
      'Before becoming a lawyer, I was a university assistant at the University of Salzburg and a clerk at Austria’s Constitutional Court. There I learned how authorities and the highest courts examine procedures – knowledge I now use for my clients.',
      'I also advise foreign entrepreneurs on setting up in Austria.',
    ],
    focusTitle: 'Focus areas',
    focus: [
      'Immigration and residence law',
      'Citizenship law',
      'Administrative and public commercial law',
      'European law',
      'Setting up in Austria and posting of workers',
    ],
    cvTitle: 'Background',
    cv: [
      { when: '2026', what: 'Shareholder and managing director of Akyürek Rechtsanwalts GmbH, Vienna' },
      { when: 'since 2013', what: 'Independent lawyer' },
      { when: '2012', what: 'Bar examination, passed with distinction' },
      { when: '2010 – 2013', what: 'Trainee lawyer in commercial law firms' },
      { when: '2009 – 2012', what: 'Member of the Human Rights Advisory Board' },
      {
        when: 'since 2009',
        what: 'Lecturer at the University of Salzburg and the University for Continuing Education Krems',
        tbc: 'current teaching status',
      },
      { when: '2006 – 2008', what: 'Clerk at the Constitutional Court; civil service examination 2008' },
      { when: '2001 – 2009', what: 'University assistant at the University of Salzburg (with a break)' },
      { when: '2003', what: 'Doctorate in law, University of Salzburg' },
      { when: '2000', what: 'Master’s degree in law (Mag. iur.), University of Salzburg' },
    ],
    publicationsTitle: 'Selected publications',
    publications: [
      {
        text: 'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder [Exercising the right of free movement as the benchmark for the legal status of third-country family members]. Zeitschrift für öffentliches Recht 62 (2007), 595.',
        url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
        linkLabel: 'Article at Springer',
      },
      {
        text: 'Legal opinion on the equal treatment of family members of Austrian citizens and of EEA citizens under the FPG, NAG and AuslBG. University of Salzburg, Department of Public Law, 2006 (co-author, in German).',
        url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
        linkLabel: 'Legal opinion (PDF)',
      },
    ],
    principlesTitle: 'How I work',
    principles: [
      {
        title: 'Clarity',
        text: 'You know where your case stands, which deadlines are running and what costs to expect.',
      },
      {
        title: 'Care',
        text: 'Deadlines, documents and reasoning are checked closely – in administrative procedures, details often decide.',
      },
      {
        title: 'Plain language',
        text: 'I explain legal steps clearly, so that you can stand behind every decision.',
      },
    ],
    languagesTitle: 'Languages',
    languagesText: 'Advice in German and English.',
    languagesTbc: 'Turkish, Italian',
    membershipTitle: 'Professional regulation',
    membershipText: 'Member of the Vienna Bar Association. The Austrian Lawyers’ Act (RAO) and the professional guidelines for lawyers (RL-BA) apply.',
    cta: {
      title: 'Let’s get to know each other',
      text: 'In the first meeting we clarify your situation and the next steps.',
    },
  },

  contact: {
    eyebrow: 'Contact',
    h1: 'Contact and Appointments',
    lead: 'Briefly describe your matter – by phone, by email or using the form. I will get back to you as soon as possible.',
    deadlineHint: 'Is a deadline running, for example after you received a decision? Then please call.',
    detailsTitle: 'Office',
    formTitle: 'Send an enquiry',
    mapTitle: 'Getting here',
  },

  form: {
    name: 'Name',
    email: 'Email address',
    phone: 'Phone number',
    optional: 'optional',
    required: 'required',
    topic: 'What is it about?',
    topicChoose: 'Please choose',
    topics: [
      'Residence permit (application or renewal)',
      'Family reunification',
      'Red-White-Red Card or business',
      'Citizenship',
      'Appeal against a decision',
      'Other',
    ],
    deliveryDate: 'Date you received the decision',
    deliveryDateHint: 'If you have received a decision – it determines the deadline.',
    language: 'Preferred language',
    languages: ['German', 'English'],
    message: 'Your message',
    messageHint: 'Please do not send documents yet, and only the details needed for a first assessment.',
    consent: 'Consent',
    consentText:
      'I agree that my details will be processed to handle my enquiry. You will find details in the <a href="{privacy}">privacy policy</a>.',
    noMandate: 'Sending an enquiry does not yet create a lawyer–client relationship.',
    submit: 'Send enquiry',
    errorSummary: 'Please check the marked fields.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address, for example name@example.com.',
      message: 'Please briefly describe what it is about.',
      consent: 'Please agree to the processing of your details.',
    },
    unavailable:
      'The form is not active at the moment, so your message was not sent. Please contact the office by phone or email.',
    sending: 'Sending your enquiry …',
    success:
      'Thank you, your enquiry has been received. I will get back to you as soon as possible. If a deadline is running, please also call.',
    sendError:
      'Your enquiry could not be sent. Please try again later or contact the office by phone or email.',
    honeypot: 'Please leave this field empty',
  },

  map: {
    title: 'Location of the office',
    preview: 'Map preview: Köstlergasse 1, 1060 Vienna',
    button: 'Load map (OpenStreetMap)',
    consentText: 'Loading the map sends data, including your IP address, to the OpenStreetMap Foundation.',
    openExternal: 'Open map on OpenStreetMap',
    iframeTitle: 'Map: location of the office in Köstlergasse, 1060 Vienna',
  },

  imprint: {
    h1: 'Legal Notice',
    intro:
      'Information under § 5 of the Austrian E-Commerce Act (ECG) and § 14 of the Austrian Business Code (UGB), and disclosure under § 25 of the Austrian Media Act (MedienG).',
    rows: {
      owner: 'Media owner and service provider',
      address: 'Address',
      legalForm: 'Legal form',
      seat: 'Registered office',
      register: 'Company register number',
      registerCourt: 'Register court',
      vatId: 'VAT number',
      contact: 'Contact',
      purpose: 'Object of the company',
      management: 'Managing director',
      shareholder: 'Shareholder',
      shareholderValue: 'Dr. Metin Akyürek (100%)',
      title: 'Professional title',
      titleValue: 'Rechtsanwalt (lawyer; title awarded in the Republic of Austria)',
      chamber: 'Bar association and supervisory authority',
      rules: 'Professional regulations',
      rulesValue:
        'Lawyers’ Act (RAO), Disciplinary Statute for Lawyers and Trainee Lawyers (DSt), Lawyers’ Tariff Act (RATG), Guidelines for the Practice of the Legal Profession (RL-BA 2015) and the Act on European Lawyers (EIRAG). Available in the <a href="https://www.ris.bka.gv.at" rel="noopener" hreflang="de">Federal Legal Information System</a> and from the <a href="https://www.oerak.at" rel="noopener">Austrian Bar</a>.',
      insurance: 'Professional liability insurance',
      direction: 'Editorial line (§ 25 Abs 4 MedienG)',
      directionValue:
        'Information about Akyürek Rechtsanwalts GmbH, its areas of practice and general legal topics.',
    },
    disclaimerTitle: 'About the content',
    disclaimer:
      'The content of this website is general information and does not replace legal advice on an individual case. Despite careful checking, no guarantee can be given that it is complete and up to date. A lawyer–client relationship is only created by express agreement.',
    linksTitle: 'External links',
    links:
      'The operators of linked external websites are solely responsible for their content. No legal violations were apparent at the time of linking.',
    creditsTitle: 'Image and font credits',
    creditsPortrait: 'Portrait of Dr. Metin Akyürek',
    creditsFonts:
      'Fonts: Source Serif 4 and Source Sans 3 (SIL Open Font License 1.1), hosted locally on this website.',
    creditsStock: 'Other images: none.',
  },

  privacy: {
    h1: 'Privacy Policy',
    updated: 'As of December 2026',
    sections: [
      {
        title: '1. Controller',
        paragraphs: [
          'The controller responsible for processing personal data on this website is Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Vienna, Austria (“we”). You will find contact details in the <a href="/en/legal-notice/">legal notice</a>.',
        ],
      },
      {
        title: '2. Principles',
        paragraphs: [
          'We process personal data only in accordance with the General Data Protection Regulation (GDPR) and the Austrian Data Protection Act (DSG). We are also bound by lawyers’ professional secrecy under § 9 of the Austrian Lawyers’ Act (RAO).',
        ],
      },
      {
        title: '3. No cookies, no tracking',
        paragraphs: [
          'This website sets no cookies, uses no analytics or tracking services and embeds no third-party content unless you choose to load the map. Fonts are delivered from our own web server; no data is sent to font providers.',
        ],
      },
      {
        title: '4. Hosting and server logs',
        paragraphs: [
          'This website is delivered via Cloudflare Pages by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you visit it, Cloudflare processes technically necessary data such as your IP address, time of access, page requested and browser information in order to deliver the website and protect it against attacks.',
          'The legal basis is our legitimate interest in secure and stable operation (Art 6(1)(f) GDPR). Cloudflare is certified under the EU-US Data Privacy Framework, for which an adequacy decision of the European Commission exists (Art 45 GDPR).',
        ],
      },
      {
        title: '5. Contacting us',
        paragraphs: [
          'If you contact us by email, phone or the contact form, we process your details (such as name, contact details, topic and message) to answer your enquiry. The legal basis is taking steps prior to entering into a contract (Art 6(1)(b) GDPR) and, where you share special categories of data with us, the establishment, exercise or defence of legal claims (Art 9(2)(f) GDPR).',
          'Enquiries sent through the contact form are received by a function of our hosting provider Cloudflare (see section 4) and delivered to the firm’s inbox by the email delivery service Resend (Resend, Inc., USA). Both act as our processors (Art 28 GDPR). The website itself does not store form data.',
          'If no engagement follows, we delete your enquiry once it has been dealt with, unless statutory retention obligations apply.',
        ],
        tbc: 'data processing agreement and transfer basis for Resend (USA)',
      },
      {
        title: '6. Client engagements',
        paragraphs: [
          'Within an engagement we process the data required for advice and representation (Art 6(1)(b) and (c) GDPR, Art 9(2)(f) GDPR). We keep files for as long as the law requires, in particular under § 12 RAO and tax retention rules (§ 132 BAO).',
        ],
      },
      {
        id: 'karte',
        title: '7. Map (OpenStreetMap)',
        paragraphs: [
          'On the contact page and the home page you can load a map from OpenStreetMap. The map is loaded only when you click “Load map”. Data, in particular your IP address, is then transmitted to the OpenStreetMap Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, United Kingdom.',
          'The legal basis is your consent given by the click (Art 6(1)(a) GDPR), which you can withdraw at any time by reloading the page. An adequacy decision of the European Commission exists for the United Kingdom (Art 45 GDPR). More information: <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">OpenStreetMap Foundation privacy policy</a>.',
        ],
      },
      {
        title: '8. Your rights',
        paragraphs: [
          'You have the right of access (Art 15 GDPR), rectification (Art 16), erasure (Art 17), restriction of processing (Art 18), data portability (Art 20) and to object (Art 21). You can withdraw consent at any time with effect for the future (Art 7(3) GDPR). These rights may be limited by lawyers’ professional secrecy.',
          'You can also lodge a complaint with the Austrian Data Protection Authority: Barichgasse 40–42, 1030 Vienna, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.',
        ],
      },
      {
        title: '9. Data security',
        paragraphs: [
          'This website is delivered exclusively in encrypted form via HTTPS. Please note that unencrypted emails may be read by third parties in transit. For confidential documents we are happy to agree a secure method of transmission with you.',
        ],
      },
    ],
  },
};
