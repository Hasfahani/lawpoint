import { getImage } from 'astro:assets';
// The original stays untouched in assets/raw/. All crops are generated at build time.
import portraitOriginal from '../../assets/raw/akyuerek-portrait.jpg';

export const portrait = portraitOriginal;

/**
 * Desktop hero (from 56rem): the whole square original, never cropped, so both shoulders stay in frame.
 * It stands at the bottom of the hero and is as tall as the hero (roughly 50 to 60rem), on a background
 * that matches the grey of the studio backdrop, so no edge of the photo is visible.
 */
export const HERO_SIZES = '(min-width: 90rem) 60rem, 56rem';

/** Media query for the phone/tablet hero (square portrait above the heading). Keep in sync with Hero.astro. */
export const HERO_MOBILE_MEDIA = '(max-width: 55.999rem)';

/** Phones and tablets: the square original, edge to edge below the heading (cropped wider on tablets). */
export function heroPortraitMobile() {
  return getImage({
    src: portraitOriginal,
    width: 960,
    height: 960,
    widths: [360, 540, 720, 960, 1200],
    sizes: '100vw',
    fit: 'cover',
    position: 'center',
    format: 'webp',
    quality: 76,
  });
}

export function heroPortrait() {
  return getImage({
    src: portraitOriginal,
    width: 1200,
    height: 1200,
    widths: [720, 960, 1200, 1600, 1920],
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
