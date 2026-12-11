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
    appointment: 'Erstgespräch anfragen',
    appointmentShort: 'Erstgespräch',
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
    about: 'Über mich',
    contact: 'Kontakt',
  },

  pages: {
    home: {
      title: 'Aufenthalt & Einbürgerung Wien | Dr. Metin Akyürek',
      description:
        'Rechtsanwalt in 1060 Wien für Aufenthaltstitel, Rot-Weiß-Rot-Karte, Familienzusammenführung und Staatsbürgerschaft. Vertretung vor MA\u00a035 und Gericht.',
    },
    about: {
      title: 'Dr. Metin Akyürek | Rechtsanwalt in 1060 Wien',
      description:
        'Rechtsanwalt seit 2013, zuvor Schriftführer am Verfassungsgerichtshof und Universitätsassistent in Salzburg. Fremden- und Staatsbürgerschaftsrecht.',
    },
    contact: {
      title: 'Erstgespräch in 1060 Wien | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Wien. Fragen Sie telefonisch, per E-Mail oder über das Formular nach einem Erstgespräch. Bei laufender Frist bitte anrufen.',
    },
    imprint: {
      title: 'Impressum | Akyürek Rechtsanwalts GmbH',
      description:
        'Impressum und Offenlegung der Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Wien, gemäß §\u00a05\u00a0ECG, §\u00a014\u00a0UGB und §\u00a025\u00a0MedienG.',
    },
    privacy: {
      title: 'Datenschutzerklärung | Akyürek Rechtsanwalts GmbH',
      description:
        'Datenschutzerklärung der Akyürek Rechtsanwalts GmbH: welche Daten verarbeitet werden, die Karte erst nach Klick und Ihre Rechte nach der DSGVO.',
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
      eyebrow: 'Rechtsanwaltskanzlei in Wien · 1060 Mariahilf',
      h1: 'Aufenthalt und Staats\u00adbürger\u00adschaft in Österreich',
      lead: 'Ich prüfe Ihren Antrag, gehe Verzögerungen bei der MA\u00a035 nach und vertrete Sie vor Gericht, wenn Sie einen Bescheid anfechten möchten.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Rechtsanwalt seit 2013 · zuvor Schriftführer am Verfassungsgerichtshof',
      },
      routesLabel: 'Direkt zu Ihrem Anliegen',
      routes: [
        { label: 'Aufenthaltstitel beantragen oder verlängern', practice: 'fremdenrecht', anchor: 'aufenthaltstitel' },
        { label: 'Österreichische Staatsbürgerschaft beantragen', practice: 'staatsbuergerschaft', anchor: 'voraussetzungen' },
        { label: 'Ich warte auf eine Entscheidung der MA\u00a035', practice: 'fremdenrecht', anchor: 'wartezeit' },
        { label: 'Ich habe einen Bescheid erhalten', practice: 'fremdenrecht', anchor: 'beschwerde' },
      ],
      reassurance: {
        confidential: 'Anwaltliche Verschwiegenheit',
        languages: 'Beratung auf Deutsch, Englisch und Türkisch',
      },
      feeLink: 'Was kostet das Erstgespräch?',
      portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt in Wien, im dunkelblauen Sakko vor hellem Hintergrund',
    },

    deadline: {
      title: 'Läuft eine Rechtsmittelfrist?',
      text: 'Die genaue Frist steht in der Rechtsmittelbelehrung am Ende Ihres Bescheids. Halten Sie beim Anruf bitte auch das Kuvert oder den Zustellnachweis bereit.',
      call: 'Kanzlei anrufen',
      more: 'Mehr zu Bescheid und Beschwerde',
    },

    situations: {
      eyebrow: 'Tätigkeitsschwerpunkte',
      title: 'Wobei ich Sie unterstütze',
      intro: 'Wählen Sie Ihr Anliegen, um mehr zu erfahren, oder senden Sie gleich eine Anfrage.',
      items: [
        {
          title: 'Bescheid erhalten: Was ist jetzt zu tun?',
          text: 'Gegen einen ablehnenden Bescheid ist Beschwerde an das Verwaltungsgericht möglich. Die Frist beträgt meist vier Wochen ab Zustellung.',
          note: 'Bewahren Sie den Bescheid samt Kuvert auf, weil das Zustelldatum den Fristlauf bestimmt.',
          figure: { value: '4 Wochen', label: 'übliche Beschwerdefrist ab Zustellung' },
          featured: true,
          practice: 'fremdenrecht',
          anchor: 'beschwerde',
          topicKey: 'appeal',
          enquireLabel: 'Bescheid prüfen lassen',
          icon: 'letter',
        },
        {
          title: 'Aufenthaltstitel beantragen oder verlängern',
          text: 'Ich kläre mit Ihnen, welcher Titel zu Ihrer Lebenssituation passt und welche Nachweise die Behörde verlangt.',
          practice: 'fremdenrecht',
          anchor: 'aufenthaltstitel',
          topicKey: 'permit',
          enquireLabel: 'Anfrage zum Aufenthaltstitel',
          icon: 'permit',
        },
        {
          title: 'Familie nach Österreich holen',
          text: 'Familienzusammenführung zu österreichischen Staatsbürgern, EWR-Bürgern und Drittstaatsangehörigen.',
          practice: 'fremdenrecht',
          anchor: 'familie',
          topicKey: 'family',
          enquireLabel: 'Anfrage zur Familienzusammenführung',
          icon: 'family',
        },
        {
          title: 'Rot-Weiß-Rot-Karte und Unternehmen',
          text: 'Zulassung von Fachkräften, Arbeitgeberwechsel, Betriebsansiedelung und grenzüberschreitende Entsendung.',
          practice: 'fremdenrecht',
          anchor: 'rot-weiss-rot-karte',
          topicKey: 'rwr',
          enquireLabel: 'Anfrage für Fachkräfte & Arbeitgeber',
          icon: 'work',
        },
        {
          title: 'Einbürgerung und lange Wartezeiten',
          text: 'Voraussetzungen der Staatsbürgerschaft, Begleitung vor der MA\u00a035 und Säumnisbeschwerde bei Untätigkeit.',
          practice: 'staatsbuergerschaft',
          anchor: 'saeumnis',
          topicKey: 'citizenship',
          enquireLabel: 'Anfrage zur Staatsbürgerschaft',
          icon: 'citizenship',
        },
      ],
    },

    credentials: {
      eyebrow: 'Werdegang',
      title: 'Erfahrung, die Sie nachprüfen können',
      intro:
        'Fremden- und Staatsbürgerschaftsrecht ist öffentliches Recht. Mein beruflicher Weg führte über die Universität und den Verfassungsgerichtshof in die eigene Kanzlei.',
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
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Beitrag zur Rechtsstellung drittstaatsangehöriger Familienmitglieder</a>, Zeitschrift für öffentliches Recht, 2007',
        },
        {
          year: 'seit 2013',
          label: 'Rechtsanwalt',
          text: 'Rechtsanwaltsprüfung mit Auszeichnung 2012, selbständiger Rechtsanwalt seit 2013',
        },
      ],
      sourceNote: 'Werdegang und Publikationen im Detail',
    },

    process: {
      eyebrow: 'Ablauf',
      title: 'So arbeiten wir zusammen',
      intro: 'Von der ersten Anfrage bis zur Vertretung wissen Sie jederzeit, wo Ihr Verfahren steht.',
      steps: [
        {
          title: 'Anfrage',
          text: 'Sie schildern Ihr Anliegen telefonisch, per E-Mail oder über das Formular. Geben Sie bitte gleich bekannt, ob eine Frist läuft.',
        },
        {
          title: 'Prüfung der Unterlagen',
          text: 'Ich sichte Bescheide, Anträge und Behördenschreiben und kläre, welche Fristen gelten und welche Dokumente noch fehlen.',
        },
        {
          title: 'Einschätzung und Honorar',
          text: 'Sie erhalten eine realistische Einschätzung Ihrer Möglichkeiten und wissen im Voraus, mit welchen Kosten Sie rechnen müssen.',
        },
        {
          title: 'Vertretung',
          text: 'Ich bringe Anträge ein, verfasse Stellungnahmen sowie Beschwerden und vertrete Sie vor der Behörde und dem Verwaltungsgericht.',
        },
      ],
      bringTitle: 'Was Sie zum ersten Termin mitbringen sollten',
      bring: [
        'Reisepass und aktuellen Aufenthaltstitel',
        'alle Schreiben und Bescheide der Behörde samt Kuvert, da das Zustelldatum die Frist bestimmt',
        'vorhandene Nachweise zu Einkommen, Mietvertrag und Krankenversicherung',
        'Geburts- und Heiratsurkunden samt allfälligen Übersetzungen',
      ],
      bringNote: 'Fehlt noch eine Unterlage? Kommen Sie trotzdem zum Termin. Wir besprechen gemeinsam, was nachgereicht werden kann.',
    },

    costs: {
      eyebrow: 'Honorar',
      title: 'Was kostet die Beratung?',
      intro: 'Erstgespräch, weitere Vertretung und staatliche Gebühren werden getrennt ausgewiesen.',
      models: [
        {
          title: 'Pauschalhonorar',
          text: 'Ein vorab vereinbarter Fixbetrag für einen klar abgegrenzten Auftrag, etwa eine Antragstellung oder eine Bescheidbeschwerde.',
        },
        {
          title: 'Zeithonorar',
          text: 'Abrechnung nach dem tatsächlichen Zeitaufwand zu einem vorab vereinbarten Stundensatz.',
        },
        {
          title: 'Gesetzlicher Tarif',
          text: 'Abrechnung nach dem Rechtsanwaltstarifgesetz (RATG) sowie den Allgemeinen Honorar-Kriterien (AHK).',
        },
      ],
      fees: 'Staatliche Eingabe- und Verleihungsgebühren verrechnet die Behörde gesondert. Ich informiere Sie vorab über die zu erwartenden Abgaben.',
      firstMeeting:
        'Fragen Sie bei Ihrer Kontaktaufnahme gerne nach dem Honorar für das Erstgespräch. Im Termin klären wir Ihre Erfolgsaussichten und den Kostenrahmen einer weiteren Vertretung.',
      tbcNote: 'Honorarmodelle und Kosten des Erstgesprächs',
    },

    aboutCard: {
      label: 'Kanzlei auf einen Blick',
      facadeAlt: 'Vergoldetes Frauenmedaillon von Koloman Moser zwischen goldenen Palmzweigen an der Fassade des Otto-Wagner-Hauses Linke Wienzeile 38',
      items: [
        'Köstlergasse 1/23, 1060 Wien, im Otto-Wagner-Haus am Naschmarkt',
        'Beratung auf Deutsch, Englisch und Türkisch',
        'Mitglied der Rechtsanwaltskammer Wien',
      ],
    },

    about: {
      eyebrow: 'Über mich',
      title: 'Dr. Metin Akyürek',
      paragraphs: [
        'Meine Jahre an der Universität Salzburg und am Verfassungsgerichtshof prägen meine Arbeit bis heute. Ich prüfe jedes Verfahren konsequent vom Gesetz und von der Verfassung her und begleite Sie vom ersten Antrag bis zur Vertretung vor Behörden und Verwaltungsgerichten.',
      ],
      link: 'Mehr über meinen Werdegang',
      portraitAlt: 'Porträt von Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'Wie lange habe ich Zeit, gegen einen Bescheid Beschwerde zu erheben?',
        a: 'In den meisten Verfahren nach dem Niederlassungs- und Aufenthaltsgesetz (NAG) sowie dem Staatsbürgerschaftsgesetz (StbG) beträgt die Beschwerdefrist vier Wochen ab Zustellung des Bescheids (§\u00a07\u00a0Abs\u00a04\u00a0VwGVG). In bestimmten Verfahren vor dem BFA ist sie kürzer. Maßgeblich ist die Rechtsmittelbelehrung am Ende des Bescheids. Melden Sie sich bitte möglichst rasch nach Erhalt.',
      },
      {
        q: 'Was kann ich tun, wenn die MA\u00a035 über meinen Antrag nicht entscheidet?',
        a: 'Die Behörde hat grundsätzlich innerhalb von sechs Monaten zu entscheiden (§\u00a073\u00a0AVG). Ist diese Frist abgelaufen, kann Säumnisbeschwerde an das Verwaltungsgericht Wien erhoben werden (§\u00a08\u00a0VwGVG). Da die Beschwerde nur Erfolg hat, wenn die Verzögerung überwiegend auf die Behörde zurückgeht, prüfe ich zuvor den Aktenstand.',
      },
      {
        q: 'Wann muss ich meinen Aufenthaltstitel verlängern?',
        a: 'Der Verlängerungsantrag muss vor Ablauf der Gültigkeit eingebracht werden, frühestens jedoch drei Monate davor (§\u00a024\u00a0Abs\u00a01\u00a0NAG). Mit einem rechtzeitigen Antrag halten Sie sich bis zur Entscheidung weiterhin rechtmäßig in Österreich auf. Ein verspäteter Antrag gilt grundsätzlich als Erstantrag.',
      },
      {
        q: 'Brauche ich für einen Antrag bei der MA\u00a035 zwingend einen Rechtsanwalt?',
        a: 'Nein, eine anwaltliche Vertretung ist gesetzlich nicht vorgeschrieben. Empfehlenswert ist sie vor allem dann, wenn ein Antrag abgelehnt wurde, eine Frist läuft, das Verfahren seit Monaten stillsteht oder schwierige Fragen zu Einkommen, Aufenthaltslücken oder Verwaltungsstrafen bestehen.',
      },
      {
        q: 'Kann ein Unternehmen eine Fachkraft aus einem Drittstaat einstellen?',
        a: 'Ja, meist über die Rot-Weiß-Rot-Karte. Je nach Qualifikation gelten unterschiedliche Punktekriterien, etwa für Fachkräfte in Mangelberufen, sonstige Schlüsselkräfte oder Studienabsolventen, die das Arbeitsmarktservice (AMS) prüft. Ich begleite Arbeitgeber und Fachkräfte durch das gesamte Zulassungsverfahren.',
      },
      {
        q: 'Wie erfahre ich, was meine Vertretung kosten wird?',
        a: 'Wir besprechen das Honorar offen, bevor ich für Sie tätig werde. Für klar abgegrenzte Verfahrensschritte biete ich nach Möglichkeit ein Pauschalhonorar an. Behördliche Gebühren kommen gesondert hinzu.',
      },
    ],

    faqAside: {
      title: 'Ihre Frage ist nicht dabei?',
      text: 'Rufen Sie an oder schildern Sie Ihr Anliegen kurz im Formular. Sie erhalten eine Rückmeldung zu den nächsten Schritten.',
    },

    location: {
      eyebrow: 'Standort',
      title: 'Kanzlei in 1060 Wien',
      intro: 'Die Kanzlei liegt im 6. Bezirk im Otto-Wagner-Haus an der Ecke Köstlergasse und Linke Wienzeile, unmittelbar beim Naschmarkt. Termine finden nach Vereinbarung statt.',
      privacyNote: 'Die Straßenkarte wird erst nach Ihrem Klick geladen.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'fremden-und-aufenthaltsrecht',
      navLabel: 'Fremden- & Aufenthaltsrecht',
      meta: {
        title: 'Anwalt Fremden- & Aufenthaltsrecht Wien | Dr. Akyürek',
        description:
          'Aufenthaltstitel, Rot-Weiß-Rot-Karte, Familienzusammenführung und Daueraufenthalt EU: Beratung und Vertretung vor MA\u00a035, BFA und Verwaltungsgericht.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Fremden- und Aufenthaltsrecht',
      lead: 'Wenn Sie in Österreich leben, arbeiten oder Ihre Familie nachholen möchten, kläre ich mit Ihnen den passenden Aufenthaltstitel, bereite die Unterlagen vor und vertrete Sie in Beschwerdeverfahren.',
      imageAlt: 'Eckturm des Otto-Wagner-Hauses Linke Wienzeile 38 mit vergoldetem Fassadenschmuck vor blauem Himmel',
      keyFactsTitle: 'Wichtige gesetzliche Fristen im Überblick',
      keyFacts: [
        { term: 'Verlängerungsantrag (§\u00a024\u00a0Abs\u00a01\u00a0NAG)', detail: 'Vor Ablauf der Karte einbringen, frühestens drei Monate vor Gültigkeitsende.' },
        { term: 'Entscheidungsfrist (§\u00a073\u00a0AVG)', detail: 'Grundsätzlich sechs Monate; danach kommt eine Säumnisbeschwerde in Betracht.' },
        { term: 'Bescheidbeschwerde (§\u00a07\u00a0Abs\u00a04\u00a0VwGVG)', detail: 'Regelmäßig vier Wochen ab Zustellung; vor dem BFA teils kürzere Fristen.' },
        { term: 'Daueraufenthalt EU (§\u00a045\u00a0NAG)', detail: 'Nach fünf Jahren ununterbrochener Niederlassung und erfülltem Modul 2 (Deutsch B1).' },
      ],
      sections: [
        {
          id: 'aufenthaltstitel',
          title: 'Aufenthaltstitel beantragen und verlängern',
          paragraphs: [
            'Welcher Aufenthaltstitel in Betracht kommt, richtet sich nach Ihrem Aufenthaltszweck: Erwerbstätigkeit, Familie, Ausbildung oder dauerhafte Niederlassung. In Wien führt die Magistratsabteilung 35 (MA\u00a035) die Verfahren nach dem Niederlassungs- und Aufenthaltsgesetz (NAG).',
            'Erstanträge sind grundsätzlich vor der Einreise bei der zuständigen österreichischen Botschaft oder dem Konsulat im Ausland zu stellen. Eine Inlandsantragstellung ist nur in gesetzlich geregelten Fällen zulässig. Verlängerungsanträge müssen zwingend vor Ablauf des bestehenden Titels eingebracht werden.',
          ],
          list: {
            intro: 'Ich unterstütze Sie insbesondere bei:',
            items: [
              'der Auswahl des rechtlich passenden Aufenthaltstitels',
              'vollständig belegten Erst- und Verlängerungsanträgen',
              'Zweckänderungen, etwa nach Studienabschluss auf eine Rot-Weiß-Rot-Karte',
              'dem Wechsel auf den unbefristeten Titel Daueraufenthalt EU nach fünf Jahren Niederlassung',
            ],
          },
          topicKey: 'permit',
          enquireLabel: 'Erstgespräch zu Aufenthaltstitel anfragen',
        },
        {
          id: 'familie',
          title: 'Familienzusammenführung',
          paragraphs: [
            'Die Voraussetzungen für den Familiennachzug hängen davon ab, wer in Österreich lebt: österreichische Staatsbürger, freizügigkeitsberechtigte EWR- und Unionsbürger oder Drittstaatsangehörige mit eigenem Aufenthaltstitel.',
            'Regelmäßig verlangt die Behörde feste und ausreichende Einkünfte, einen Rechtsanspruch auf eine ortsübliche Wohnung, vollen Krankenversicherungsschutz sowie häufig bereits vor Zuzug einen Deutsch-Nachweis. Für bestimmte Konstellationen gelten zudem jährliche Quotenplätze.',
          ],
          note: 'Mit der Rechtsstellung drittstaatsangehöriger Familienangehöriger habe ich mich auch wissenschaftlich befasst, unter anderem in einem <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Aufsatz in der Zeitschrift für öffentliches Recht</a>.',
          topicKey: 'family',
          enquireLabel: 'Erstgespräch zur Familienzusammenführung anfragen',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Rot-Weiß-Rot-Karte und Fachkräfte',
          paragraphs: [
            'Über die Rot-Weiß-Rot-Karte erhalten qualifizierte Fachkräfte aus Drittstaaten kombinierten Zugang zu Aufenthalt und Arbeitsmarkt. Das Gesetz unterscheidet besonders Hochqualifizierte, Fachkräfte in Mangelberufen, sonstige Schlüsselkräfte, Studienabsolventen österreichischer Hochschulen sowie Stammmitarbeiter. Das Arbeitsmarktservice (AMS) beurteilt dabei Punkte und Gehaltsgrenzen.',
          ],
          list: {
            intro: 'Meine Leistungen für Fachkräfte und künftige Arbeitgeber:',
            items: [
              'Vorabprüfung der passenden Kategorie und der erreichbaren Punkte',
              'Antragseinbringung durch die Fachkraft oder direkt durch den Arbeitgeber',
              'Begleitung bei Arbeitgeberwechsel, Verlängerung und Umstieg auf die Rot-Weiß-Rot-Karte plus',
            ],
          },
          topicKey: 'rwr',
          enquireLabel: 'Erstgespräch zur Rot-Weiß-Rot-Karte anfragen',
        },
        {
          id: 'unternehmen',
          title: 'Für Unternehmen: Betriebsansiedelung und Entsendung',
          paragraphs: [
            'Ausländische Unternehmerinnen, Unternehmer und Gesellschaften berate ich bei der Ansiedelung in Österreich. Das umfasst die aufenthaltsrechtliche Absicherung von Gründern und Geschäftsführern ebenso wie die Gründung österreichischer Niederlassungen und die Entsendung von Personal.',
          ],
          list: {
            items: [
              'Aufenthaltstitel für selbständige Schlüsselkräfte und Start-up-Gründer',
              'Gründung von Zweigniederlassungen und Tochtergesellschaften in Österreich',
              'Entsendebewilligungen und grenzüberschreitender Personaleinsatz',
              'koordinierte Antragsverfahren für mehrere Beschäftigte',
            ],
          },
          topicKey: 'business',
          enquireLabel: 'Unternehmensanfrage senden',
        },
        {
          id: 'wartezeit',
          title: 'Wenn die MA\u00a035 noch nicht entschieden hat',
          paragraphs: [
            'Dauert ein Verfahren ungewöhnlich lange, sichte ich Ihr Antragsdatum, die Geschäftszahl und den bisherigen Schriftverkehr mit der Behörde. Ich kläre, ob noch Verbesserungsaufträge offen sind, wann die gesetzliche Entscheidungsfrist abläuft und ob eine Säumnisbeschwerde Ihr Verfahren beschleunigt.',
            'Betrifft die Verzögerung Ihre Einbürgerung? Lesen Sie dazu den Abschnitt <a href="../staatsbuergerschaft/#saeumnis">Wartezeit und Säumnisbeschwerde im Staatsbürgerschaftsverfahren</a>.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Anfrage wegen langer Wartezeit senden',
        },
        {
          id: 'beschwerde',
          title: 'Bescheid erhalten: Beschwerde und Rechtsmittel',
          paragraphs: [
            'Über Beschwerden gegen Bescheide der MA\u00a035 entscheidet das Verwaltungsgericht Wien, über Beschwerden gegen Bescheide des Bundesamts für Fremdenwesen und Asyl (BFA) das Bundesverwaltungsgericht. Gegen deren Erkenntnisse stehen Revision an den Verwaltungsgerichtshof und Beschwerde an den Verfassungsgerichtshof offen.',
            'Die Beschwerdefrist beträgt meist vier Wochen, in einzelnen BFA-Verfahren deutlich weniger. Bewahren Sie unbedingt das Kuvert oder den gelben Abholschein auf: Wurde das Schriftstück beim Postamt hinterlegt, beginnt die Frist regelmäßig schon mit dem ersten Tag der Abholfrist zu laufen.',
            'Droht eine Rückkehrentscheidung, kommt der Grundrechtsabwägung nach Art\u00a08 EMRK besonderes Gewicht zu. Ihr bestehendes Privat- und Familienleben sowie Ihre berufliche Integration in Österreich müssen sorgfältig dargelegt werden.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Bescheid jetzt prüfen lassen',
        },
      ],
      faq: [
        {
          q: 'Kann ich mit der Rot-Weiß-Rot-Karte den Arbeitgeber wechseln?',
          a: 'Die Rot-Weiß-Rot-Karte ist während der ersten zwei Jahre an einen konkreten Arbeitgeber gebunden. Ein Wechsel erfordert grundsätzlich einen neuen Zulassungsantrag, bevor Sie die neue Stelle antreten. Klären Sie die Voraussetzungen daher unbedingt vor einer Kündigung.',
        },
        {
          q: 'Welches Einkommen muss ich für die Familienzusammenführung nachweisen?',
          a: 'Nachzuweisen sind feste und regelmäßige eigene Einkünfte, die eine Inanspruchnahme von Sozialhilfe ausschließen (§\u00a011\u00a0Abs\u00a05\u00a0NAG). Richtschnur sind die jährlich angepassten Ausgleichszulagenrichtsätze nach §\u00a0293\u00a0ASVG, zuzüglich regelmäßiger Belastungen wie Miete, Kreditraten oder Unterhaltspflichten abzüglich des Werts der freien Station (§\u00a0292\u00a0Abs\u00a03\u00a0ASVG).',
        },
        {
          q: 'Was bedeutet der Aufenthaltstitel Daueraufenthalt EU?',
          a: 'Er verleiht Drittstaatsangehörigen nach fünf Jahren ununterbrochener rechtmäßiger Niederlassung ein unbefristetes Aufenthaltsrecht samt freiem Arbeitsmarktzugang, sofern auch Modul 2 der Integrationsvereinbarung (Deutsch auf Niveau B1) erfüllt ist. Nur die physische Karte wird alle fünf Jahre erneuert.',
        },
        {
          q: 'Was passiert, wenn ich die Verlängerungsfrist versäume?',
          a: 'Wird der Verlängerungsantrag erst nach Ablauf des Aufenthaltstitels gestellt, gilt er grundsätzlich als Erstantrag (§\u00a024\u00a0Abs\u00a01\u00a0NAG), sofern kein unabwendbares oder unvorhergesehenes Ereignis vorlag. Handeln Sie in einem solchen Fall sofort, da sehr kurze Wiedereinsetzungsfristen laufen können.',
        },
      ],
      cta: {
        title: 'Steht ein Antrag an oder haben Sie einen Bescheid erhalten?',
        text: 'Schildern Sie mir kurz Ihren Fall. Ich gebe Ihnen eine klare Rückmeldung zu den nächsten sinnvollen Schritten.',
      },
    },

    staatsbuergerschaft: {
      slug: 'staatsbuergerschaft',
      navLabel: 'Staatsbürgerschaft',
      meta: {
        title: 'Anwalt für Staatsbürgerschaft in Wien | Dr. Metin Akyürek',
        description:
          'Einbürgerung in Wien: Voraussetzungen, Verfahren bei der MA\u00a035, Säumnisbeschwerde bei langer Wartezeit und Beschwerde an das Verwaltungsgericht Wien.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Staats\u00adbürger\u00adschaft und Ein\u00adbürgerung in Wien',
      lead: 'Ich prüfe vorab, ob Sie sämtliche gesetzlichen Voraussetzungen für die österreichische Staatsbürgerschaft erfüllen, begleite Ihr Verfahren vor der MA\u00a035 und vertrete Sie bei langer Verfahrensdauer oder einem ablehnenden Bescheid.',
      imageAlt: 'Das Wiener Rathaus mit seinem Mittelturm vor blauem Himmel',
      keyFactsTitle: 'Eckpunkte im Staatsbürgerschaftsverfahren',
      keyFacts: [
        { term: 'Aufenthaltsdauer (§§\u00a010, 11a StbG)', detail: 'Regelmäßig zehn Jahre (davon fünf niedergelassen); in Sonderfällen sechs Jahre.' },
        { term: 'Lebensunterhalt (§\u00a010\u00a0Abs\u00a01\u00a0Z\u00a07\u00a0StbG)', detail: 'Durchschnittsnachweis über 36 Monate innerhalb der letzten sechs Jahre vor Antrag.' },
        { term: 'Entscheidungsfrist (§\u00a073\u00a0AVG)', detail: 'Sechs Monate ab vollständigem Antrag; danach Säumnisbeschwerde prüfbar.' },
        { term: 'Beibehaltung (§\u00a028\u00a0StbG)', detail: 'Vor Annahme einer fremden Staatsangehörigkeit zwingend vorab zu beantragen.' },
      ],
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Voraussetzungen der Einbürgerung',
          paragraphs: [
            'Der häufigste Weg zur Verleihung setzt zehn Jahre rechtmäßigen und ununterbrochenen Aufenthalt in Österreich voraus, wovon mindestens fünf Jahre auf eine Niederlassungsbewilligung entfallen müssen. Bei besonders nachhaltiger Integration, für Ehegatten österreichischer Staatsbürger oder für EWR-Bürger bestehen verkürzte Fristen ab sechs Jahren.',
          ],
          list: {
            intro: 'Daneben prüft die Behörde unter anderem folgende Kriterien:',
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
          id: 'ablauf',
          title: 'Das Verfahren bei der MA\u00a035',
          paragraphs: [
            'In Wien führt die MA\u00a035 die Einbürgerungsverfahren. Nach Antragstellung kontrolliert die Behörde lückenlos Ihre Aufenthaltszeiten, Einkommensnachweise und Strafregisterauskünfte. Unvollständige Unterlagen oder unklare Einkommensberechnungen verzögern Verfahren oft um viele Monate.',
          ],
          list: {
            intro: 'Dabei begleite ich Sie Schritt für Schritt:',
            items: [
              'Vorabprüfung sämtlicher Aufenthaltszeiten, Einkommensmonate und allfälliger Verwaltungsstrafen vor Antragstellung',
              'Strukturierung der Unterlagen samt Klärung erforderlicher Beglaubigungen und Übersetzungen',
              'juristische Stellungnahmen im Rahmen des Parteiengehörs, falls die Behörde Einwände erhebt',
              'Begleitung vom Zusicherungsbescheid bis zum Nachweis der Entlassung aus dem bisherigen Staatsverband',
            ],
          },
          topicKey: 'citizenship',
          enquireLabel: 'Erstgespräch zum MA-35-Verfahren anfragen',
        },
        {
          id: 'saeumnis',
          title: 'Lange Verfahrensdauer: Säumnisbeschwerde',
          paragraphs: [
            'Über einen Staatsbürgerschaftsantrag hat die Behörde grundsätzlich binnen sechs Monaten zu entscheiden (§\u00a073\u00a0AVG). Bleibt die Entscheidung aus, kann Säumnisbeschwerde an das Verwaltungsgericht Wien erhoben werden (§\u00a08\u00a0VwGVG). Sie wird bei der MA\u00a035 eingebracht; holt die Behörde den Bescheid nicht innerhalb von drei Monaten nach, geht die Zuständigkeit auf das Gericht über.',
            'Voraussetzung einer erfolgreichen Säumnisbeschwerde ist, dass die Verzögerung überwiegend im Verantwortungsbereich der Behörde liegt. Ich nehme daher nach Möglichkeit vorab Akteneinsicht und prüfe, ob sämtliche Unterlagen vollständig vorliegen.',
          ],
          topicKey: 'delay',
          enquireLabel: 'Säumnisbeschwerde prüfen lassen',
        },
        {
          id: 'beschwerde',
          title: 'Ablehnender Bescheid: Beschwerde an das Verwaltungsgericht',
          paragraphs: [
            'Weist die MA\u00a035 Ihren Einbürgerungsantrag ab, steht innerhalb von vier Wochen ab Zustellung die Beschwerde an das Verwaltungsgericht Wien offen. Im Anschluss kommen Revision an den Verwaltungsgerichtshof sowie bei Grundrechtsfragen Beschwerde an den Verfassungsgerichtshof in Betracht.',
          ],
          topicKey: 'appeal',
          enquireLabel: 'Ablehnenden Bescheid prüfen lassen',
        },
        {
          id: 'feststellung',
          title: 'Beibehaltung und Feststellung der Staatsbürgerschaft',
          paragraphs: [
            'Wer freiwillig eine fremde Staatsangehörigkeit annimmt, verliert kraft Gesetzes die österreichische Staatsbürgerschaft, sofern die Beibehaltung nicht schon vor dem Erwerb schriftlich bewilligt wurde (§§\u00a027 und 28\u00a0StbG). Ist unklar, ob die österreichische Staatsbürgerschaft besteht, klärt dies ein behördliches Feststellungsverfahren.',
            'Ich berate und vertrete Sie bei Anträgen auf Bewilligung der Beibehaltung sowie in Feststellungsverfahren.',
          ],
          topicKey: 'retention',
          enquireLabel: 'Anfrage zu Beibehaltung oder Feststellung senden',
        },
      ],
      faq: [
        {
          q: 'Wie lange dauert ein Staatsbürgerschaftsverfahren in Wien?',
          a: 'Gesetzlich beträgt die Entscheidungsfrist sechs Monate (§\u00a073\u00a0AVG). Tatsächlich dauern Verfahren in Wien häufig länger, insbesondere wenn Dokumente nachgefordert werden. Eine sorgfältig geprüfte und vollständige Einreichung reduziert Rückfragen erheblich.',
        },
        {
          q: 'Mit welchen Gebühren muss ich bei der Einbürgerung rechnen?',
          a: 'Neben Bundesgebühren fallen Wiener Landesverwaltungsabgaben an, deren Höhe vom jeweiligen Verleihungstatbestand abhängt. Hinzu kommen Kosten für Urkunden, Apostillen und beglaubigte Übersetzungen. Ich beziehe die aktuellen Gebührensätze in unsere Erstbesprechung ein.',
        },
        {
          q: 'Muss ich meine bisherige Staatsbürgerschaft aufgeben?',
          a: 'Das österreichische Staatsbürgerschaftsrecht sieht grundsätzlich die Vermeidung von Doppelstaatsbürgerschaften vor. Nach der Zusicherung haben Sie in der Regel zwei Jahre Zeit, aus der bisherigen Staatsangehörigkeit auszuscheiden. Gesetzliche Ausnahmen gelten unter anderem bei Unmöglichkeit oder Unzumutbarkeit sowie bei Anzeigen nach §\u00a058c StbG.',
        },
        {
          q: 'Ab wann kann ich eine Säumnisbeschwerde einbringen?',
          a: 'Frühestens sechs Monate nach Einlangen Ihres Antrags bei der MA\u00a035. Ob dieser Schritt im konkreten Zeitpunkt zweckmäßig ist, kläre ich anhand Ihres bisherigen Verfahrensverlaufs.',
        },
      ],
      cta: {
        title: 'Sie planen Ihre Einbürgerung oder warten bereits auf die MA\u00a035?',
        text: 'Ich prüfe Ihre Unterlagen und gebe Ihnen eine verlässliche Einschätzung Ihrer nächsten Schritte.',
      },
    },
  },

  about: {
    eyebrow: 'Über mich',
    h1: 'Dr. Metin Akyürek',
    lead: 'Rechtsanwalt in Wien mit den Schwerpunkten Fremden-, Aufenthalts- und Staatsbürgerschaftsrecht.',
    portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt in Wien, im dunkelblauen Sakko',
    intro: [
      'Seit 2013 bin ich selbständiger Rechtsanwalt in Wien. Seit 2026 führe ich meine Kanzlei als Akyürek Rechtsanwalts GmbH. Mein Schwerpunkt liegt im österreichischen öffentlichen Recht, insbesondere bei Aufenthaltstiteln und der Staatsbürgerschaft.',
      'Vor meiner Zulassung als Rechtsanwalt war ich Universitätsassistent am Fachbereich Öffentliches Recht der Universität Salzburg sowie Schriftführer am Verfassungsgerichtshof in Wien. Dort habe ich aus nächster Nähe erfahren, nach welchen Maßstäben Behörden und Höchstgerichte Verfahren beurteilen. Diese Erfahrung bringe ich heute in jedes Mandat ein.',
      'Darüber hinaus berate ich internationale Unternehmen und Gründer bei der Betriebsansiedelung sowie bei Aufenthaltsbewilligungen für Schlüsselkräfte.',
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
        text: 'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder. Zeitschrift für öffentliches Recht (ZÖR) 62 (2007), 595.',
        url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
        linkLabel: 'Fachbeitrag bei Springer öffnen',
      },
      {
        text: 'Rechtsgutachten zur Gleichbehandlung von Familienangehörigen österreichischer Staatsbürger und von EWR-Bürgern nach FPG, NAG und AuslBG. Universität Salzburg, Fachbereich Öffentliches Recht, 2006 (Mitautor).',
        url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
        linkLabel: 'Rechtsgutachten als PDF öffnen',
      },
    ],
    principlesTitle: 'Meine Arbeitsweise',
    principles: [
      {
        title: 'Offene Einschätzung',
        text: 'Sie erfahren offen, wie Ihre Rechtslage aussieht, welche Fristen gelten und welche Kosten entstehen.',
      },
      {
        title: 'Verfassungs- und verwaltungsrechtliche Sorgfalt',
        text: 'Ich prüfe Zustelldaten, Nachweise und Bescheidbegründungen bis ins Detail, weil im Verwaltungsverfahren oft Feinheiten entscheiden.',
      },
      {
        title: 'Verständliche Kommunikation',
        text: 'Juristische Schritte erkläre ich ohne Juristendeutsch, damit Sie jede Entscheidung nachvollziehen können.',
      },
    ],
    languagesTitle: 'Sprachen',
    languagesText:
      'Ich berate auf Deutsch und Türkisch auf muttersprachlichem Niveau sowie verhandlungssicher auf Englisch.',
    languagesTbc: 'Beratungssprachen',
    membershipTitle: 'Kammerzugehörigkeit',
    membershipText:
      'Mitglied der Rechtsanwaltskammer Wien. Es gelten die Rechtsanwaltsordnung (RAO) sowie die Richtlinien für die Ausübung des Rechtsanwaltsberufes (RL-BA).',
    cta: {
      title: 'Besprechen wir Ihr Anliegen persönlich',
      text: 'Im Erstgespräch klären wir Ihre Ausgangslage und die konkreten nächsten Schritte.',
    },
  },

  contact: {
    meeting:
      'Schildern Sie kurz Ihr Anliegen und erkundigen Sie sich gerne vorab nach dem Honorar für das Erstgespräch. Das Absenden des Formulars reserviert noch keinen fixen Termin; die Kanzlei meldet sich zeitnah zur Terminabstimmung bei Ihnen.',
    preview: 'Vorschaumodus: Sie können das Formular vollständig testen. Es werden derzeit keine Daten versendet.',
    eyebrow: 'Kontakt',
    h1: 'Ihr Erstgespräch in Wien',
    lead: 'Im ersten Gespräch ordnen wir Ihren Verfahrensstand ein, prüfen fehlende Unterlagen und legen die nächsten Schritte fest.',
    deadlineHint: 'Läuft bereits eine Rechtsmittelfrist nach Zustellung eines Bescheids? Bitte rufen Sie direkt an:',
    detailsTitle: 'Kanzleidaten',
    formTitle: 'Erstgespräch anfragen',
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
      { key: 'permit', label: 'Aufenthaltstitel (Erstantrag oder Verlängerung)' },
      { key: 'family', label: 'Familienzusammenführung' },
      { key: 'rwr', label: 'Rot-Weiß-Rot-Karte und Fachkräfte' },
      { key: 'business', label: 'Unternehmen, Betriebsansiedelung und Entsendung' },
      { key: 'citizenship', label: 'Österreichische Staatsbürgerschaft und Einbürgerung' },
      { key: 'delay', label: 'Lange Wartezeit / Säumnisbeschwerde (MA\u00a035)' },
      { key: 'appeal', label: 'Beschwerde gegen einen ablehnenden Bescheid' },
      { key: 'retention', label: 'Beibehaltung oder Feststellung der Staatsbürgerschaft' },
      { key: 'other', label: 'Sonstiges öffentlich-rechtliches Anliegen' },
    ],
    topicPrefilledHint: 'Das Thema wurde passend zu Ihrer Auswahl vorausgewählt.',
    deliveryDate: 'Zustelldatum des Bescheids',
    deliveryDateHint: 'Falls Ihnen bereits ein Bescheid zugestellt wurde, hilft das Datum bei der Fristberechnung.',
    language: 'Beratungssprache',
    languages: ['Deutsch', 'Englisch', 'Türkisch'],
    message: 'Wie kann ich Ihnen helfen?',
    messageHint: 'Einige kurze Sätze genügen. Nennen Sie bitte allfällige Fristen und bringen Sie Dokumente erst zum Termin mit.',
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
          'Darüber hinaus besteht ein Beschwerderecht bei der Österreichischen Datenschutzbehörde, Barichgasse 40 bis 42, 1030 Wien, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.',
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
