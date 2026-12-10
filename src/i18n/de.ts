import type { Dict } from './types';

/**
 * Deutsch (Österreich) – Standardsprache.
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
      'Stand: Dezember 2026. Diese Antworten sind allgemeine Informationen und ersetzen keine Beratung im Einzelfall.',
    demoBanner:
      'Demo-Version: Diese Website ist ein Entwurf. Mit „ZU BESTÄTIGEN“ markierte Angaben werden noch geprüft.',
    tbc: 'ZU BESTÄTIGEN',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-Mail',
    address: 'Adresse',
    hours: 'Öffnungszeiten',
    hoursMissing: 'Öffnungszeiten',
    transit: 'Öffentlich erreichbar',
    contactPerson: 'Ihr Ansprechpartner',
    externalLink: '(öffnet externe Website)',
    legal: 'Rechtliches',
    copyright: 'Akyürek Rechtsanwalts GmbH',
    noTracking: 'Diese Website verwendet keine Cookies und kein Tracking.',
    registerLink: 'Eintrag im Firmenbuch',
    backToTop: 'Nach oben',
    byAppointment: 'Termine nach Vereinbarung',
    toBeAdded: 'wird ergänzt',
  },

  nav: {
    about: 'Über mich',
    contact: 'Kontakt',
  },

  pages: {
    home: {
      title: 'Akyürek Rechtsanwalts GmbH | Aufenthalt und Einbürgerung in Wien',
      description:
        'Rechtsanwalt in 1060 Wien: Aufenthaltstitel, Rot-Weiß-Rot-Karte, Familienzusammenführung und Einbürgerung – Beratung und Vertretung vor MA 35 und Gericht.',
    },
    about: {
      title: 'Dr. Metin Akyürek – Rechtsanwalt in Wien',
      description:
        'Rechtsanwalt seit 2013, zuvor Schriftführer am Verfassungsgerichtshof und Universitätsassistent in Salzburg. Fremden- und Staatsbürgerschaftsrecht.',
    },
    contact: {
      title: 'Erstgespräch in Wien | Akyürek Rechtsanwalts GmbH',
      description:
        'Köstlergasse 1/23, 1060 Wien. Fragen Sie telefonisch, per E-Mail oder über das Formular nach einem Erstgespräch. Läuft eine Frist, rufen Sie bitte an.',
    },
    imprint: {
      title: 'Impressum | Akyürek Rechtsanwalts GmbH',
      description:
        'Impressum und Offenlegung der Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Wien, gemäß § 5 ECG, § 14 UGB und § 25 MedienG.',
    },
    privacy: {
      title: 'Datenschutzerklärung | Akyürek Rechtsanwalts GmbH',
      description:
        'Wie die Akyürek Rechtsanwalts GmbH personenbezogene Daten verarbeitet: keine Cookies, kein Tracking, Karte erst nach Klick. Ihre Rechte nach der DSGVO.',
    },
    notFound: {
      title: 'Seite nicht gefunden | Dr. Metin Akyürek',
      description: 'Die angeforderte Seite existiert nicht.',
      h1: 'Diese Seite gibt es nicht',
      text: 'Vielleicht hat sich die Adresse geändert. Über die Startseite finden Sie alle Inhalte.',
      back: 'Zur Startseite',
    },
  },

  brand: {
    name: 'Akyürek Rechtsanwalts GmbH',
    tagline: 'Aufenthalt und Staatsbürgerschaft · Wien',
  },

  home: {
    hero: {
      eyebrow: 'Wien · Mariahilf',
      h1: 'Aufenthalt und Einbürgerung in Wien',
      lead: 'Ich prüfe Ihren Antrag, gehe Verzögerungen bei der MA 35 nach und vertrete Sie, wenn Sie einen Bescheid anfechten möchten.',
      caption: {
        name: 'Dr. Metin Akyürek',
        line: 'Rechtsanwalt seit 2013',
      },
      routesLabel: 'Direkt zu Ihrem Anliegen',
      routes: [
        { label: 'Ich brauche einen Aufenthaltstitel', practice: 'fremdenrecht', anchor: 'aufenthaltstitel' },
        { label: 'Ich warte auf die MA 35', practice: 'fremdenrecht', anchor: 'wartezeit' },
        { label: 'Ich habe einen Bescheid erhalten', practice: 'fremdenrecht', anchor: 'beschwerde' },
      ],
      feeLink: 'Was kostet das?',
      portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt, im dunkelblauen Sakko vor hellem Hintergrund',
    },

    deadline: {
      title: 'Läuft eine Frist?',
      text: 'Die Rechtsmittelbelehrung im Bescheid nennt die Frist. Halten Sie beim Anruf auch das Kuvert oder den Zustellnachweis bereit.',
      call: 'Anrufen',
      more: 'Mehr zu Bescheid und Beschwerde',
    },

    situations: {
      eyebrow: 'Tätigkeitsschwerpunkte',
      title: 'Wobei ich Sie unterstütze',
      intro: 'Wählen Sie die Situation, die Ihrer am nächsten kommt.',
      items: [
        {
          title: 'Bescheid erhalten\u00a0– was jetzt?',
          text: 'Gegen einen negativen Bescheid ist Beschwerde an das Verwaltungsgericht möglich. Die Frist beträgt meist vier Wochen ab Zustellung.',
          note: 'Bewahren Sie den Bescheid samt Kuvert auf – das Zustelldatum bestimmt die Frist.',
          featured: true,
          practice: 'fremdenrecht',
          anchor: 'beschwerde',
          icon: 'letter',
        },
        {
          title: 'Aufenthaltstitel beantragen oder verlängern',
          text: 'Ich prüfe, welcher Titel zu Ihrer Situation passt und welche Unterlagen Sie für den Antrag brauchen.',
          practice: 'fremdenrecht',
          anchor: 'aufenthaltstitel',
          icon: 'permit',
        },
        {
          title: 'Familie nach Österreich holen',
          text: 'Familienzusammenführung zu österreichischen Staatsbürgern, EWR-Bürgern und Drittstaatsangehörigen.',
          practice: 'fremdenrecht',
          anchor: 'familie',
          icon: 'family',
        },
        {
          title: 'Rot-Weiß-Rot-Karte und Unternehmen',
          text: 'Für Fachkräfte und Arbeitgeber: Zulassung, Arbeitgeberwechsel, Betriebsansiedelung und Entsendung.',
          practice: 'fremdenrecht',
          anchor: 'rot-weiss-rot-karte',
          icon: 'work',
        },
        {
          title: 'Einbürgerung – wenn die MA 35 nicht entscheidet',
          text: 'Antrag auf Staatsbürgerschaft, lange Verfahrensdauer und Säumnisbeschwerde.',
          practice: 'staatsbuergerschaft',
          anchor: 'saeumnis',
          icon: 'citizenship',
        },
      ],
    },

    credentials: {
      eyebrow: 'Werdegang',
      title: 'Erfahrung, die Sie nachprüfen können',
      intro:
        'Fremden- und Staatsbürgerschaftsrecht ist öffentliches Recht. Mein Weg dorthin führte über Universität und Verfassungsgerichtshof.',
      items: [
        {
          label: 'Verfassungsgerichtshof',
          text: 'Schriftführer am Verfassungsgerichtshof, 2006 bis 2008',
        },
        {
          label: 'Universität Salzburg',
          text: 'Doktorat der Rechtswissenschaften 2003, danach Universitätsassistent im öffentlichen Recht',
        },
        {
          label: 'Publikation',
          text: '<a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Beitrag zur Rechtsstellung drittstaatsangehöriger Familienmitglieder</a>, Zeitschrift für öffentliches Recht, 2007',
        },
        {
          label: 'Rechtsanwalt',
          text: 'Rechtsanwaltsprüfung mit Auszeichnung 2012, selbständiger Rechtsanwalt seit 2013',
        },
      ],
      sourceNote: 'Werdegang und Publikationen im Detail',
    },

    process: {
      eyebrow: 'Ablauf',
      title: 'So arbeiten wir zusammen',
      intro: 'Vier Schritte – damit Sie jederzeit wissen, wo Ihr Verfahren steht.',
      steps: [
        {
          title: 'Anfrage',
          text: 'Sie schildern Ihr Anliegen telefonisch, per E-Mail oder über das Kontaktformular. Sagen Sie bitte gleich dazu, ob eine Frist läuft.',
        },
        {
          title: 'Prüfung der Unterlagen',
          text: 'Ich sehe mir Bescheide, Anträge und Schreiben der Behörde an und kläre, welche Frist gilt und was noch fehlt.',
        },
        {
          title: 'Einschätzung und Kosten',
          text: 'Sie erhalten eine klare Einschätzung Ihrer Möglichkeiten und wissen vorab, mit welchen Kosten Sie rechnen müssen.',
        },
        {
          title: 'Vertretung',
          text: 'Ich stelle Anträge, verfasse Stellungnahmen und Beschwerden und vertrete Sie vor der Behörde und dem Verwaltungsgericht.',
        },
      ],
      bringTitle: 'Was Sie zum ersten Termin mitbringen',
      bring: [
        'Reisepass und aktuellen Aufenthaltstitel',
        'alle Schreiben und Bescheide der Behörde – samt Kuvert, denn das Zustelldatum bestimmt die Frist',
        'Nachweise zu Einkommen, Wohnung und Krankenversicherung, soweit vorhanden',
        'Geburts- und Heiratsurkunden mit Übersetzungen',
      ],
      bringNote: 'Fehlt etwas? Kommen Sie trotzdem – wir klären gemeinsam, was nachzureichen ist.',
    },

    costs: {
      eyebrow: 'Kosten',
      title: 'Was kostet die Beratung?',
      intro: 'Erstgespräch, Vertretung und Behördengebühren sind getrennte Kostenpunkte.',
      models: [
        {
          title: 'Pauschalhonorar',
          text: 'Ein vereinbarter Fixbetrag für einen klar umrissenen Auftrag, etwa einen Antrag oder eine Beschwerde.',
        },
        {
          title: 'Zeithonorar',
          text: 'Abrechnung nach dem tatsächlichen Aufwand zu einem vorab vereinbarten Stundensatz.',
        },
        {
          title: 'Tarif',
          text: 'Abrechnung nach dem Rechtsanwaltstarifgesetz (RATG) und den Allgemeinen Honorar-Kriterien (AHK).',
        },
      ],
      fees: 'Gebühren und Verwaltungsabgaben der Behörden – etwa für Anträge oder die Verleihung der Staatsbürgerschaft – kommen gesondert hinzu. Ich nenne sie Ihnen vorab.',
      firstMeeting: 'Fragen Sie bei der Terminvereinbarung nach dem Honorar für das Erstgespräch. Im Gespräch klären wir die nächsten Schritte und die voraussichtlichen Kosten einer Vertretung.',
      tbcNote: 'Honorarmodelle und Kosten des Erstgesprächs',
    },

    about: {
      eyebrow: 'Über mich',
      title: 'Dr. Metin Akyürek',
      paragraphs: [
        'Mit Philipp Haas-Köhler habe ich ma law gegründet. Unser Schwerpunkt ist das öffentliche Recht. Ich begleite Sie vom ersten Antrag bis zur Vertretung im Beschwerdeverfahren.',
      ],
      link: 'Mehr über meinen Werdegang',
      portraitAlt: 'Porträt von Dr. Metin Akyürek',
    },

    faq: [
      {
        q: 'Wie lange habe ich Zeit, gegen einen Bescheid Beschwerde zu erheben?',
        a: 'In den meisten Verfahren nach dem Niederlassungs- und Aufenthaltsgesetz und dem Staatsbürgerschaftsgesetz beträgt die Beschwerdefrist vier Wochen ab Zustellung des Bescheids (§ 7 Abs 4 VwGVG). In manchen Verfahren vor dem BFA ist sie kürzer. Die Frist steht in der Rechtsmittelbelehrung am Ende des Bescheids. Melden Sie sich bitte möglichst bald nach der Zustellung.',
      },
      {
        q: 'Was kann ich tun, wenn die MA 35 über meinen Antrag nicht entscheidet?',
        a: 'Die Behörde muss grundsätzlich innerhalb von sechs Monaten entscheiden (§ 73 AVG). Ist diese Frist verstrichen, können Sie Säumnisbeschwerde an das Verwaltungsgericht Wien erheben (§ 8 VwGVG). Die Beschwerde wird abgewiesen, wenn die Verzögerung nicht überwiegend auf die Behörde zurückgeht. Deshalb lohnt sich vorher ein genauer Blick in den Akt.',
      },
      {
        q: 'Wann muss ich meinen Aufenthaltstitel verlängern?',
        a: 'Der Verlängerungsantrag ist vor Ablauf der Gültigkeit einzubringen, frühestens drei Monate davor (§ 24 Abs 1 NAG). Wer rechtzeitig verlängert, bleibt bis zur Entscheidung rechtmäßig in Österreich. Ein verspäteter Antrag gilt grundsätzlich als Erstantrag – mit deutlich strengeren Voraussetzungen.',
      },
      {
        q: 'Brauche ich für einen Antrag bei der MA 35 einen Anwalt?',
        a: 'Nein, eine anwaltliche Vertretung ist nicht vorgeschrieben. Sinnvoll ist sie vor allem, wenn ein Antrag bereits abgelehnt wurde, eine Frist läuft, das Verfahren ungewöhnlich lange dauert oder die Rechtslage nicht eindeutig ist – etwa bei Unterbrechungen des Aufenthalts oder bei Vorstrafen.',
      },
      {
        q: 'Kann ein Unternehmen eine Fachkraft aus einem Drittstaat anstellen?',
        a: 'Ja, in der Regel über die Rot-Weiß-Rot-Karte. Je nach Qualifikation gelten unterschiedliche Kriterien, etwa für Fachkräfte in Mangelberufen oder sonstige Schlüsselkräfte; das Arbeitsmarktservice (AMS) prüft sie. Ich unterstütze Arbeitgeber bei der Vorbereitung des Antrags und bei der Ansiedelung von Unternehmen in Österreich.',
      },
      {
        q: 'Was kostet eine Beratung?',
        a: 'Das hängt vom Umfang Ihres Anliegens ab. Wir besprechen die Kosten, bevor ich tätig werde. Für klar umrissene Aufträge ist ein Pauschalhonorar möglich. Gebühren der Behörden kommen gesondert hinzu.',
      },
    ],

    location: {
      eyebrow: 'Kontakt',
      title: 'Kanzlei in 1060 Wien',
      intro: 'Sie finden die Kanzlei im 6. Bezirk, nahe dem Naschmarkt. Termine nach Vereinbarung.',
      privacyNote: 'Diese Website verwendet keine Cookies und kein Tracking. Die Karte wird erst geladen, wenn Sie es möchten.',
    },
  },

  practice: {
    fremdenrecht: {
      slug: 'fremden-und-aufenthaltsrecht',
      navLabel: 'Fremden- & Aufenthaltsrecht',
      meta: {
        title: 'Anwalt Fremden- & Aufenthaltsrecht Wien | Dr. Akyürek',
        description:
          'Aufenthaltstitel, Rot-Weiß-Rot-Karte, Familienzusammenführung und Daueraufenthalt EU: Beratung und Vertretung vor MA 35, BFA und Verwaltungsgericht.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Fremden- und Aufenthaltsrecht',
      lead: 'Sie möchten in Österreich leben, arbeiten oder Ihre Familie nachholen. Ich prüfe mit Ihnen, welcher Aufenthaltstitel passt, welche Unterlagen Sie brauchen und was Sie bei einem ablehnenden Bescheid tun können.',
      sections: [
        {
          id: 'aufenthaltstitel',
          title: 'Aufenthaltstitel beantragen und verlängern',
          paragraphs: [
            'Welcher Aufenthaltstitel der richtige ist, hängt vom Zweck Ihres Aufenthalts ab: Arbeit, Familie, Ausbildung oder ein dauerhaftes Leben in Österreich. In Wien ist die MA 35 für Verfahren nach dem NAG zuständig.',
            'Den ersten Antrag stellen Sie in der Regel vor der Einreise bei der zuständigen österreichischen Vertretungsbehörde im Ausland. In bestimmten Fällen ist die Antragstellung in Österreich zulässig. Verlängerungsanträge müssen vor Ablauf des Titels eingebracht werden, frühestens drei Monate davor.',
          ],
          list: {
            intro: 'Ich unterstütze Sie bei',
            items: [
              'der Wahl des passenden Aufenthaltstitels',
              'Erst- und Verlängerungsanträgen mit vollständigen Unterlagen',
              'Zweckänderungen, etwa vom Studium zur Rot-Weiß-Rot-Karte',
              'dem Daueraufenthalt EU nach fünf Jahren ununterbrochener Niederlassung',
            ],
          },
        },
        {
          id: 'familie',
          title: 'Familienzusammenführung',
          paragraphs: [
            'Welche Regeln gelten, hängt davon ab, zu wem Ihre Familie nachzieht: zu einer österreichischen Staatsbürgerin oder einem österreichischen Staatsbürger, zu EWR-Bürgern, die ihr Recht auf Freizügigkeit ausüben, oder zu Drittstaatsangehörigen mit Aufenthaltstitel.',
            'Typische Voraussetzungen sind ausreichende feste und regelmäßige Einkünfte, eine ortsübliche Unterkunft, eine Krankenversicherung und oft Deutschkenntnisse schon vor der Einreise. Für manche Aufenthaltstitel gilt zusätzlich eine Quote.',
          ],
          note: 'Die Rechtsstellung drittstaatsangehöriger Familienmitglieder beschäftigt mich auch wissenschaftlich – unter anderem in einem <a href="https://link.springer.com/article/10.1007/s00708-007-0202-5" rel="noopener">Beitrag in der Zeitschrift für öffentliches Recht</a>.',
        },
        {
          id: 'rot-weiss-rot-karte',
          title: 'Rot-Weiß-Rot-Karte und Fachkräfte',
          paragraphs: [
            'Die Rot-Weiß-Rot-Karte ermöglicht qualifizierten Drittstaatsangehörigen, in Österreich zu arbeiten. Zugelassen werden unter anderem besonders Hochqualifizierte, Fachkräfte in Mangelberufen, sonstige Schlüsselkräfte, Absolventinnen und Absolventen österreichischer Hochschulen sowie Stammmitarbeiter. Für die meisten Kategorien gilt ein Punktesystem; das Arbeitsmarktservice (AMS) prüft die Kriterien.',
          ],
          list: {
            intro: 'Ich unterstütze Sie bei',
            items: [
              'der Prüfung, welche Kategorie zu Ihrer Qualifikation passt',
              'dem Antrag durch Sie selbst oder durch Ihren künftigen Arbeitgeber',
              'einem Arbeitgeberwechsel, der Verlängerung und dem Umstieg auf die Rot-Weiß-Rot-Karte plus',
            ],
          },
        },
        {
          id: 'unternehmen',
          title: 'Für Unternehmen: Betriebsansiedelung und Entsendung',
          paragraphs: [
            'Ich berate ausländische Unternehmerinnen und Unternehmer bei der Ansiedelung in Österreich: von der passenden Aufenthaltsberechtigung für Gründer und Führungskräfte über die Gründung einer Niederlassung bis zur Entsendung von Mitarbeiterinnen und Mitarbeitern.',
          ],
          list: {
            items: [
              'Aufenthaltstitel für selbständige Schlüsselkräfte und Start-up-Gründer',
              'Gründung von Niederlassungen in Österreich',
              'Entsendung und grenzüberschreitende Beschäftigung',
              'Anträge für mehrere Mitarbeiterinnen und Mitarbeiter, aufeinander abgestimmt',
            ],
          },
        },
        {
          id: 'wartezeit',
          title: 'Wenn die MA 35 noch nicht entschieden hat',
          paragraphs: ['Halten Sie das Antragsdatum, Ihre Geschäftszahl und die bisherigen Schreiben bereit. Ich prüfe, ob Unterlagen fehlen, welche Entscheidungsfrist gilt und ob eine Säumnisbeschwerde in Betracht kommt.', 'Warten Sie auf die Einbürgerung? Hier finden Sie <a href="../staatsbuergerschaft/#saeumnis">Informationen zur Wartezeit im Staatsbürgerschaftsverfahren</a>.'],
        },
        {
          id: 'beschwerde',
          title: 'Bescheid erhalten? Beschwerde und Rechtsmittel',
          paragraphs: [
            'Über Beschwerden gegen Bescheide der MA 35 entscheidet das Verwaltungsgericht Wien, über Beschwerden gegen Bescheide des BFA das Bundesverwaltungsgericht. Danach kann der Verwaltungsgerichtshof oder der Verfassungsgerichtshof angerufen werden.',
            'Die Beschwerdefrist beträgt meist vier Wochen, in manchen Verfahren vor dem BFA weniger. Bewahren Sie das Kuvert auf: Das Zustelldatum bestimmt die Frist. Wurde das Schreiben hinterlegt, beginnt sie in der Regel mit dem ersten Tag der Abholfrist.',
            'Droht eine Rückkehrentscheidung, kommt es oft auf die Abwägung nach Art 8 EMRK an: Ihr Privat- und Familienleben in Österreich muss dabei berücksichtigt werden.',
          ],
        },
      ],
      faq: [
        {
          q: 'Kann ich mit der Rot-Weiß-Rot-Karte den Arbeitgeber wechseln?',
          a: 'Die Rot-Weiß-Rot-Karte ist an einen bestimmten Arbeitgeber gebunden. Ein Wechsel ist möglich, setzt aber in der Regel eine neue Zulassung voraus, bevor Sie beim neuen Arbeitgeber beginnen. Klären Sie den Wechsel deshalb vor einer Kündigung.',
        },
        {
          q: 'Welches Einkommen brauche ich für die Familienzusammenführung?',
          a: 'Verlangt werden feste und regelmäßige eigene Einkünfte, die eine finanzielle Belastung der Gebietskörperschaften ausschließen (§ 11 Abs 5 NAG). Maßstab sind die Richtsätze des § 293 ASVG, die jährlich angepasst werden. Miete, Kreditraten und Unterhaltspflichten erhöhen den Betrag, der nachzuweisen ist.',
        },
        {
          q: 'Was ist der Daueraufenthalt EU?',
          a: 'Ein unbefristetes Aufenthaltsrecht für Drittstaatsangehörige, die in den letzten fünf Jahren ununterbrochen in Österreich niedergelassen waren und die übrigen Voraussetzungen erfüllen – insbesondere Deutschkenntnisse auf Niveau B1 (Modul 2 der Integrationsvereinbarung). Die Karte selbst wird alle fünf Jahre erneuert, das Aufenthaltsrecht bleibt bestehen.',
        },
        {
          q: 'Wann muss ich meinen Aufenthaltstitel verlängern?',
          a: 'Vor Ablauf der Gültigkeit, frühestens drei Monate davor (§ 24 Abs 1 NAG). Bis zur Entscheidung bleiben Sie rechtmäßig in Österreich. Ein verspäteter Antrag gilt grundsätzlich als Erstantrag.',
        },
      ],
      cta: {
        title: 'Brauchen Sie Hilfe bei einem Antrag oder Bescheid?',
        text: 'Schildern Sie mir kurz Ihre Situation. Ich sage Ihnen, welche Schritte jetzt sinnvoll sind.',
      },
    },

    staatsbuergerschaft: {
      slug: 'staatsbuergerschaft',
      navLabel: 'Staatsbürgerschaft',
      meta: {
        title: 'Anwalt Staatsbürgerschaft Wien – MA 35 | Dr. Akyürek',
        description:
          'Einbürgerung in Wien: Antrag, Verfahren vor der MA 35, Säumnisbeschwerde bei langer Wartezeit und Beschwerde an das Verwaltungsgericht Wien.',
      },
      eyebrow: 'Tätigkeitsschwerpunkt',
      h1: 'Staats\u00adbürger\u00adschaft und Ein\u00adbürgerung in Wien',
      lead: 'Ich prüfe mit Ihnen, ob Sie die Voraussetzungen für die österreichische Staatsbürgerschaft erfüllen. Wenn Sie bereits einen Antrag gestellt haben, unterstütze ich Sie bei Rückfragen der MA 35, bei Verzögerungen und bei einer Ablehnung.',
      sections: [
        {
          id: 'voraussetzungen',
          title: 'Voraussetzungen der Einbürgerung',
          paragraphs: [
            'Ein häufiger Weg zur Einbürgerung setzt zehn Jahre rechtmäßigen und ununterbrochenen Aufenthalt voraus. Davon müssen Sie mindestens fünf Jahre in Österreich niedergelassen gewesen sein. Je nach Rechtsgrundlage gelten andere Voraussetzungen. In bestimmten Fällen ist eine Einbürgerung schon nach sechs Jahren möglich, etwa bei nachhaltiger persönlicher Integration oder für Ehepartner österreichischer Staatsbürger.',
          ],
          list: {
            intro: 'Außerdem müssen Sie unter anderem nachweisen:',
            items: [
              'einen gesicherten Lebensunterhalt über den gesetzlich festgelegten Zeitraum',
              'Deutschkenntnisse (in der Regel Niveau B1) und Grundkenntnisse über Österreich (Staatsbürgerschaftsprüfung)',
              'keine relevanten strafrechtlichen Verurteilungen und keine schwerwiegenden Verwaltungsübertretungen',
              'grundsätzlich das Ausscheiden aus der bisherigen Staatsangehörigkeit',
            ],
          },
          note: 'Für Nachkommen von Verfolgten des NS-Regimes gilt ein eigenes, vereinfachtes Verfahren (§ 58c StbG).',
        },
        {
          id: 'ablauf',
          title: 'Das Verfahren bei der MA 35',
          paragraphs: [
            'In Wien ist die MA 35 für Staatsbürgerschaftsverfahren zuständig. Nach dem Antrag prüft die Behörde Ihre Unterlagen, holt Auskünfte anderer Behörden ein und lädt Sie in der Regel zu einem persönlichen Termin. Fehlende Unterlagen verlängern das Verfahren.',
          ],
          list: {
            intro: 'Ich unterstütze Sie bei',
            items: [
              'der Prüfung vor dem Antrag, ob alle Voraussetzungen über den gesamten Zeitraum erfüllt sind',
              'dem Zusammenstellen und Übersetzen der Unterlagen',
              'Stellungnahmen, wenn die Behörde Bedenken äußert (Parteiengehör)',
              'der Zusicherung und dem Nachweis des Ausscheidens aus der bisherigen Staatsangehörigkeit',
            ],
          },
        },
        {
          id: 'saeumnis',
          title: 'Wenn das Verfahren zu lange dauert: Säumnisbeschwerde',
          paragraphs: [
            'Die Behörde muss grundsätzlich innerhalb von sechs Monaten über Ihren Antrag entscheiden (§ 73 AVG). Geschieht das nicht, kann Säumnisbeschwerde an das Verwaltungsgericht Wien erhoben werden (§ 8 VwGVG). Sie wird bei der MA 35 eingebracht; die Behörde kann den Bescheid dann noch innerhalb von drei Monaten nachholen, sonst entscheidet das Gericht.',
            'Für eine erfolgreiche Säumnisbeschwerde muss die Verzögerung überwiegend auf ein Verschulden der Behörde zurückzuführen sein. Ich prüfe deshalb, was im Akt dokumentiert ist und ob noch Unterlagen fehlen.',
          ],
        },
        {
          id: 'beschwerde',
          title: 'Negativer Bescheid: Beschwerde an das Verwaltungsgericht',
          paragraphs: [
            'Wird Ihr Antrag abgewiesen, können Sie innerhalb von vier Wochen ab Zustellung Beschwerde an das Verwaltungsgericht Wien erheben. Danach kann der Verwaltungsgerichtshof oder – wenn verfassungsgesetzlich gewährleistete Rechte verletzt sind – der Verfassungsgerichtshof angerufen werden.',
          ],
        },
        {
          id: 'feststellung',
          title: 'Verlust und Feststellung der Staatsbürgerschaft',
          paragraphs: [
            'Wer auf Antrag eine fremde Staatsangehörigkeit erwirbt, verliert die österreichische Staatsbürgerschaft grundsätzlich, wenn ihm nicht vorher die Beibehaltung bewilligt wurde (§§ 27 und 28 StbG). Bestehen Zweifel, ob jemand österreichischer Staatsbürger ist, klärt die Behörde das in einem Feststellungsverfahren.',
            'Ich vertrete Sie in Feststellungsverfahren und bei Anträgen auf Beibehaltung der Staatsbürgerschaft.',
          ],
        },
      ],
      faq: [
        {
          q: 'Wie lange dauert ein Staatsbürgerschaftsverfahren in Wien?',
          a: 'Das Gesetz sieht grundsätzlich eine Entscheidung binnen sechs Monaten vor. In der Praxis kann ein Verfahren länger dauern, besonders wenn Unterlagen nachgereicht werden müssen. Ein vollständiger Antrag ist deshalb der wichtigste Beitrag zu einem zügigen Verfahren.',
        },
        {
          q: 'Was kostet die Einbürgerung?',
          a: 'Es fallen Bundesgebühren und Landesverwaltungsabgaben an, deren Höhe vom Verleihungsgrund abhängt. Dazu kommen Kosten für Urkunden und Übersetzungen. Die aktuelle Höhe nennt Ihnen die MA 35; ich berücksichtige sie in meiner Kostenschätzung.',
        },
        {
          q: 'Muss ich meine bisherige Staatsangehörigkeit aufgeben?',
          a: 'Grundsätzlich ja. Die Behörde sichert Ihnen die Verleihung zunächst zu; danach weisen Sie das Ausscheiden aus der bisherigen Staatsangehörigkeit nach. Ausnahmen gibt es etwa, wenn das Ausscheiden nicht möglich oder nicht zumutbar ist, sowie für Nachkommen von NS-Verfolgten.',
        },
        {
          q: 'Ab wann ist eine Säumnisbeschwerde möglich?',
          a: 'Grundsätzlich, wenn sechs Monate nach Einlangen Ihres Antrags noch keine Entscheidung vorliegt. Ob sie im Einzelfall sinnvoll ist, hängt davon ab, warum das Verfahren stockt.',
        },
      ],
      cta: {
        title: 'Ihr Verfahren stockt oder Sie planen den Antrag?',
        text: 'Ich prüfe Ihre Unterlagen und sage Ihnen, wo Sie stehen und was als Nächstes zu tun ist.',
      },
    },
  },

  about: {
    eyebrow: 'Über mich',
    h1: 'Dr. Metin Akyürek',
    lead: 'Rechtsanwalt in Wien mit den Schwerpunkten Fremden-, Aufenthalts- und Staatsbürgerschaftsrecht.',
    portraitAlt: 'Dr. Metin Akyürek, Rechtsanwalt, lächelnd im dunkelblauen Sakko',
    intro: [
      'Gemeinsam mit Philipp Haas-Köhler habe ich ma law – Austrian Residency & Citizenship Advisory gegründet. Unsere Arbeit konzentriert sich auf das öffentliche Recht, insbesondere auf Aufenthalt und Staatsbürgerschaft.',
      'Vor meiner Tätigkeit als Rechtsanwalt war ich Universitätsassistent an der Universität Salzburg und Schriftführer am Verfassungsgerichtshof. Dort habe ich gelernt, wie Behörden und Höchstgerichte Verfahren prüfen – dieses Wissen setze ich heute für meine Mandantinnen und Mandanten ein.',
      'Ich unterstütze auch Unternehmen bei Fragen zum Aufenthaltsrecht ihrer Beschäftigten.',
    ],
    focusTitle: 'Schwerpunkte',
    focus: [
      'Fremden- und Aufenthaltsrecht',
      'Staatsbürgerschaftsrecht',
      'Verwaltungsrecht und öffentliches Wirtschaftsrecht',
      'Europarecht',
      'Betriebsansiedelung und Entsendung',
    ],
    cvTitle: 'Werdegang',
    cv: [
      { when: '2026', what: 'Gesellschafter und Geschäftsführer der Akyürek Rechtsanwalts GmbH, Wien' },
      { when: 'seit 2013', what: 'Selbständiger Rechtsanwalt' },
      { when: '2012', what: 'Rechtsanwaltsprüfung mit Auszeichnung' },
      { when: '2010 – 2013', what: 'Rechtsanwaltsanwärter in Wirtschaftskanzleien' },
      { when: '2009 – 2012', what: 'Mitglied des Menschenrechtsbeirats' },
      {
        when: 'ab 2009',
        what: 'Lehrtätigkeit an der Universität Salzburg und der Donau-Universität Krems',
        tbc: 'aktueller Stand der Lehrtätigkeit',
      },
      { when: '2006 – 2008', what: 'Schriftführer am Verfassungsgerichtshof; Dienstprüfung 2008' },
      { when: '2001 – 2009', what: 'Universitätsassistent an der Universität Salzburg (mit Unterbrechung)' },
      { when: '2003', what: 'Doktorat der Rechtswissenschaften, Universität Salzburg' },
      { when: '2000', what: 'Magister der Rechtswissenschaften, Universität Salzburg' },
    ],
    publicationsTitle: 'Publikationen (Auswahl)',
    publications: [
      {
        text: 'Die Ausübung des „Freizügigkeitsrechtes“ als Maßstab für die Rechtsstellung drittstaatsangehöriger Familienmitglieder. Zeitschrift für öffentliches Recht 62 (2007), 595.',
        url: 'https://link.springer.com/article/10.1007/s00708-007-0202-5',
        linkLabel: 'Beitrag bei Springer',
      },
      {
        text: 'Rechtsgutachten zur Gleichbehandlung von Familienangehörigen österreichischer Staatsbürger und von EWR-Bürgern nach FPG, NAG und AuslBG. Universität Salzburg, Fachbereich Öffentliches Recht, 2006 (Mitautor).',
        url: 'https://cmr.jur.ru.nl/cmr/Qs/family/Austria/Pub.Feik.Akyurek.pdf',
        linkLabel: 'Gutachten als PDF',
      },
    ],
    principlesTitle: 'Wie ich arbeite',
    principles: [
      {
        title: 'Klarheit',
        text: 'Sie wissen, wo Ihr Verfahren steht, welche Fristen laufen und mit welchen Kosten Sie rechnen müssen.',
      },
      {
        title: 'Sorgfalt',
        text: 'Fristen, Unterlagen und Begründungen werden genau geprüft – denn im Verwaltungsverfahren entscheiden oft Details.',
      },
      {
        title: 'Verständlichkeit',
        text: 'Ich erkläre rechtliche Schritte in klarer Sprache, damit Sie jede Entscheidung mittragen können.',
      },
    ],
    languagesTitle: 'Sprachen',
    languagesText: 'Ich spreche Deutsch und Türkisch auf muttersprachlichem Niveau und nutze Englisch beruflich. Mein Profil führt außerdem Italienisch und Spanisch an.',
    languagesTbc: 'Beratungssprachen',
    membershipTitle: 'Standesrecht',
    membershipText: 'Mitglied der Rechtsanwaltskammer Wien. Es gelten die Rechtsanwaltsordnung und die Richtlinien für die Ausübung des Rechtsanwaltsberufes.',
    cta: {
      title: 'Lernen wir uns kennen',
      text: 'Im ersten Gespräch klären wir Ihre Situation und die nächsten Schritte.',
    },
  },

  contact: {
    meeting: 'Nennen Sie kurz Ihr Anliegen und fragen Sie nach dem Honorar für das Erstgespräch. Mit Ihrer Anfrage buchen Sie noch keinen Termin. Die Kanzlei meldet sich zur Abstimmung bei Ihnen.',
    preview: 'In dieser Vorschau können Sie das Formular ausprobieren. Es werden keine Anfragen versendet.',
    eyebrow: 'Kontakt',
    h1: 'Ihr Erstgespräch',
    lead: 'Im Erstgespräch klären wir, wo Ihr Verfahren steht, welche Unterlagen fehlen und was Sie als Nächstes tun können.',
    deadlineHint: 'Läuft eine Frist, etwa nach Zustellung eines Bescheids? Dann rufen Sie bitte an.',
    detailsTitle: 'Kanzlei',
    formTitle: 'Erstgespräch anfragen',
    mapTitle: 'Anfahrt',
  },

  form: {
    name: 'Name',
    email: 'E-Mail-Adresse',
    phone: 'Telefonnummer',
    optional: 'optional',
    required: 'Pflichtfeld',
    topic: 'Worum geht es?',
    topicChoose: 'Bitte wählen',
    topics: [
      'Aufenthaltstitel (Antrag oder Verlängerung)',
      'Familienzusammenführung',
      'Rot-Weiß-Rot-Karte oder Unternehmen',
      'Staatsbürgerschaft',
      'Beschwerde gegen einen Bescheid',
      'Sonstiges',
    ],
    deliveryDate: 'Zustelldatum des Bescheids',
    deliveryDateHint: 'Falls Sie einen Bescheid erhalten haben – daraus ergibt sich die Frist.',
    language: 'Bevorzugte Sprache',
    languages: ['Deutsch', 'Englisch', 'Türkisch'],
    message: 'Ihre Nachricht',
    messageHint: 'Bitte senden Sie noch keine Dokumente und nur die Angaben, die für eine erste Einschätzung nötig sind.',
    consent: 'Einwilligung',
    consentText:
      'Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden. Details finden Sie in der <a href="{privacy}">Datenschutzerklärung</a>.',
    noMandate: 'Durch die Anfrage entsteht noch kein Mandatsverhältnis.',
    submit: 'Anfrage senden',
    errorSummary: 'Bitte prüfen Sie die markierten Felder.',
    errors: {
      name: 'Bitte geben Sie Ihren Namen an.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse an, zum Beispiel name@beispiel.at.',
      message: 'Bitte schreiben Sie kurz, worum es geht.',
      consent: 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.',
    },
    unavailable:
      'Das Formular ist derzeit nicht aktiv, Ihre Nachricht wurde nicht übermittelt. Bitte kontaktieren Sie die Kanzlei telefonisch oder per E-Mail.',
    sending: 'Ihre Anfrage wird gesendet …',
    success:
      'Vielen Dank, Ihre Anfrage ist eingegangen. Ich melde mich so bald wie möglich bei Ihnen. Läuft eine Frist, rufen Sie bitte zusätzlich an.',
    sendError:
      'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder kontaktieren Sie die Kanzlei telefonisch oder per E-Mail.',
    honeypot: 'Dieses Feld bitte leer lassen',
  },

  map: {
    title: 'Lage der Kanzlei',
    preview: 'Goldene Inschrift „Köstlergasse 1“ über dem Hauseingang in Wien',
    button: 'Karte laden (OpenStreetMap)',
    consentText:
      'Beim Laden der Karte werden Daten, darunter Ihre IP-Adresse, an die OpenStreetMap Foundation übermittelt.',
    openExternal: 'Karte bei OpenStreetMap öffnen',
    iframeTitle: 'Karte: Lage der Kanzlei in der Köstlergasse, 1060 Wien',
  },

  imprint: {
    h1: 'Impressum',
    intro:
      'Informationen gemäß § 5 E-Commerce-Gesetz (ECG) und § 14 Unternehmensgesetzbuch (UGB) sowie Offenlegung gemäß § 25 Mediengesetz (MedienG).',
    rows: {
      owner: 'Medieninhaber und Diensteanbieter',
      address: 'Anschrift',
      legalForm: 'Rechtsform',
      seat: 'Sitz',
      register: 'Firmenbuchnummer',
      registerCourt: 'Firmenbuchgericht',
      vatId: 'UID-Nummer',
      contact: 'Kontakt',
      purpose: 'Unternehmensgegenstand',
      management: 'Geschäftsführer',
      shareholder: 'Gesellschafter',
      shareholderValue: 'Dr. Metin Akyürek (100 %)',
      title: 'Berufsbezeichnung',
      titleValue: 'Rechtsanwalt (verliehen in der Republik Österreich)',
      chamber: 'Kammer und Aufsichtsbehörde',
      rules: 'Berufsrechtliche Vorschriften',
      rulesValue:
        'Rechtsanwaltsordnung (RAO), Disziplinarstatut für Rechtsanwälte und Rechtsanwaltsanwärter (DSt), Rechtsanwaltstarifgesetz (RATG), Richtlinien für die Ausübung des Rechtsanwaltsberufes (RL-BA 2015) und Gesetz über den freien Dienstleistungsverkehr und die vorübergehende Niederlassung von europäischen Rechtsanwälten (EIRAG). Abrufbar im <a href="https://www.ris.bka.gv.at" rel="noopener">Rechtsinformationssystem des Bundes</a> und beim <a href="https://www.oerak.at" rel="noopener">Österreichischen Rechtsanwaltskammertag</a>.',
      insurance: 'Berufshaftpflichtversicherung',
      direction: 'Grundlegende Richtung (§ 25 Abs 4 MedienG)',
      directionValue:
        'Information über die Akyürek Rechtsanwalts GmbH, ihre Tätigkeitsschwerpunkte und allgemeine rechtliche Themen.',
    },
    disclaimerTitle: 'Hinweis zu den Inhalten',
    disclaimer:
      'Die Inhalte dieser Website dienen der allgemeinen Information und ersetzen keine Rechtsberatung im Einzelfall. Trotz sorgfältiger Prüfung kann keine Gewähr für Vollständigkeit und Aktualität übernommen werden. Ein Mandatsverhältnis entsteht erst durch ausdrückliche Vereinbarung.',
    linksTitle: 'Externe Links',
    links:
      'Für Inhalte verlinkter externer Websites sind ausschließlich deren Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.',
    creditsTitle: 'Bild- und Schriftnachweise',
    creditsPortrait: 'Porträt Dr. Metin Akyürek',
    creditsFonts:
      'Schriften: Source Serif 4 und Source Sans 3 (SIL Open Font License 1.1), lokal auf dieser Website gehostet.',
    creditsStock: 'Hauseingang Köstlergasse 1. Für die Website verkleinert und als WebP bereitgestellt.',
  },

  privacy: {
    previewHosting: 'Die öffentliche Vorschau wird über GitHub Pages bereitgestellt. Beim Seitenaufruf erhält GitHub Verbindungsdaten wie die IP-Adresse. Das Vorschauformular übermittelt keine Eingaben. Die folgenden Angaben zu Cloudflare und Resend betreffen den vorgesehenen Kanzleibetrieb.',
    h1: 'Datenschutzerklärung',
    updated: 'Stand: Dezember 2026',
    sections: [
      {
        title: '1. Verantwortlicher',
        paragraphs: [
          'Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist die Akyürek Rechtsanwalts GmbH, Köstlergasse 1/23, 1060 Wien, Österreich (im Folgenden „wir“). Kontaktdaten finden Sie im <a href="/impressum/">Impressum</a>.',
        ],
      },
      {
        title: '2. Grundsätze',
        paragraphs: [
          'Wir verarbeiten personenbezogene Daten ausschließlich auf Grundlage der Datenschutz-Grundverordnung (DSGVO) und des österreichischen Datenschutzgesetzes (DSG). Zusätzlich gilt für uns die anwaltliche Verschwiegenheitspflicht nach § 9 Rechtsanwaltsordnung (RAO).',
        ],
      },
      {
        title: '3. Keine Cookies, kein Tracking',
        paragraphs: [
          'Diese Website setzt keine Cookies, verwendet keine Analyse- oder Trackingdienste und bindet keine Inhalte von Drittanbietern ein, solange Sie die Karte nicht selbst laden. Schriftarten werden von unserem eigenen Webserver ausgeliefert; es werden dabei keine Daten an Schriftanbieter übermittelt.',
        ],
      },
      {
        title: '4. Hosting und Server-Protokolle',
        paragraphs: [
          'Diese Website wird über Cloudflare Pages der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA, ausgeliefert. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Zeitpunkt des Zugriffs, aufgerufene Seite und Browserinformationen, um die Website bereitzustellen und vor Angriffen zu schützen.',
          'Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art 6 Abs 1 lit f DSGVO). Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert, für das ein Angemessenheitsbeschluss der Europäischen Kommission besteht (Art 45 DSGVO).',
        ],
      },
      {
        title: '5. Kontaktaufnahme',
        paragraphs: [
          'Wenn Sie uns per E-Mail, telefonisch oder über das Kontaktformular kontaktieren, verarbeiten wir Ihre Angaben (etwa Name, Kontaktdaten, Thema und Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen (Art 6 Abs 1 lit b DSGVO) und, soweit Sie uns besondere Kategorien von Daten mitteilen, die Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Art 9 Abs 2 lit f DSGVO).',
          'Anfragen über das Kontaktformular nimmt eine Funktion unseres Hosting-Anbieters Cloudflare (siehe Punkt 4) entgegen; der E-Mail-Versanddienst Resend (Resend, Inc., USA) stellt sie an das Postfach der Kanzlei zu. Beide sind als Auftragsverarbeiter für uns tätig (Art 28 DSGVO). Die Website selbst speichert die Formulardaten nicht.',
          'Kommt kein Mandat zustande, löschen wir Ihre Anfrage, sobald sie erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
        ],
        tbc: 'Auftragsverarbeitungsvertrag und Grundlage der Übermittlung an Resend (USA)',
      },
      {
        title: '6. Mandatsverhältnis',
        paragraphs: [
          'Im Rahmen eines Mandats verarbeiten wir die Daten, die zur Beratung und Vertretung erforderlich sind (Art 6 Abs 1 lit b und c DSGVO, Art 9 Abs 2 lit f DSGVO). Wir bewahren Akten so lange auf, wie es gesetzlich vorgeschrieben ist, insbesondere nach § 12 RAO und den steuerrechtlichen Aufbewahrungspflichten (§ 132 BAO).',
        ],
      },
      {
        id: 'karte',
        title: '7. Karte (OpenStreetMap)',
        paragraphs: [
          'Auf der Kontaktseite und der Startseite können Sie eine Karte von OpenStreetMap laden. Die Karte wird erst geladen, wenn Sie auf „Karte laden“ klicken. Dabei werden Daten, insbesondere Ihre IP-Adresse, an die OpenStreetMap Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich, übermittelt.',
          'Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art 6 Abs 1 lit a DSGVO), die Sie jederzeit durch Neuladen der Seite widerrufen können. Für das Vereinigte Königreich besteht ein Angemessenheitsbeschluss der Europäischen Kommission (Art 45 DSGVO). Weitere Informationen: <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">Datenschutzerklärung der OpenStreetMap Foundation</a>.',
        ],
      },
      {
        title: '8. Ihre Rechte',
        paragraphs: [
          'Sie haben das Recht auf Auskunft (Art 15 DSGVO), Berichtigung (Art 16), Löschung (Art 17), Einschränkung der Verarbeitung (Art 18), Datenübertragbarkeit (Art 20) und Widerspruch (Art 21). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art 7 Abs 3 DSGVO). Diese Rechte können durch die anwaltliche Verschwiegenheitspflicht eingeschränkt sein.',
          'Sie können sich außerdem bei der Österreichischen Datenschutzbehörde beschweren: Barichgasse 40–42, 1030 Wien, <a href="https://www.dsb.gv.at" rel="noopener">www.dsb.gv.at</a>.',
        ],
      },
      {
        title: '9. Datensicherheit',
        paragraphs: [
          'Diese Website wird ausschließlich verschlüsselt über HTTPS ausgeliefert. Bitte beachten Sie, dass unverschlüsselte E-Mails auf dem Übertragungsweg von Dritten gelesen werden könnten. Für vertrauliche Unterlagen vereinbaren wir mit Ihnen gerne einen sicheren Übermittlungsweg.',
        ],
      },
    ],
  },
};
