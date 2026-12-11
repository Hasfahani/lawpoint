/**
 * Third-party photographs (Wikimedia Commons, free licences).
 * Single source for every credit line: image captions, map preview and Impressum.
 * All files were downloaded on 11.12.2026, re-encoded and cropped for the web.
 */
import entrance from '../../assets/raw/koestlergasse-1-entrance.jpg';
import rathaus from '../../assets/raw/vienna-rathaus.jpg';
import wagnerCorner from '../../assets/raw/wagner-corner.jpg';
import wagnerMedallion from '../../assets/raw/wagner-medallion.jpg';

export interface Photo {
  src: ImageMetadata;
  /** Short subject for the credit line */
  subject: { de: string; en: string };
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export const photos = {
  entrance: {
    src: entrance,
    subject: { de: 'Hauseingang Köstlergasse 1', en: 'Entrance, Köstlergasse 1' },
    author: 'Geolina163',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Linke_Wienzeile_38_K%C3%B6stlergasse_1_Detail_01.jpg',
  },
  medallion: {
    src: wagnerMedallion,
    subject: { de: 'Medaillon von Koloman Moser, Linke Wienzeile 38', en: 'Medallion by Koloman Moser, Linke Wienzeile 38' },
    author: 'Thomas Ledl',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Linke_Wienzeile_38_Detail_Medaillon_Koloman_Moser.jpg',
  },
  corner: {
    src: wagnerCorner,
    subject: { de: 'Otto-Wagner-Haus Linke Wienzeile 38', en: 'Otto Wagner building, Linke Wienzeile 38' },
    author: 'HatschiKa',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:202004_Linke_Wienzeile_38_03.jpg',
  },
  rathaus: {
    src: rathaus,
    subject: { de: 'Wiener Rathaus', en: 'Vienna City Hall' },
    author: 'Gryffindor',
    license: 'CC BY 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.5/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rathaus_Vienna_June_2006_165.jpg',
  },
} satisfies Record<string, Photo>;
