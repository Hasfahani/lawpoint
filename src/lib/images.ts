import { getImage } from 'astro:assets';
// The original stays untouched in assets/raw/. All crops are generated at build time.
import portraitOriginal from '../../assets/raw/akyuerek-portrait.jpg';

export const portrait = portraitOriginal;

/**
 * Hero crop, 4:5 for the desktop layout (from 56rem), where the portrait fills the right 42 % of the hero edge to edge.
 * The square original is trimmed at the sides only, so the face sits in the upper third and head and glasses are never cut.
 */
export const HERO_SIZES = '42vw';

/** Media query for the phone/tablet hero (square portrait above the heading). Keep in sync with Hero.astro. */
export const HERO_MOBILE_MEDIA = '(max-width: 55.999rem)';

/** Phones and tablets: the square original, shown large above the heading. */
export function heroPortraitMobile() {
  return getImage({
    src: portraitOriginal,
    width: 960,
    height: 960,
    widths: [360, 540, 720, 960, 1200],
    sizes: '(min-width: 40rem) 26rem, 100vw',
    fit: 'cover',
    position: 'center',
    format: 'webp',
    quality: 76,
  });
}

export function heroPortrait() {
  return getImage({
    src: portraitOriginal,
    width: 960,
    height: 1200,
    widths: [480, 640, 800, 960, 1200, 1440],
    sizes: HERO_SIZES,
    fit: 'cover',
    position: 'center',
    format: 'webp',
    quality: 78,
  });
}

/** Square crop (1:1), used on the About page and in the short "About" block. */
export function squarePortrait(display: 'large' | 'small') {
  const large = display === 'large';
  return getImage({
    src: portraitOriginal,
    width: large ? 720 : 400,
    height: large ? 720 : 400,
    widths: large ? [360, 540, 720, 960] : [200, 300, 400, 560],
    sizes: large ? '(min-width: 64rem) 26rem, (min-width: 40rem) 20rem, 82vw' : '(min-width: 40rem) 14rem, 10rem',
    fit: 'cover',
    position: 'center',
    format: 'webp',
    quality: 78,
  });
}

/** Social preview image (Open Graph), 1200 × 630, face kept in frame. */
export function ogImage() {
  return getImage({
    src: portraitOriginal,
    width: 1200,
    height: 630,
    fit: 'cover',
    position: 'top',
    format: 'jpg',
    quality: 80,
  });
}
