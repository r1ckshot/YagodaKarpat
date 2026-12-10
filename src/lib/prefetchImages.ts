import { getImageProps, type StaticImageData } from 'next/image';

/** `sizes` of the full-screen lightbox photo: the prefetch must ask for the same file. */
export const LIGHTBOX_SIZES = '96vw';

const loaded = new Set<string>();
const key = (src: StaticImageData, sizes: string) => `${src.src}|${sizes}`;

/** True once this photo, at this size, has been downloaded in the current tab. */
export const isImageLoaded = (src: StaticImageData, sizes: string) => loaded.has(key(src, sizes));

export const markImageLoaded = (src: StaticImageData, sizes: string) => {
  loaded.add(key(src, sizes));
};

/** Downloads the optimized variants `next/image` would pick later. Skipped on Save-Data. */
export function prefetchImages(sources: StaticImageData[], sizes: string) {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return;

  for (const src of sources) {
    const { props } = getImageProps({ src, alt: '', fill: true, sizes });
    const img = new window.Image();
    img.onload = () => markImageLoaded(src, sizes);
    img.sizes = sizes;           // before srcset, so the right candidate is picked
    img.srcset = props.srcSet ?? '';
    img.src = props.src;
  }
}
