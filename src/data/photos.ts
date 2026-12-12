/**
 * Third-party photographs (Wikimedia Commons, free licences).
 * Single source for every credit line: image captions, map preview and Impressum.
 * All files were downloaded on 11.12.2026, re-encoded and cropped for the web.
 */
import entrance from '../../assets/raw/koestlergasse-1-entrance.jpg';

import corner from '../../assets/raw/wagner-corner.jpg';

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
  corner: {
    src: corner,
    subject: { de: 'Otto-Wagner-Haus, Linke Wienzeile 38', en: 'Otto Wagner building, Linke Wienzeile 38' },
    author: 'HatschiKa',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:202004_Linke_Wienzeile_38_03.jpg',
  },
  entrance: {
    src: entrance,
    subject: { de: 'Hauseingang Köstlergasse 1', en: 'Entrance, Köstlergasse 1' },
    author: 'Geolina163',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Linke_Wienzeile_38_K%C3%B6stlergasse_1_Detail_01.jpg',
  },
} satisfies Record<string, Photo>;
