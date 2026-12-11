import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { BASE_PATH, SITE_URL } from './src/config';
import { defaultLocale, localeCodes } from './src/i18n/locales';
import { sitemapLinks } from './src/i18n/routes';

// Unicode ranges of the Latin and Latin Extended subsets (as published by Fontsource).
// Latin Extended (ş, ğ, İ, ı …) is only downloaded by the browser when such characters appear.
const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF';

const serif = '@fontsource-variable/source-serif-4/files/source-serif-4';
const sans = '@fontsource-variable/source-sans-3/files/source-sans-3';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH || '/',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // All CSS is inlined: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },

  i18n: {
    locales: localeCodes,
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },

  // Self-hosted fonts (no request to any font service, neither at build time nor in the browser).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: [`${serif}-latin-opsz-normal.woff2`], weight: '200 900', style: 'normal', unicodeRange: [LATIN], display: 'swap' },
          { src: [`${serif}-latin-ext-opsz-normal.woff2`], weight: '200 900', style: 'normal', unicodeRange: [LATIN_EXT], display: 'swap' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Source Sans 3',
      cssVariable: '--font-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: [`${sans}-latin-wght-normal.woff2`], weight: '200 900', style: 'normal', unicodeRange: [LATIN], display: 'swap' },
          { src: [`${sans}-latin-ext-wght-normal.woff2`], weight: '200 900', style: 'normal', unicodeRange: [LATIN_EXT], display: 'swap' },
          { src: [`${sans}-latin-wght-italic.woff2`], weight: '200 900', style: 'italic', unicodeRange: [LATIN], display: 'swap' },
        ],
      },
    },
  ],

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        item.links = sitemapLinks(item.url);
        return item;
      },
    }),
  ],
});
