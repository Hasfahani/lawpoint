import { getImage } from 'astro:assets';
// The original stays untouched in assets/raw/. All crops are generated at build time.
import portraitOriginal from '../../assets/raw/akyuerek-portrait.jpg';

import { photos } from '../data/photos';

export const portrait = portraitOriginal;

/** Allow for the width of the landscape image before object-fit crops the sides. */
export function facade() {
  return getImage({
    src: photos.corner.src,
    width: 1200,
    widths: [480, 640, 800, 960, 1200, 1600, 1920, 2400],
    sizes: '(min-width: 52rem) max(64rem, 88vw), 119vw',
    format: 'webp',
    quality: 76,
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
