import { getImage } from 'astro:assets';
// The original stays untouched in assets/raw/. All crops are generated at build time.
import portraitOriginal from '../../assets/raw/akyuerek-portrait.jpg';

export const portrait = portraitOriginal;

/**
 * Hero crop, 4:5 (large on desktop, small next to the caption on phones). The square original is trimmed at the sides only, so the face sits in
 * the upper third and head and glasses are never cut.
 */
export const HERO_SIZES = '(min-width: 72rem) 25rem, (min-width: 56rem) 38vw, (min-width: 40rem) 6.5rem, 5.25rem';

export function heroPortrait() {
  return getImage({
    src: portraitOriginal,
    width: 800,
    height: 1000,
    widths: [240, 360, 480, 640, 800, 960],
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
