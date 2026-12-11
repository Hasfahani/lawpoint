import type { Dict } from './types';

/**
 * Deutsch (Österreich), Standardsprache.
 * Rechtliche Informationen: Stand Dezember 2026, allgemeine Information, keine Rechtsberatung.
 */
export const de: Dict = {
  slugs: {
    about: 'dr-metin-akyuerek',
    contact: 'kontakt',
    imprint: 'impressum',
    privacy: 'datenschutz',
  },

  ui: {
    skipLink: 'Zum Inhalt springen',
    menu: 'Menü',
    mainNav: 'Hauptnavigation',
    footerNav: 'Rechtliche Informationen',
    langSwitch: 'Sprache wählen',
    langSwitchCurrent: 'Aktuelle Sprache',
    call: 'Anrufen',
    appointment: 'Beratungstermin vereinbaren',
    appointmentShort: 'Termin',
    writeEmail: 'E-Mail schreiben',
    breadcrumb: 'Navigationspfad',
    home: 'Startseite',
    onThisPage: 'Auf dieser Seite',
    faqTitle: 'Häufige Fragen',
    faqEyebrow: 'Fragen und Antworten',
    faqNote:
      'Stand: Dezember 2026. Diese Antworten dienen der allgemeinen Orientierung und ersetzen keine Rechtsberatung im Einzelfall.',
    demoBanner:
      'Entwurfsvorschau: Mit „ZU BESTÄTIGEN“ gekennzeichnete Angaben werden vor Veröffentlichung noch abgestimmt.',
    tbc: 'ZU BESTÄTIGEN',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-Mail',
    address: 'Adresse',
    hours: 'Öffnungszeiten',
    hoursMissing: 'Öffnungszeiten',
    transit: 'Öffentlich erreichbar',
    contactPerson: 'Ihr Rechtsanwalt',
    externalLink: '(öffnet externe Website)',
    legal: 'Rechtliches',
    copyright: 'Akyürek Rechtsanwalts GmbH',
    registerLink: 'Eintrag im Firmenbuch',
    backToTop: 'Nach oben',
    byAppointment: 'Termine nach Vereinbarung',
    toBeAdded: 'wird ergänzt',
    photo: 'Foto',
  },

  nav: {
    about: 'Kanzlei',
    contact: 'Kontakt',
  },

  pages: {
    home: {
      title: 'Kanzlei für öffentliches Recht in Wien | Akyürek Rechtsanwalts GmbH',
      description:
        'Rechtsanwaltskanzlei in Wien für Verwaltungsrecht, Aufenthalt und Niederlassung, Staatsbürgerschaft und Unternehmensansiedelung. Vertretung bis zu den Höchstgerichten.',
    },
    about: {
      title: 'Kanzlei | Akyürek Rechtsanwalts GmbH, 1060 Wien',
      description:
        'Die Akyürek Rechtsanwalts GmbH in Wien, geführt von Dr. Metin Akyürek: Rechtsanwalt seit 2013, zuvor Schriftführer am Verfassungsgerichtshof und Universitätsassistent in Salzburg.',
    },
    contact: {
      title: 'Beratungstermin in Wien | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Wien, im Otto-Wagner-Haus. Vereinbaren Sie einen vertraulichen Beratungstermin telefonisch, per E-Mail oder über das Formular.',
    },
    imprint: {
      title: 'Impressum | Akyürek Rechtsanwalts GmbH',
      description:
        'Impressum und Offenlegung der Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Wien, gemäß §\u00a05\u00a0ECG, §\u00a014\u00a0UGB und §\u00a025\u00a0MedienG.',
    },
    privacy: {
      title: 'Datenschutzerklärung | Akyürek Rechtsanwalts GmbH',
      description:
        'Datenschutzerklärung der Akyürek Rechtsanwalts GmbH: welche Daten wir verarbeiten, warum die Karte erst nach Ihrem Klick lädt und welche Rechte Sie nach der DSGVO haben.',
    },
    notFound: {
      title: 'Seite nicht gefunden | Akyürek Rechtsanwalts GmbH',
      description: 'Die angeforderte Seite existiert nicht.',
      h1: 'Diese Seite wurde nicht gefunden',
      text: 'Möglicherweise hat sich die Adresse geändert. Über die Startseite erreichen Sie alle Inhalte.',
      back: 'Zur Startseite',
    },
  },

  brand: {
    name: 'Akyürek Rechtsanwalts GmbH',
    tagline: 'Aufenthalt und Staatsbürgerschaft · Wien',
  },

  home: {
    hero: {
      eyebrow: 'Rechtsanwaltskanzlei in Wien · Otto-Wagner-Haus',
      h1: 'Öffentliches Recht, Aufenthalt und Staats\u00adbürger\u00adschaft',
      lead: 'Die Akyürek Rechtsanwalts GmbH berät und vertritt Sie im Verwaltungsrecht, im Aufenthalts- und Staatsbürgerschaftsrecht und bei der Ansiedelung von Unternehmen in Österreich, vor Behörden ebenso wie vor den Höchstgerichten.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Geschäftsführer · Rechtsanwalt seit 2013 · zuvor Schriftführer am Verfassungsgerichtshof',
      },
      callLabel: 'oder direkt anrufen',
      portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt in Wien, im dunkelblauen Sakko vor hellem Hintergrund',
    },

    facts: {
      label: 'Auf einen Blick',
      items: [
        { value: 'seit 2013', label: 'Rechtsanwalt in Wien' },
        { value: 'VfGH', label: 'Schriftführer am Verfassungsgerichtshof 2006–2008' },
        { value: 'Dr. iur.', label: 'Doktorat und Assistenz im öffentlichen Recht, Universität Salzburg' },
        { value: 'DE · EN · TR', label: 'Beratung auf Deutsch, Englisch und Türkisch' },
      ],
    },

    clients: {
      eyebrow: 'Tätigkeit',
      title: 'Tätigkeitsschwerpunkte',
      intro: 'Unser Schwerpunkt ist das öffentliche Recht: überall dort, wo Behörden über Aufenthalt, Staatsbürgerschaft oder unternehmerische Tätigkeit entscheiden.',
      groups: [
        {
          title: 'Aufenthalt und Niederlassung',
          text: 'Aufenthaltstitel für Einzelpersonen und Familien, vom Erstantrag bis zum Daueraufenthalt.',
          items: [
            'Niederlassung ohne Erwerbstätigkeit (§\u00a044\u00a0NAG)',
            'Familiennachzug',
            'Verlängerung und Zweckänderung',
            'Daueraufenthalt EU',
          ],
          practice: 'fremdenrecht',
          anchor: 'privat',
          linkLabel: 'Aufenthalt und Niederlassung',
        },
        {
          title: 'Unternehmen und Fachkräfte',
          text: 'Ansiedelung in Österreich und Aufenthaltstitel für Geschäftsführer, Führungskräfte und Spezialisten.',
          items: [
            'Rot-Weiß-Rot-Karte und Blaue Karte EU',
            'Konzerninterne Versetzung (ICT)',
            'Zweigniederlassung und Tochtergesellschaft',
            'Entsendung von Personal',
          ],
          practice: 'fremdenrecht',
          anchor: 'unternehmen',
          linkLabel: 'Unternehmen und Fachkräfte',
        },
        {
          title: 'Staatsbürgerschaft',
          text: 'Einbürgerung, Sonderwege und der Erhalt der österreichischen Staatsbürgerschaft.',
          items: [
            'Einbürgerung bei der MA\u00a035',
            'Verleihung im besonderen Interesse der Republik',
            'Beibehaltung für Österreicher im Ausland',
            'Feststellungsverfahren',
          ],
          practice: 'staatsbuergerschaft',
          linkLabel: 'Staatsbürgerschaft',
        },
        {
          title: 'Verwaltungs- und Europarecht',
          text: 'Verfahren vor Behörden und Verwaltungsgerichten, auch außerhalb des Fremdenrechts.',
          items: [
            'Verwaltungsverfahren und Bescheidbeschwerden',
            'Öffentliches Wirtschaftsrecht',
            'Europarecht und Grundfreiheiten',
            'Revision und Verfassungsgerichtshofbeschwerde',
          ],
          linkLabel: 'Kanzlei und Schwerpunkte',
        },
      ],
    },

    courts: {
      eyebrow: 'Verfahren',
      title: 'Vertretung bis zu den Höchstgerichten',
      text: 'Verzögert eine Behörde das Verfahren oder lehnt sie einen Antrag ab, vertreten wir Sie vor dem Verwaltungsgericht und, wo nötig, vor dem Verwaltungsgerichtshof und dem Verfassungsgerichtshof. Nach welchen Maßstäben ein Höchstgericht prüft, kennt Dr. Akyürek aus seinen Jahren als Schriftführer am Verfassungsgerichtshof.',
      courts: [
        { name: 'Verwaltungsgericht Wien', text: 'Beschwerden gegen Bescheide der MA\u00a035 und Säumnisbeschwerden' },
        { name: 'Bundesverwaltungsgericht', text: 'Beschwerden gegen Bescheide des BFA' },
        { name: 'Verwaltungsgerichtshof', text: 'Revision gegen Erkenntnisse der Verwaltungsgerichte' },
        { name: 'Verfassungsgerichtshof', text: 'Beschwerde wegen Verletzung verfassungsgesetzlich gewährleisteter Rechte' },
      ],
      link: 'Mehr zu Beschwerde und Säumnisbeschwerde',
    },

    credentials: {
      title: 'Geführt von Dr. Metin Akyürek',
      items: [
        {
          year: '2003',
          label: 'Universität Salzburg',
          text: 'Doktorat der Rechtswissenschaften 2003; Universitätsassistent am Fachbereich Öffentliches Recht',
        },
        {
          year: '2006–2008',
          label: 'Verfassungsgerichtshof',
          text: 'Schriftführer am Verfassungsgerichtshof in Wien von 2006 bis 2008',
        },
        {
          year: '2007',
          label: 'Fachpublikation',
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Beitrag zur Rechtsstellung drittstaatsangehöriger Familienmitglieder</a>, Zeitschrift für öffentliches Recht 62 (2007)',
        },
        {
          year: 'seit 2013',
          label: 'Rechtsanwalt',
          text: 'Rechtsanwaltsprüfung mit Auszeichnung 2012, selbständiger Rechtsanwalt seit 2013',
        },
        {
          year: '2026',
          label: 'Akyürek Rechtsanwalts GmbH',
          text: 'Gesellschafter und Geschäftsführer der Kanzlei im Otto-Wagner-Haus, Wien',
        },
      ],
      sourceNote: 'Werdegang und Publikationen im Detail',
    },

    process: {
      eyebrow: 'Zusammenarbeit',
      title: 'Wie ein Mandat verläuft',
      intro: 'Sie haben einen Ansprechpartner, von der ersten Besprechung bis zur Entscheidung der Behörde.',
      steps: [
        {
          title: 'Vertrauliches Erstgespräch',
          text: 'In der Kanzlei oder per Videocall. Wir besprechen Ihr Ziel, Ihren Zeitrahmen und die Lage Ihrer Familie oder Ihres Unternehmens.',
        },
        {
          title: 'Strategie und Honorar',
          text: 'Sie erhalten eine schriftliche Einschätzung: welche Wege rechtlich offenstehen, wie lange sie dauern und was das Mandat kostet.',
        },
        {
          title: 'Vorbereitung und Antrag',
          text: 'Wir stellen die Unterlagen zusammen und stimmen uns mit Arbeitgeber, Steuerberatung oder Relocation-Dienstleister ab, bevor der Antrag eingebracht wird.',
        },
        {
          title: 'Bis zur Entscheidung und darüber hinaus',
          text: 'Wir verfolgen das Verfahren bei der Behörde und behalten Verlängerungen, Daueraufenthalt und Staatsbürgerschaft für Sie im Blick.',
        },
      ],
      discretionTitle: 'Diskretion',
      discretion: [
        'Anwaltliche Verschwiegenheit nach §\u00a09\u00a0RAO für alles, was Sie uns anvertrauen',
        'Auskünfte über Ihr Mandat nur an Personen, die Sie dazu ermächtigen',
        'Sichere Übermittlung von Dokumenten auf Wunsch',
        'Beratung auf Deutsch, Englisch und Türkisch',
      ],
      discretionNote: 'Für Unternehmen gilt dasselbe: Mitarbeiterdaten werden nur im Rahmen des jeweiligen Verfahrens verwendet.',
    },

    costs: {
      eyebrow: 'Honorar',
      title: 'Honorar und Mandatsbedingungen',
      intro: 'Das Honorar wird schriftlich vereinbart, bevor wir für Sie tätig werden.',
      models: [
        {
          title: 'Pauschalhonorar',
          text: 'Für klar umrissene Mandate, etwa einen Antrag samt Vorbereitung sämtlicher Unterlagen.',
        },
        {
          title: 'Zeithonorar',
          text: 'Für Beratung und Verfahren, deren Umfang sich vorab nicht verlässlich abschätzen lässt, zu einem vereinbarten Stundensatz.',
        },
        {
          title: 'Laufende Betreuung',
          text: 'Für Unternehmen mit wiederkehrenden Verfahren, zu vorab vereinbarten Konditionen.',
        },
      ],
      fees: 'Behördliche Gebühren und Abgaben werden gesondert verrechnet. Wir nennen sie Ihnen vorab.',
      tbcNote: 'Honorarmodelle',
    },

    aboutCard: {
      facadeAlt: 'Vergoldetes Frauenmedaillon von Koloman Moser zwischen goldenen Palmzweigen an der Fassade des Otto-Wagner-Hauses Linke Wienzeile 38',
      cornerAlt: 'Otto-Wagner-Haus an der Ecke Linke Wienzeile und Köstlergasse, Sitz der Kanzlei',
    },

    about: {
      eyebrow: 'Kanzlei',
      paragraphs: [
        'Die Akyürek Rechtsanwalts GmbH hat ihren Sitz im Otto-Wagner-Haus an der Linken Wienzeile. Geführt wird sie von Dr. Metin Akyürek, Rechtsanwalt in Wien seit 2013. Seine Jahre an der Universität Salzburg und am Verfassungsgerichtshof prägen unsere Arbeit: Wir prüfen jede Frage vom Gesetz und von der Verfassung her.',
      ],
      link: 'Mehr über die Kanzlei',
      portraitAlt: 'Porträt von Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'Kann ich in Österreich leben, ohne hier zu arbeiten?',
        a: 'Ja. Für Drittstaatsangehörige, die von eigenen Mitteln leben, kommt die Niederlassungsbewilligung „ausgenommen Erwerbstätigkeit“ in Betracht (§\u00a044\u00a0NAG). Nachzuweisen sind feste und regelmäßige eigene Einkünfte in doppelter Höhe des Richtsatzes nach §\u00a0293\u00a0ASVG, eine ortsübliche Unterkunft und voller Krankenversicherungsschutz. Der Titel ist quotenpflichtig und erlaubt keine Erwerbstätigkeit in Österreich. Der Erstantrag wird in der Regel vor der Einreise bei der österreichischen Botschaft oder dem Konsulat gestellt.',
      },
      {
        q: 'Gibt es die Staatsbürgerschaft gegen eine Investition?',
        a: 'Nein. Das österreichische Recht kennt keinen Erwerb der Staatsbürgerschaft durch eine festgelegte Investition. §\u00a010\u00a0Abs\u00a06\u00a0StbG erlaubt die Verleihung, wenn die Bundesregierung bestätigt, dass sie wegen bereits erbrachter und noch zu erwartender außerordentlicher Leistungen im besonderen Interesse der Republik liegt. Diese Bestätigung wird nur im Einzelfall erteilt; einen Rechtsanspruch darauf gibt es nicht.',
      },
      {
        q: 'Wie holt ein Unternehmen eine Führungskraft aus einem Drittstaat nach Österreich?',
        a: 'Je nach Profil über die Rot-Weiß-Rot-Karte, die Blaue Karte EU oder, bei einer Versetzung innerhalb eines Konzerns, über die Aufenthaltsbewilligung ICT. Die arbeitsmarktrechtlichen Voraussetzungen prüft in der Regel das Arbeitsmarktservice (AMS). Wir stimmen Kategorie, Gehalt und Unterlagen vorab mit dem Unternehmen ab, damit der Antrag vollständig eingebracht wird.',
      },
      {
        q: 'Kann meine Familie gleich mitkommen?',
        a: 'In vielen Fällen ja. Welche Voraussetzungen gelten, hängt vom Aufenthaltstitel des Hauptantragstellers ab. Familienangehörige von Inhabern einer Rot-Weiß-Rot-Karte erhalten etwa die Rot-Weiß-Rot-Karte plus. Wir planen die Anträge Ihrer Familie gemeinsam mit Ihrem eigenen.',
      },
      {
        q: 'Kann ich die österreichische Staatsbürgerschaft behalten, wenn ich eine weitere annehme?',
        a: 'Nur wenn die Beibehaltung vor dem Erwerb der fremden Staatsangehörigkeit bewilligt wurde (§§\u00a027 und 28\u00a0StbG). Andernfalls geht die österreichische Staatsbürgerschaft mit dem Erwerb kraft Gesetzes verloren. Der Antrag sollte daher frühzeitig vorbereitet werden.',
      },
      {
        q: 'Wie lange dauert ein Verfahren?',
        a: 'Gesetzlich hat die Behörde grundsätzlich sechs Monate Zeit (§\u00a073\u00a0AVG). In der Praxis hängt die Dauer vom Titel, von der Behörde und von der Vollständigkeit der Unterlagen ab. Entscheidet die Behörde nicht rechtzeitig, kommt eine Säumnisbeschwerde an das Verwaltungsgericht in Betracht.',
      },
      {
        q: 'Wie wird das Honorar vereinbart?',
        a: 'Schriftlich und bevor wir tätig werden: als Pauschale für klar umrissene Mandate, nach Zeitaufwand oder, für Unternehmen, als laufende Betreuung. Behördliche Gebühren kommen gesondert hinzu.',
      },
    ],

    faqAside: {
      title: 'Lieber direkt besprechen?',
      text: 'Schreiben Sie uns kurz, worum es geht, oder rufen Sie in der Kanzlei an. Sie erhalten eine persönliche Rückmeldung.',
    },

    location: {
      eyebrow: 'Kanzlei',
      title: 'Im Otto-Wagner-Haus an der Linken Wienzeile',
      intro: 'Die Kanzlei liegt im 6. Bezirk in Otto Wagners Haus an der Ecke Köstlergasse und Linke Wienzeile, beim Naschmarkt und wenige Gehminuten von der U4-Station Kettenbrückengasse. Besprechungen finden nach Vereinbarung statt.',
      privacyNote: 'Die Straßenkarte wird erst nach Ihrem Klick geladen.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'fremden-und-aufenthaltsrecht',
      navLabel: 'Aufenthalt & Niederlassung',
      meta: {
        title: 'Aufenthalt & Niederlassung in Österreich | Dr. Akyürek',
        description:
          'Niederlassung ohne Erwerbstätigkeit, Rot-Weiß-Rot-Karte, Blaue Karte EU, ICT und Familiennachzug: Beratung und Vertretung in Wien.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Aufenthalt und Niederlassung in Österreich',
      lead: 'Für Einzelpersonen und Familien, die nach Österreich ziehen, für Führungskräfte und Spezialisten und für die Unternehmen, die sie beschäftigen: Wir klären den passenden Aufenthaltstitel, bereiten die Unterlagen vor und vertreten Sie, falls ein Bescheid angefochten werden muss.',
      imageAlt: 'Eckturm des Otto-Wagner-Hauses Linke Wienzeile 38 mit vergoldetem Fassadenschmuck vor blauem Himmel',
      keyFactsTitle: 'Eckpunkte im Überblick',
      keyFacts: [
        { term: 'Ohne Erwerbstätigkeit (§\u00a044\u00a0NAG)', detail: 'Eigene Einkünfte in doppelter Höhe des ASVG-Richtsatzes; quotenpflichtig.' },
        { term: 'Verlängerung (§\u00a024\u00a0Abs\u00a01\u00a0NAG)', detail: 'Vor Ablauf der Karte einbringen, frühestens drei Monate vor Gültigkeitsende.' },
        { term: 'Daueraufenthalt EU (§\u00a045\u00a0NAG)', detail: 'Nach fünf Jahren ununterbrochener Niederlassung und erfülltem Modul 2 (Deutsch B1).' },
        { term: 'Entscheidungsfrist (§\u00a073\u00a0AVG)', detail: 'Grundsätzlich sechs Monate; danach kommt eine Säumnisbeschwerde in Betracht.' },
      ],
      sections: [
        {
          id: 'privat',
          title: 'In Österreich leben, ohne hier zu arbeiten',
          paragraphs: [
            'Wer von eigenem Vermögen, Kapitalerträgen oder einer Pension lebt, kann als Drittstaatsangehöriger die Niederlassungsbewilligung „ausgenommen Erwerbstätigkeit“ erhalten (§\u00a044\u00a0NAG). Verlangt werden feste und regelmäßige eigene Einkünfte in doppelter Höhe des Richtsatzes nach §\u00a0293\u00a0ASVG, ein Rechtsanspruch auf eine ortsübliche Unterkunft und voller Krankenversicherungsschutz.',
            'Der Titel ist quotenpflichtig: Pro Jahr steht nur eine begrenzte Zahl an Plätzen zur Verfügung. Der Erstantrag wird in der Regel vor der Einreise bei der österreichischen Botschaft oder dem Konsulat gestellt. Eine Erwerbstätigkeit in Österreich ist mit diesem Titel nicht erlaubt.',
          ],
          list: {
            intro: 'Wir übernehmen insbesondere:',
            items: [
              'die Prüfung, ob Ihre Einkünfte den gesetzlichen Nachweis tragen',
              'die Abstimmung mit Ihrer Steuerberatung, wenn sich Wohnsitz und Einkünfte ändern',
              'die Antragstellung bei der Vertretungsbehörde und die Verbindung zur MA\u00a035',
              'die Anträge Ihrer Familienangehörigen und den späteren Wechsel auf Daueraufenthalt EU',
            ],
          },
          topicKey: 'private',
          enquireLabel: 'Beratungstermin zur Niederlassung anfragen',
        },
        {
          id: 'familie',
          title: 'Familiennachzug',
          paragraphs: [
            'Die Voraussetzungen für den Familiennachzug hängen davon ab, wer in Österreich lebt: österreichische Staatsbürger, freizügigkeitsberechtigte EWR- und Unionsbürger oder Drittstaatsangehörige mit eigenem Aufenthaltstitel. Familienangehörige von Inhabern einer Rot-Weiß-Rot-Karte oder Blauen Karte EU erhalten in der Regel die Rot-Weiß-Rot-Karte plus.',
            'Regelmäßig verlangt die Behörde feste und ausreichende Einkünfte, einen Rechtsanspruch auf eine ortsübliche Wohnung und vollen Krankenversicherungsschutz, in manchen Fällen auch einen Deutsch-Nachweis vor dem Zuzug. Für bestimmte Konstellationen gelten jährliche Quotenplätze.',
          ],
          note: 'Mit der Rechtsstellung drittstaatsangehöriger Familienangehöriger hat sich Dr. Akyürek auch wissenschaftlich befasst, unter anderem in einem <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Aufsatz in der Zeitschrift für öffentliches Recht</a>.',
          topicKey: 'family',
          enquireLabel: 'Beratungstermin zum Familiennachzug anfragen',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Führungskräfte und Spezialisten',
          paragraphs: [
            'Über die Rot-Weiß-Rot-Karte erhalten qualifizierte Fachkräfte aus Drittstaaten kombinierten Zugang zu Aufenthalt und Arbeitsmarkt. Das Gesetz unterscheidet besonders Hochqualifizierte, Fachkräfte in Mangelberufen, sonstige Schlüsselkräfte, Studienabsolventen österreichischer Hochschulen sowie Stammmitarbeiter. Das Arbeitsmarktservice (AMS) beurteilt dabei Punkte und Gehaltsgrenzen.',
            'Für Hochqualifizierte kommt daneben die Blaue Karte EU in Betracht. Wer innerhalb eines internationalen Konzerns als Führungskraft, Spezialist oder Trainee nach Österreich versetzt wird, erhält in der Regel eine Aufenthaltsbewilligung ICT.',
          ],
          list: {
            intro: 'Für Führungskräfte, Spezialisten und ihre Arbeitgeber:',
            items: [
              'Vorabprüfung von Kategorie, Punkten und Gehaltsgrenzen',
              'Antragstellung durch die Fachkraft oder direkt durch den Arbeitgeber',
              'Anträge der mitziehenden Familie im selben Zug',
              'Arbeitgeberwechsel, Verlängerung und Umstieg auf die Rot-Weiß-Rot-Karte plus',
            ],
          },
          topicKey: 'rwr',
          enquireLabel: 'Beratungstermin für Führungskräfte anfragen',
        },
        {
          id: 'unternehmen',
          title: 'Für Unternehmen: Ansiedelung, Entsendung und laufende Betreuung',
          paragraphs: [
            'Internationale Unternehmen beraten wir bei der Ansiedelung in Österreich: von der aufenthaltsrechtlichen Absicherung der Gründer und Geschäftsführer über die Gründung einer Zweigniederlassung oder Tochtergesellschaft bis zur Entsendung von Personal.',
            'Unternehmen, die regelmäßig Beschäftigte aus Drittstaaten nach Österreich holen, betreuen wir auch laufend, mit einem festen Ansprechpartner für Geschäftsführung und Personalabteilung.',
          ],
          list: {
            items: [
              'Aufenthaltstitel für selbständige Schlüsselkräfte und Start-up-Gründer',
              'Gründung von Zweigniederlassungen und Tochtergesellschaften in Österreich',
              'Entsendebewilligungen und grenzüberschreitender Personaleinsatz',
              'koordinierte Verfahren für mehrere Beschäftigte und ihre Familien',
            ],
          },
          topicKey: 'business',
          enquireLabel: 'Unternehmensanfrage senden',
        },
        {
          id: 'aufenthaltstitel',
          title: 'Verlängerung, Zweckänderung und Daueraufenthalt',
          paragraphs: [
            'Welcher Aufenthaltstitel in Betracht kommt, richtet sich nach dem Aufenthaltszweck: Erwerbstätigkeit, Familie, Ausbildung oder dauerhafte Niederlassung. In Wien führt die Magistratsabteilung 35 (MA\u00a035) die Verfahren nach dem Niederlassungs- und Aufenthaltsgesetz (NAG).',
            'Erstanträge sind grundsätzlich vor der Einreise bei der zuständigen österreichischen Botschaft oder dem Konsulat zu stellen; eine Antragstellung im Inland ist nur in gesetzlich geregelten Fällen zulässig. Verlängerungsanträge müssen vor Ablauf des bestehenden Titels eingebracht werden.',
          ],
          list: {
            intro: 'Wir unterstützen Sie insbesondere bei:',
            items: [
              'vollständig belegten Verlängerungsanträgen',
              'Zweckänderungen, etwa nach Studienabschluss auf eine Rot-Weiß-Rot-Karte',
              'dem Wechsel auf den unbefristeten Titel Daueraufenthalt EU nach fünf Jahren Niederlassung',
            ],
          },
          topicKey: 'permit',
          enquireLabel: 'Beratungstermin zum Aufenthaltstitel anfragen',
        },
        {
          id: 'wartezeit',
          title: 'Wenn die MA\u00a035 noch nicht entschieden hat',
          paragraphs: [
            'Dauert ein Verfahren ungewöhnlich lange, sichten wir Antragsdatum, Geschäftszahl und den bisherigen Schriftverkehr mit der Behörde. Wir klären, ob noch Verbesserungsaufträge offen sind, wann die gesetzliche Entscheidungsfrist abläuft und ob eine Säumnisbeschwerde das Verfahren voranbringt.',
            'Betrifft die Verzögerung eine Einbürgerung? Lesen Sie dazu den Abschnitt <a href="../staatsbuergerschaft/#saeumnis">Wartezeit und Säumnisbeschwerde im Staatsbürgerschaftsverfahren</a>.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Anfrage wegen langer Wartezeit senden',
        },
        {
          id: 'beschwerde',
          title: 'Bescheid erhalten: Beschwerde und Rechtsmittel',
          paragraphs: [
            'Über Beschwerden gegen Bescheide der MA\u00a035 entscheidet das Verwaltungsgericht Wien, über Beschwerden gegen Bescheide des Bundesamts für Fremdenwesen und Asyl (BFA) das Bundesverwaltungsgericht. Gegen deren Erkenntnisse stehen Revision an den Verwaltungsgerichtshof und Beschwerde an den Verfassungsgerichtshof offen.',
            'Die Beschwerdefrist beträgt meist vier Wochen, in einzelnen BFA-Verfahren deutlich weniger. Bewahren Sie das Kuvert oder den Abholschein auf: Wurde das Schriftstück beim Postamt hinterlegt, beginnt die Frist regelmäßig schon mit dem ersten Tag der Abholfrist zu laufen.',
            'Steht eine Rückkehrentscheidung im Raum, kommt der Abwägung nach Art\u00a08 EMRK besonderes Gewicht zu. Privat- und Familienleben sowie die berufliche Verankerung in Österreich müssen dann sorgfältig dargelegt werden.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Bescheid prüfen lassen',
        },
      ],
      faq: [
        {
          q: 'Kann ich mit der Niederlassungsbewilligung „ausgenommen Erwerbstätigkeit“ in Österreich arbeiten?',
          a: 'Nein. Der Titel setzt voraus, dass Sie von eigenen Mitteln leben, und erlaubt keine Erwerbstätigkeit in Österreich. Wer hier eine Tätigkeit aufnehmen möchte, braucht einen anderen Titel, etwa eine Rot-Weiß-Rot-Karte. Ein Zweckwechsel sollte vorab geprüft werden.',
        },
        {
          q: 'Kann ich mit der Rot-Weiß-Rot-Karte den Arbeitgeber wechseln?',
          a: 'Die Rot-Weiß-Rot-Karte ist während der ersten zwei Jahre an einen konkreten Arbeitgeber gebunden. Ein Wechsel erfordert grundsätzlich eine neue Zulassung, bevor Sie die neue Stelle antreten. Klären Sie die Voraussetzungen daher vor einer Kündigung.',
        },
        {
          q: 'Welches Einkommen muss für den Familiennachzug nachgewiesen werden?',
          a: 'Nachzuweisen sind feste und regelmäßige eigene Einkünfte, die eine Inanspruchnahme von Sozialhilfe ausschließen (§\u00a011\u00a0Abs\u00a05\u00a0NAG). Richtschnur sind die jährlich angepassten Ausgleichszulagenrichtsätze nach §\u00a0293\u00a0ASVG, erhöht um regelmäßige Belastungen wie Miete, Kreditraten oder Unterhaltspflichten. Ein Betrag in Höhe der freien Station (§\u00a0292\u00a0Abs\u00a03\u00a0ASVG) bleibt dabei unberücksichtigt.',
        },
        {
          q: 'Was bedeutet der Aufenthaltstitel Daueraufenthalt EU?',
          a: 'Er verleiht Drittstaatsangehörigen nach fünf Jahren ununterbrochener rechtmäßiger Niederlassung ein unbefristetes Aufenthaltsrecht samt freiem Arbeitsmarktzugang, sofern auch Modul 2 der Integrationsvereinbarung (Deutsch auf Niveau B1) erfüllt ist. Nur die Karte selbst wird alle fünf Jahre erneuert.',
        },
      ],
      cta: {
        title: 'Planen Sie den Umzug nach Österreich, für sich oder für Ihr Team?',
        text: 'Schildern Sie kurz Ihr Vorhaben. Wir melden uns persönlich mit einer ersten Einschätzung.',
      },
    },

    staatsbuergerschaft: {
      slug: 'staatsbuergerschaft',
      navLabel: 'Staatsbürgerschaft',
      meta: {
        title: 'Anwalt für Staatsbürgerschaft in Wien | Dr. Metin Akyürek',
        description:
          'Einbürgerung, Verleihung im besonderen Interesse der Republik, Beibehaltung für Österreicher im Ausland und Verfahren vor der MA\u00a035 und dem Verwaltungsgericht.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Staats\u00adbürger\u00adschaft und Ein\u00adbürgerung',
      lead: 'Wir prüfen vorab, ob und auf welchem Weg Ihnen die österreichische Staatsbürgerschaft offensteht, begleiten das Verfahren vor der MA\u00a035 und beraten Österreicherinnen und Österreicher, die eine weitere Staatsangehörigkeit annehmen möchten.',
      imageAlt: 'Das Wiener Rathaus mit seinem Mittelturm vor blauem Himmel',
      keyFactsTitle: 'Eckpunkte im Staatsbürgerschaftsrecht',
      keyFacts: [
        { term: 'Aufenthaltsdauer (§§\u00a010, 11a StbG)', detail: 'Regelmäßig zehn Jahre (davon fünf niedergelassen); in Sonderfällen sechs Jahre.' },
        { term: 'Besonderes Interesse (§\u00a010\u00a0Abs\u00a06\u00a0StbG)', detail: 'Bestätigung durch die Bundesregierung im Einzelfall; kein Rechtsanspruch.' },
        { term: 'Beibehaltung (§\u00a028\u00a0StbG)', detail: 'Muss vor Annahme einer fremden Staatsangehörigkeit beantragt und bewilligt sein.' },
        { term: 'Entscheidungsfrist (§\u00a073\u00a0AVG)', detail: 'Sechs Monate ab Antrag; danach ist eine Säumnisbeschwerde prüfbar.' },
      ],
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Voraussetzungen der Einbürgerung',
          paragraphs: [
            'Der häufigste Weg zur Verleihung setzt zehn Jahre rechtmäßigen und ununterbrochenen Aufenthalt in Österreich voraus, davon mindestens fünf Jahre mit einem Aufenthaltstitel, der zur Niederlassung berechtigt. Bei besonders nachhaltiger Integration, für Ehegatten österreichischer Staatsbürger oder für EWR-Bürger bestehen verkürzte Fristen ab sechs Jahren.',
          ],
          list: {
            intro: 'Daneben prüft die Behörde unter anderem:',
            items: [
              'einen hinreichend gesicherten Lebensunterhalt über den gesetzlichen Durchrechnungszeitraum',
              'Deutschkenntnisse (in der Regel Niveau B1, bei sechs Jahren teils B2) sowie die Staatsbürgerschaftsprüfung',
              'Unbescholtenheit ohne relevante gerichtliche Verurteilungen oder gravierende Verwaltungsübertretungen',
              'grundsätzlich das Ausscheiden aus der bisherigen Staatsangehörigkeit nach erfolgter Zusicherung',
            ],
          },
          note: 'Für Verfolgte des NS-Regimes und deren direkte Nachkommen besteht ein eigenes, gebührenfreies Anzeigeverfahren (§\u00a058c StbG) ohne Aufgabe der bisherigen Staatsangehörigkeit.',
          topicKey: 'citizenship',
          enquireLabel: 'Voraussetzungen der Einbürgerung prüfen lassen',
        },
        {
          id: 'besonderes-interesse',
          title: 'Verleihung im besonderen Interesse der Republik',
          paragraphs: [
            'Neben der Einbürgerung nach Aufenthaltsdauer kennt das Gesetz einen Sonderweg: Die Staatsbürgerschaft kann verliehen werden, wenn die Bundesregierung bestätigt, dass dies wegen bereits erbrachter und noch zu erwartender außerordentlicher Leistungen im besonderen Interesse der Republik liegt (§\u00a010\u00a0Abs\u00a06\u00a0StbG). Die Leistungen müssen in ihrem Bereich weit über dem Durchschnitt liegen.',
            'Eine Staatsbürgerschaft gegen eine festgelegte Investition gibt es in Österreich nicht, und auf die Bestätigung besteht kein Rechtsanspruch. Wir prüfen mit Ihnen offen, ob ein Antrag Aussicht hat, und bereiten ihn für die zuständige Landesregierung vor.',
          ],
          topicKey: 'citizenship',
          enquireLabel: 'Vertrauliche Einschätzung anfragen',
        },
        {
          id: 'feststellung',
          title: 'Beibehaltung und Feststellung der Staatsbürgerschaft',
          paragraphs: [
            'Wer freiwillig eine fremde Staatsangehörigkeit annimmt, verliert kraft Gesetzes die österreichische Staatsbürgerschaft, sofern die Beibehaltung nicht schon vor dem Erwerb schriftlich bewilligt wurde (§§\u00a027 und 28\u00a0StbG). Das betrifft häufig Österreicherinnen und Österreicher, die im Ausland leben, arbeiten oder dort ein Unternehmen führen.',
            'Ist unklar, ob die österreichische Staatsbürgerschaft besteht, klärt dies ein behördliches Feststellungsverfahren. Wir beraten und vertreten Sie bei Anträgen auf Beibehaltung sowie in Feststellungsverfahren.',
          ],
          topicKey: 'retention',
          enquireLabel: 'Anfrage zu Beibehaltung oder Feststellung senden',
        },
        {
          id: 'ablauf',
          title: 'Das Verfahren bei der MA\u00a035',
          paragraphs: [
            'In Wien führt die MA\u00a035 die Einbürgerungsverfahren. Nach Antragstellung prüft die Behörde lückenlos Aufenthaltszeiten, Einkommensnachweise und Strafregisterauskünfte. Unvollständige Unterlagen oder unklare Einkommensberechnungen verzögern Verfahren oft um viele Monate.',
          ],
          list: {
            intro: 'Dabei begleiten wir Sie Schritt für Schritt:',
            items: [
              'Vorabprüfung sämtlicher Aufenthaltszeiten, Einkommensmonate und allfälliger Verwaltungsstrafen vor Antragstellung',
              'Strukturierung der Unterlagen samt Klärung erforderlicher Beglaubigungen und Übersetzungen',
              'juristische Stellungnahmen im Rahmen des Parteiengehörs, falls die Behörde Einwände erhebt',
              'Begleitung vom Zusicherungsbescheid bis zum Nachweis der Entlassung aus dem bisherigen Staatsverband',
            ],
          },
          topicKey: 'citizenship',
          enquireLabel: 'Beratungstermin zum MA-35-Verfahren anfragen',
        },
        {
          id: 'saeumnis',
          title: 'Lange Verfahrensdauer: Säumnisbeschwerde',
          paragraphs: [
            'Über einen Staatsbürgerschaftsantrag hat die Behörde grundsätzlich binnen sechs Monaten zu entscheiden (§\u00a073\u00a0AVG). Bleibt die Entscheidung aus, kann Säumnisbeschwerde an das Verwaltungsgericht Wien erhoben werden (§\u00a08\u00a0VwGVG). Sie wird bei der MA\u00a035 eingebracht; holt die Behörde den Bescheid nicht innerhalb von drei Monaten nach, geht die Zuständigkeit auf das Gericht über.',
            'Voraussetzung einer erfolgreichen Säumnisbeschwerde ist, dass die Verzögerung überwiegend im Verantwortungsbereich der Behörde liegt. Wir nehmen daher nach Möglichkeit vorab Akteneinsicht und prüfen, ob sämtliche Unterlagen vollständig vorliegen.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Säumnisbeschwerde prüfen lassen',
        },
        {
          id: 'beschwerde',
          title: 'Ablehnender Bescheid: Beschwerde an das Verwaltungsgericht',
          paragraphs: [
            'Weist die MA\u00a035 einen Einbürgerungsantrag ab, steht innerhalb von vier Wochen ab Zustellung die Beschwerde an das Verwaltungsgericht Wien offen. Im Anschluss kommen Revision an den Verwaltungsgerichtshof sowie bei Grundrechtsfragen Beschwerde an den Verfassungsgerichtshof in Betracht.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Ablehnenden Bescheid prüfen lassen',
        },
      ],
      faq: [
        {
          q: 'Gibt es die Staatsbürgerschaft gegen eine Investition?',
          a: 'Nein. Eine Verleihung allein gegen eine festgelegte Investition sieht das österreichische Recht nicht vor. Der Sonderweg nach §\u00a010\u00a0Abs\u00a06\u00a0StbG setzt außerordentliche Leistungen im besonderen Interesse der Republik voraus, die die Bundesregierung im Einzelfall bestätigt.',
        },
        {
          q: 'Wie lange dauert ein Staatsbürgerschaftsverfahren in Wien?',
          a: 'Gesetzlich beträgt die Entscheidungsfrist sechs Monate (§\u00a073\u00a0AVG). Tatsächlich dauern Verfahren in Wien häufig länger, insbesondere wenn Dokumente nachgefordert werden. Eine sorgfältig geprüfte und vollständige Einreichung reduziert Rückfragen erheblich.',
        },
        {
          q: 'Muss ich meine bisherige Staatsbürgerschaft aufgeben?',
          a: 'Das österreichische Staatsbürgerschaftsrecht sieht grundsätzlich die Vermeidung von Doppelstaatsbürgerschaften vor. Nach der Zusicherung haben Sie in der Regel zwei Jahre Zeit, aus der bisherigen Staatsangehörigkeit auszuscheiden. Gesetzliche Ausnahmen gelten unter anderem bei Unmöglichkeit oder Unzumutbarkeit sowie bei Anzeigen nach §\u00a058c StbG.',
        },
        {
          q: 'Mit welchen Gebühren ist bei der Einbürgerung zu rechnen?',
          a: 'Neben Bundesgebühren fallen Wiener Landesverwaltungsabgaben an, deren Höhe vom jeweiligen Verleihungstatbestand abhängt. Hinzu kommen Kosten für Urkunden, Apostillen und beglaubigte Übersetzungen. Wir nennen Ihnen die aktuellen Sätze im Erstgespräch.',
        },
      ],
      cta: {
        title: 'Planen Sie die Einbürgerung oder die Beibehaltung Ihrer Staatsbürgerschaft?',
        text: 'Wir prüfen Ihre Ausgangslage vertraulich und nennen Ihnen den Weg, der rechtlich offensteht.',
      },
    },
  },

  about: {
    eyebrow: 'Die Kanzlei',
    h1: 'Dr. Metin Akyürek',
    lead: 'Gründer und Geschäftsführer der Akyürek Rechtsanwalts GmbH, Rechtsanwalt in Wien seit 2013.',
    portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt in Wien, im dunkelblauen Sakko',
    intro: [
      'Die Akyürek Rechtsanwalts GmbH ist eine Kanzlei für österreichisches öffentliches Recht in Wien, insbesondere für Aufenthalt, Niederlassung und Staatsbürgerschaft. Dr. Metin Akyürek ist seit 2013 selbständiger Rechtsanwalt in Wien und führt seine Kanzlei seit 2026 als GmbH.',
      'Vor seiner Zulassung als Rechtsanwalt war er Universitätsassistent am Fachbereich Öffentliches Recht der Universität Salzburg sowie Schriftführer am Verfassungsgerichtshof in Wien. Dort hat er aus nächster Nähe erfahren, nach welchen Maßstäben Behörden und Höchstgerichte Verfahren beurteilen. Diese Erfahrung fließt heute in jedes Mandat ein.',
      'Darüber hinaus berät die Kanzlei Unternehmen bei der Ansiedelung in Österreich und bei Aufenthaltstiteln für Führungskräfte und Fachkräfte.',
    ],
    focusTitle: 'Tätigkeitsschwerpunkte',
    focus: [
      'Fremden- und Aufenthaltsrecht',
      'Österreichisches Staatsbürgerschaftsrecht',
      'Verwaltungsrecht und öffentliches Wirtschaftsrecht',
      'Europarecht',
      'Betriebsansiedelung und Mitarbeiterentsendung',
    ],
    cvTitle: 'Beruflicher Werdegang',
    cv: [
      { when: '2026', what: 'Gesellschafter und Geschäftsführer der Akyürek Rechtsanwalts GmbH, Wien' },
      { when: 'seit 2013', what: 'Selbständiger Rechtsanwalt in Wien' },
      { when: '2012', what: 'Rechtsanwaltsprüfung mit Auszeichnung' },
      { when: '2010 bis 2013', what: 'Rechtsanwaltsanwärter in Wiener Wirtschaftskanzleien' },
      { when: '2009 bis 2012', what: 'Mitglied des Menschenrechtsbeirats' },
      {
        when: 'ab 2009',
        what: 'Lehrtätigkeit an der Universität Salzburg und der Donau-Universität Krems',
        tbc: 'aktueller Stand der Lehrtätigkeit',
      },
      { when: '2006 bis 2008', what: 'Schriftführer am Verfassungsgerichtshof; Dienstprüfung 2008' },
      { when: '2003', what: 'Doktorat der Rechtswissenschaften (Dr. iur.), Universität Salzburg' },
      { when: '2001 bis 2009', what: 'Universitätsassistent an der Universität Salzburg (mit Unterbrechung)' },
      { when: '2000', what: 'Diplomstudium der Rechtswissenschaften (Mag. iur.), Universität Salzburg' },
    ],
    publicationsTitle: 'Ausgewählte Publikationen',
    publications: [
      {
        text: 'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder. Zeitschrift für öffentliches Recht (ZÖR) 62 (2007), 595–610.',
        url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
        linkLabel: 'Fachbeitrag bei Springer öffnen',
      },
      {
        text: 'Rechtsgutachten (Mitautor): Ist die Schlechterstellung von Angehörigen von Österreichern im Vergleich zu Angehörigen von „EWR-Bürgern, die ihr Recht auf Freizügigkeit in Anspruch nehmen“, wie sie im FPG, NAG und im AuslBG anzutreffen ist, aus verfassungsrechtlicher Sicht zulässig? Universität Salzburg, Fachbereich Öffentliches Recht, Mai 2006.',
        url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
        linkLabel: 'Rechtsgutachten als PDF öffnen',
      },
    ],
    principlesTitle: 'Unsere Arbeitsweise',
    principles: [
      {
        title: 'Offene Einschätzung',
        text: 'Sie erfahren offen, wie Ihre Rechtslage aussieht, welche Fristen gelten und welche Kosten entstehen.',
      },
      {
        title: 'Verfassungs- und verwaltungsrechtliche Sorgfalt',
        text: 'Wir prüfen Zustelldaten, Nachweise und Bescheidbegründungen bis ins Detail, weil im Verwaltungsverfahren oft Feinheiten entscheiden.',
      },
      {
        title: 'Diskretion',
        text: 'Was Sie uns anvertrauen, schützt die anwaltliche Verschwiegenheit. Auskünfte erhalten nur Personen, die Sie dazu ermächtigen.',
      },
    ],
    languagesTitle: 'Sprachen',
    languagesText:
      'Dr. Akyürek berät auf Deutsch und Türkisch, beides auf muttersprachlichem Niveau, sowie verhandlungssicher auf Englisch.',
    languagesTbc: 'Beratungssprachen',
    membershipTitle: 'Kammerzugehörigkeit',
    membershipText:
      'Mitglied der Rechtsanwaltskammer Wien. Es gelten die Rechtsanwaltsordnung (RAO) sowie die Richtlinien für die Ausübung des Rechtsanwaltsberufes (RL-BA).',
    cta: {
      title: 'Besprechen wir Ihr Vorhaben',
      text: 'Im ersten Gespräch klären wir Ihr Ziel, den rechtlichen Weg dorthin und den Zeitrahmen.',
    },
  },

  contact: {
    meeting:
      'Schildern Sie kurz Ihr Vorhaben. Das Absenden des Formulars reserviert noch keinen fixen Termin; die Kanzlei meldet sich zur Terminabstimmung bei Ihnen, für ein Gespräch in der Kanzlei oder per Videocall.',
    preview: 'Vorschaumodus: Sie können das Formular vollständig testen. Es werden derzeit keine Daten versendet.',
    eyebrow: 'Kontakt',
    h1: 'Beratungstermin vereinbaren',
    lead: 'Im ersten Gespräch klären wir Ihr Ziel, die rechtlichen Wege nach Österreich und den Zeitrahmen. Alles, was Sie uns schildern, unterliegt der anwaltlichen Verschwiegenheit.',
    deadlineHint: 'Wurde Ihnen ein Bescheid mit laufender Frist zugestellt? Dann rufen Sie bitte direkt an:',
    detailsTitle: 'Kanzleidaten',
    formTitle: 'Anfrage senden',
    mapTitle: 'Anfahrt',
  },

  form: {
    name: 'Vor- und Nachname',
    email: 'E-Mail-Adresse',
    phone: 'Telefonnummer',
    optional: 'optional',
    required: 'Pflichtfeld',
    topic: 'Ihr Anliegen',
    topicChoose: 'Bitte Thema wählen',
    topics: [
      { key: 'private', label: 'Niederlassung ohne Erwerbstätigkeit' },
      { key: 'family', label: 'Familiennachzug' },
      { key: 'rwr', label: 'Führungskräfte und Spezialisten (Rot-Weiß-Rot-Karte, Blaue Karte EU, ICT)' },
      { key: 'business', label: 'Unternehmen: Ansiedelung, Entsendung, laufende Betreuung' },
      { key: 'citizenship', label: 'Staatsbürgerschaft und Einbürgerung' },
      { key: 'retention', label: 'Beibehaltung oder Feststellung der Staatsbürgerschaft' },
      { key: 'permit', label: 'Verlängerung oder Zweckänderung eines Aufenthaltstitels' },
      { key: 'delay', label: 'Lange Verfahrensdauer / Säumnisbeschwerde' },
      { key: 'appeal', label: 'Beschwerde gegen einen Bescheid' },
      { key: 'other', label: 'Sonstiges öffentlich-rechtliches Anliegen' },
    ],
    topicPrefilledHint: 'Das Thema wurde passend zu Ihrer Auswahl vorausgewählt.',
    deliveryDate: 'Zustelldatum eines Bescheids',
    deliveryDateHint: 'Falls Ihnen bereits ein Bescheid zugestellt wurde, hilft das Datum bei der Fristberechnung.',
    language: 'Beratungssprache',
    languages: ['Deutsch', 'Englisch', 'Türkisch'],
    message: 'Worum geht es?',
    messageHint: 'Einige Sätze genügen. Senden Sie bitte noch keine Dokumente; diese besprechen wir im Termin.',
    consent: 'Datenschutz',
    consentText:
      'Ich stimme der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage zu. Nähere Informationen stehen in der <a href="{privacy}">Datenschutzerklärung</a>.',
    noMandate: 'Allein durch das Absenden dieser Anfrage kommt noch kein Mandatsverhältnis zustande.',
    submit: 'Anfrage absenden',
    errorSummary: 'Bitte ergänzen oder korrigieren Sie die hervorgehobenen Felder.',
    errors: {
      name: 'Bitte geben Sie Ihren Namen ein.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@beispiel.at).',
      message: 'Bitte beschreiben Sie kurz Ihr Anliegen.',
      consent: 'Bitte bestätigen Sie den Datenschutzhinweis.',
    },
    unavailable:
      'Das Online-Formular ist momentan nicht aktiviert, Ihre Nachricht wurde nicht übertragen. Bitte rufen Sie an oder senden Sie eine E-Mail.',
    sending: 'Ihre Anfrage wird übertragen …',
    success:
      'Vielen Dank, Ihre Anfrage ist bei uns eingelangt. Wir melden uns so rasch wie möglich. Bei laufender Frist rufen Sie bitte zusätzlich an.',
    sendError:
      'Die Übertragung ist fehlgeschlagen. Bitte versuchen Sie es später erneut oder wenden Sie sich telefonisch beziehungsweise per E-Mail an die Kanzlei.',
    honeypot: 'Dieses Feld bitte nicht ausfüllen',
  },

  map: {
    title: 'Standort der Kanzlei',
    preview: 'Vergoldete Jugendstil-Inschrift „Köstlergasse 1 · Linke Wienzeile No 38“ über dem Hauseingang der Kanzlei',
    button: 'Karte laden (OpenStreetMap)',
    consentText:
      'Erst beim Klick auf „Karte laden“ wird eine Verbindung zur OpenStreetMap Foundation hergestellt und Ihre IP-Adresse übermittelt.',
    openExternal: 'Direkt bei OpenStreetMap öffnen',
    iframeTitle: 'Straßenkarte: Kanzleistandort Köstlergasse 1, 1060 Wien',
  },

  imprint: {
    h1: 'Impressum',
    intro:
      'Informationspflichten gemäß §\u00a05 E-Commerce-Gesetz (ECG) und §\u00a014 Unternehmensgesetzbuch (UGB) sowie Offenlegung gemäß §\u00a025 Mediengesetz (MedienG).',
    rows: {
      owner: 'Medieninhaber und Diensteanbieter',
      address: 'Kanzleianschrift',
      legalForm: 'Rechtsform',
      seat: 'Sitz der Gesellschaft',
      register: 'Firmenbuchnummer',
      registerCourt: 'Firmenbuchgericht',
      vatId: 'UID-Nummer',
      contact: 'Kontaktdaten',
      purpose: 'Unternehmensgegenstand',
      management: 'Geschäftsführer',
      shareholder: 'Gesellschafter',
      shareholderValue: 'Dr. Metin Akyürek (100 %)',
      title: 'Berufsbezeichnung',
      titleValue: 'Rechtsanwalt (verliehen in der Republik Österreich)',
      chamber: 'Zuständige Rechtsanwaltskammer',
      rules: 'Anwendbare berufsrechtliche Vorschriften',
      rulesValue:
        'Rechtsanwaltsordnung (RAO), Disziplinarstatut für Rechtsanwälte und Rechtsanwaltsanwärter (DSt), Rechtsanwaltstarifgesetz (RATG), Richtlinien für die Ausübung des Rechtsanwaltsberufes (RL-BA 2015) sowie Europäisches Rechtsanwaltsgesetz (EIRAG). Sämtliche Texte sind kostenfrei im <a href="https://www.ris.bka.gv.at" rel="noopener">Rechtsinformationssystem des Bundes (RIS)</a> sowie über den <a href="https://www.oerak.at" rel="noopener">Österreichischen Rechtsanwaltskammertag</a> abrufbar.',
      insurance: 'Berufshaftpflichtversicherung (§\u00a021a RAO)',
      direction: 'Grundlegende Richtung (§\u00a025\u00a0Abs\u00a04\u00a0MedienG)',
      directionValue:
        'Information über die Akyürek Rechtsanwalts GmbH, ihre Tätigkeitsschwerpunkte sowie allgemeine Fragen des österreichischen öffentlichen Rechts.',
    },
    disclaimerTitle: 'Haftungshinweis zu den Inhalten',
    disclaimer:
      'Sämtliche Texte dieser Website dienen ausschließlich der allgemeinen Information und stellen keine Rechtsberatung im Einzelfall dar. Trotz sorgfältiger Recherche wird keine Gewähr für Vollständigkeit und laufende Aktualität übernommen. Ein Mandatsverhältnis entsteht ausschließlich durch ausdrückliche Annahme.',
    linksTitle: 'Verweise auf externe Websites',
    links:
      'Für Inhalte verlinkter Websites Dritter sind ausschließlich deren jeweilige Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte erkennbar.',
    creditsTitle: 'Bild- und Schriftnachweise',
    creditsPortrait: 'Porträt Dr. Metin Akyürek',
    creditsFonts:
      'Schriftarten: Source Serif 4 und Source Sans 3 (SIL Open Font License 1.1), lokal ohne Drittanbieter-Verbindung eingebunden.',
    creditsStock:
      'Architekturfotografien von Wikimedia Commons unter freien Lizenzen, für diese Website zugeschnitten und komprimiert:',
  },

  privacy: {
    previewHosting:
      'Hinweis zur Entwurfsvorschau: Die öffentliche Vorschau läuft über GitHub Pages, wobei GitHub technisch notwendige Verbindungsdaten wie Ihre IP-Adresse verarbeitet. Eingaben im Vorschauformular werden nicht versendet. Die nachstehenden Angaben zu Cloudflare und Resend beschreiben den geplanten Echtbetrieb der Kanzleiwebsite.',
    h1: 'Datenschutzerklärung',
    updated: 'Stand: Dezember 2026',
    sections: [
      {
        title: '1. Verantwortlicher',
        paragraphs: [
          'Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist die Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Wien, Österreich (nachfolgend „wir“). Alle Kontaktdaten entnehmen Sie bitte unserem <a href="/impressum/">Impressum</a>.',
        ],
      },
      {
        title: '2. Grundsätze und anwaltliche Verschwiegenheit',
        paragraphs: [
          'Wir verarbeiten personenbezogene Daten streng nach den Vorgaben der DSGVO und des österreichischen Datenschutzgesetzes (DSG). Darüber hinaus unterliegen wir der gesetzlichen anwaltlichen Verschwiegenheitspflicht gemäß §\u00a09 Rechtsanwaltsordnung (RAO).',
        ],
      },
      {
        title: '3. Cookies und Analysewerkzeuge',
        paragraphs: [
          'Derzeit speichert diese Website keine Cookies und lädt weder Reichweitenmessung noch Tracking-Skripte oder externe Schriftdienste. Drittinhalte werden nur nachgeladen, wenn Sie aktiv die interaktive Straßenkarte anfordern.',
          'Künftig sollen Cookies und Analysewerkzeuge eingesetzt werden. Soweit diese nicht technisch notwendig sind, geschieht das nur mit Ihrer vorherigen Einwilligung, die Sie jederzeit widerrufen können (§\u00a0165\u00a0Abs\u00a03\u00a0TKG\u00a02021, Art\u00a06\u00a0Abs\u00a01\u00a0lit\u00a0a DSGVO). Vor dem Einsatz wird diese Datenschutzerklärung um die konkreten Dienste ergänzt.',
        ],
      },
      {
        title: '4. Bereitstellung der Website und Server-Protokolle',
        paragraphs: [
          'Im Echtbetrieb wird diese Website über Cloudflare Pages der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA, bereitgestellt. Zur Auslieferung und zur Abwehr von Angriffen verarbeitet Cloudflare technisch erforderliche Verbindungsdaten (IP-Adresse, Zeitpunkt, aufgerufene Adresse und Browser-Kennung).',
          'Rechtsgrundlage ist unser überwiegendes berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb gemäß Art\u00a06\u00a0Abs\u00a01 lit\u00a0f DSGVO. Cloudflare verfügt über eine aktive Zertifizierung nach dem EU-US Data Privacy Framework (Angemessenheitsbeschluss gemäß Art\u00a045\u00a0DSGVO).',
        ],
      },
      {
        title: '5. Kontaktaufnahme per Telefon, E-Mail oder Formular',
        paragraphs: [
          'Treten Sie per Telefon, E-Mail oder Kontaktformular an uns heran, verarbeiten wir Ihre mitgeteilten Daten (Name, Kontaktdaten, Anliegen und Nachricht) zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen nach Art\u00a06\u00a0Abs\u00a01 lit\u00a0b DSGVO sowie bei sensiblen Angaben Art\u00a09\u00a0Abs\u00a02 lit\u00a0f DSGVO (Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen).',
          'Formularanfragen werden über eine Serverfunktion bei Cloudflare entgegengenommen und über den E-Mail-Zustelldienst Resend (Resend, Inc., USA) als Auftragsverarbeiter gemäß Art\u00a028\u00a0DSGVO direkt an das Kanzleipostfach weitergeleitet. Eine Datenbank-Speicherung auf der Website findet nicht statt.',
          'Kommt kein Mandat zustande, löschen wir die Anfrage nach Abschluss der Bearbeitung, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
        ],
        tbc: 'Auftragsverarbeitungsvertrag und Drittlandtransfer-Grundlage für Resend (USA)',
      },
      {
        title: '6. Datenverarbeitung im Mandatsverhältnis',
        paragraphs: [
          'Im Rahmen eines erteilten Mandats verarbeiten wir jene personenbezogenen Daten, die für eine ordnungsgemäße Beratung, Vertretung und Abrechnung erforderlich sind (Art\u00a06\u00a0Abs\u00a01 lit\u00a0b und c DSGVO sowie Art\u00a09\u00a0Abs\u00a02 lit\u00a0f DSGVO). Handakten bewahren wir entsprechend den berufs- und abgabenrechtlichen Fristen auf (§\u00a012\u00a0RAO, §\u00a0132\u00a0BAO).',
        ],
      },
      {
        id: 'karte',
        title: '7. Interaktive Karte (OpenStreetMap)',
        paragraphs: [
          'Auf der Startseite und der Kontaktseite bieten wir eine Zwei-Klick-Karte von OpenStreetMap an. Erst wenn Sie aktiv auf „Karte laden“ klicken, baut Ihr Browser eine Verbindung zu Servern der OpenStreetMap Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich, auf und überträgt dabei unter anderem Ihre IP-Adresse.',
          'Rechtsgrundlage ist Ihre ausdrückliche Einwilligung gemäß Art\u00a06\u00a0Abs\u00a01 lit\u00a0a DSGVO. Durch Neuladen der Seite wird die Karte wieder deaktiviert. Für das Vereinigte Königreich liegt ein Angemessenheitsbeschluss der Europäischen Kommission nach Art\u00a045\u00a0DSGVO vor. Weitere Informationen: <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">Datenschutzhinweise der OpenStreetMap Foundation</a>.',
        ],
      },
      {
        title: '8. Ihre Betroffenenrechte',
        paragraphs: [
          'Ihnen stehen nach Maßgabe der gesetzlichen Bestimmungen die Rechte auf Auskunft (Art\u00a015\u00a0DSGVO), Berichtigung (Art\u00a016), Löschung (Art\u00a017), Einschränkung der Verarbeitung (Art\u00a018), Datenübertragbarkeit (Art\u00a020) sowie Widerspruch (Art\u00a021) zu. Erteilte Einwilligungen können Sie jederzeit für die Zukunft widerrufen (Art\u00a07\u00a0Abs\u00a03\u00a0DSGVO). Bitte beachten Sie, dass die anwaltliche Verschwiegenheitspflicht einzelne Betroffenenrechte gesetzlich einschränken kann.',
          'Darüber hinaus besteht ein Beschwerderecht bei der Österreichischen Datenschutzbehörde, Barichgasse 40–42, 1030 Wien, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.',
        ],
      },
      {
        title: '9. Datensicherheit',
        paragraphs: [
          'Der Aufruf dieser Website erfolgt ausschließlich über eine TLS-verschlüsselte HTTPS-Verbindung. Da unverschlüsselte Standard-E-Mails auf dem Transportweg mitgelesen werden können, vereinbaren wir für sensible Dokumente gerne einen geschützten Übermittlungsweg mit Ihnen.',
        ],
      },
    ],
  },
};
