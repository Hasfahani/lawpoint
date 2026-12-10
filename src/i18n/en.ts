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
    appointment: 'Request a consultation',
    appointmentShort: 'Enquire',
    writeEmail: 'Send an email',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    onThisPage: 'On this page',
    faqTitle: 'Frequently asked questions',
    faqEyebrow: 'Questions and answers',
    faqNote:
      'As of December 2026. These answers are general information and do not replace advice on your individual case.',
    demoBanner:
      'Preview of the firm’s website. Details marked “TO CONFIRM” are under review.',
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
      title: 'Akyürek Rechtsanwalts GmbH | Residence and citizenship in Vienna',
      description:
        'Lawyer in Vienna: residence permits, Red-White-Red Card, family reunification and citizenship – advice and representation before authorities and courts.',
    },
    about: {
      title: 'Dr. Metin Akyürek – Lawyer in Vienna',
      description:
        'Lawyer since 2013, formerly a clerk at Austria’s Constitutional Court and a university assistant in Salzburg. Focus: immigration and citizenship law.',
    },
    contact: {
      title: 'Initial consultation in Vienna | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Vienna. Request a consultation by phone or email, or use the enquiry form. If a deadline is approaching, please call.',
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
    name: 'Akyürek Rechtsanwalts GmbH',
    tagline: 'Residence and citizenship law · Vienna',
  },

  home: {
    hero: {
      eyebrow: 'Vienna · Mariahilf',
      h1: 'Residence and citizenship in Vienna',
      lead: 'I can help you apply, follow up with Vienna’s immigration authority (MA 35), or challenge a decision.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Austrian lawyer since 2013',
      },
      routesLabel: 'Find help with your case',
      routes: [
        { label: 'Apply for or renew a residence permit', practice: 'fremdenrecht', anchor: 'aufenthaltstitel' },
        { label: 'I’m waiting for MA 35', practice: 'fremdenrecht', anchor: 'wartezeit' },
        { label: 'I’ve received a decision', practice: 'fremdenrecht', anchor: 'beschwerde' },
      ],
      feeLink: 'What will it cost?',
      portraitAlt: 'Dr. Metin Akyürek, lawyer, in a navy jacket against a light background',
    },

    deadline: {
      title: 'Have a deadline?',
      text: 'Check the appeal instructions at the end of your decision. When you call, have the letter and its envelope or proof of delivery to hand.',
      call: 'Call',
      more: 'More on decisions and appeals',
    },

    situations: {
      eyebrow: 'Areas of practice',
      title: 'How I can help',
      intro: 'Choose the situation closest to yours.',
      items: [
        {
          title: 'What if my application was refused?',
          text: 'You can appeal against a negative decision to the administrative court. The deadline is usually four weeks from service.',
          note: 'Keep the decision together with its envelope – the date of service determines the deadline.',
          featured: true,
          practice: 'fremdenrecht',
          anchor: 'beschwerde',
          icon: 'letter',
        },
        {
          title: 'Applying for or renewing a residence permit',
          text: 'I can check which permit fits your circumstances and which documents you need to apply.',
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
          title: 'Work permits for skilled workers',
          text: 'For skilled workers and employers: admission, changing employer, setting up in Austria and posting staff.',
          practice: 'fremdenrecht',
          anchor: 'rot-weiss-rot-karte',
          icon: 'work',
        },
        {
          title: 'Still waiting for a citizenship decision?',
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
      title: 'What will it cost?',
      intro: 'The first meeting, any further legal work and official fees are separate costs.',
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
      fees: 'Official fees, such as a citizenship application fee, are separate from the firm’s fees.',
      firstMeeting: 'Ask about the consultation fee when you request a time. At the meeting, we’ll discuss your options and what further representation would cost.',
      tbcNote: 'fee models and cost of the first meeting',
    },

    about: {
      eyebrow: 'About',
      title: 'Dr. Metin Akyürek',
      paragraphs: [
        'Philipp Haas-Köhler and I founded ma law to advise on public law. I help people applying to live in Austria or become Austrian citizens, including those who need to challenge a decision.',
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
      lead: 'If you want to live, work or join family in Austria, I can help you choose a permit and prepare the documents. If your application is refused, I can review the decision and explain your options.',
      sections: [
        {
          id: 'aufenthaltstitel',
          title: 'Applying for and renewing a residence permit',
          paragraphs: [
            'Which residence permit is right for you depends on the purpose of your stay: work, family, education or a permanent life in Austria. In Vienna, MA 35 is responsible for procedures under the NAG.',
            'You normally apply for your first permit at an Austrian embassy or consulate before travelling. Some applicants can apply in Austria. For a renewal, apply in the three months before your current permit expires.',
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
          id: 'wartezeit',
          title: 'Still waiting for MA 35?',
          paragraphs: ['Have your application date, reference number and letters from the authority to hand. I can check what is outstanding, which deadline applies and whether a formal complaint about the delay is an option.', 'Waiting for citizenship? Read about <a href="../austrian-citizenship/#saeumnis">delays in citizenship applications</a>.'],
        },
        {
          id: 'beschwerde',
          title: 'Received a decision? Appeals and legal remedies',
          paragraphs: [
            'Appeals against decisions of MA 35 are decided by the Vienna Administrative Court; appeals against decisions of the BFA by the Federal Administrative Court. After that, the Supreme Administrative Court or the Constitutional Court can be called upon.',
            'You usually have four weeks to appeal. Some cases before the Federal Office for Immigration and Asylum (BFA) have shorter deadlines. Keep the envelope: the date of service determines the deadline. If the letter was deposited at the post office, the deadline usually starts on the first day it could be collected.',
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
        title: 'Is a deadline approaching?',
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
      lead: 'I can check whether you qualify, guide you through your application with MA 35 and represent you if the decision is delayed or your application is refused.',
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Requirements for naturalisation',
          paragraphs: [
            'One common route to citizenship requires ten years of lawful, uninterrupted residence, including at least five years of settled residence. Other routes have different requirements. In certain cases naturalisation is possible after six years, for example in cases of sustained personal integration or for spouses of Austrian citizens.',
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
              'preparing documents and identifying which need certified translations',
              'written statements if the authority raises concerns (right to be heard)',
              'the assurance of citizenship and proof that you have given up your previous nationality',
            ],
          },
        },
        {
          id: 'saeumnis',
          title: 'If you are still waiting for a citizenship decision',
          paragraphs: [
            'As a rule, the authority must decide on your application within six months (§ 73 AVG). If it does not, a complaint about the delay (Säumnisbeschwerde) can be filed with the Vienna Administrative Court (§ 8 VwGVG). It is filed with MA 35; the authority then has three more months to issue the decision, otherwise the court decides.',
            'For a complaint to succeed, the authority must be mainly responsible for the delay. I can review the correspondence and, where possible, inspect the case file to see what happened.',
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
          q: 'How long does a citizenship application take in Vienna?',
          a: 'The usual legal deadline for a decision is six months. Applications can take longer in practice. Keep copies of what you submit and any requests for further documents.',
        },
        {
          q: 'How much does naturalisation cost?',
          a: 'Federal and provincial fees depend on the route you apply under. You may also have to pay for certificates and translations. MA 35 can confirm the official fees for your application.',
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
        title: 'Are you preparing an application or waiting for a decision?',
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
      'Philipp Haas-Köhler and I founded ma law – Austrian Residency & Citizenship Advisory. Our work focuses on public law, particularly the right to live in Austria and to become an Austrian citizen.',
      'Before becoming a lawyer, I was a university assistant at the University of Salzburg and a clerk at Austria’s Constitutional Court. There I learned how authorities and the highest courts examine procedures – knowledge I now use for my clients.',
      'I also advise employers on residence permits for their staff.',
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
        when: 'from 2009',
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
        text: 'I check the dates, supporting documents and reasons given in the authority’s decision.',
      },
      {
        title: 'Plain language',
        text: 'I explain your options and their likely costs so you can decide how to proceed.',
      },
    ],
    languagesTitle: 'Languages',
    languagesText: 'I speak German and Turkish at native or bilingual level and use English professionally. My profile also lists Italian and Spanish.',
    languagesTbc: 'consultation languages',
    membershipTitle: 'Professional regulation',
    membershipText: 'Member of the Vienna Bar Association. The Austrian Lawyers’ Act (RAO) and the professional guidelines for lawyers (RL-BA) apply.',
    cta: {
      title: 'Let’s get to know each other',
      text: 'In the first meeting we clarify your situation and the next steps.',
    },
  },

  contact: {
    meeting: 'Tell us briefly what you need and ask about the fee for the first meeting. The office will reply to discuss a time. Sending this form does not reserve an appointment.',
    preview: 'You can try the form in this preview. It does not send an enquiry to the firm.',
    eyebrow: 'Contact',
    h1: 'Your first consultation',
    lead: 'At our first meeting, we’ll look at where your case stands, any documents you still need, and your next steps.',
    deadlineHint: 'If a deadline is approaching, please call the office.',
    detailsTitle: 'Office',
    formTitle: 'Request a consultation',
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
    languages: ['German', 'English', 'Turkish'],
    message: 'Your message',
    messageHint: 'A few sentences are enough. Please mention any deadline and keep documents for the meeting.',
    consent: 'Consent',
    consentText:
      'I agree that my details will be processed to handle my enquiry. You will find details in the <a href="{privacy}">privacy policy</a>.',
    noMandate: 'Sending an enquiry does not yet create a lawyer–client relationship.',
    submit: 'Send enquiry',
    errorSummary: 'Please check the marked fields.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address, for example name@example.com.',
      message: 'Tell us briefly what you need help with.',
      consent: 'Please agree to the processing of your details.',
    },
    unavailable:
      'The form is not active at the moment, so your message was not sent. Please contact the office by phone or email.',
    sending: 'Sending your enquiry …',
    success:
      'Thank you, your enquiry has been received. I will get back to you as soon as possible. If a deadline is approaching, please also call the office.',
    sendError:
      'Your enquiry could not be sent. Please try again later or contact the office by phone or email.',
    honeypot: 'Please leave this field empty',
  },

  map: {
    title: 'Location of the office',
    preview: 'Gold lettering above the building entrance at Köstlergasse 1 in Vienna',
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
    creditsStock: 'The photograph of the Köstlergasse entrance has been resized and converted to WebP.',
  },

  privacy: {
    previewHosting: 'GitHub Pages hosts the public preview and receives connection information such as your IP address when you visit it. The preview form does not transmit what you type. The information below about Cloudflare and Resend describes the intended live service.',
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
