/**
 * Cloudinary delivery URLs (public, read-only — no API key or secret involved).
 * Media lives in the "webapp" folder of the EverGlow Cloudinary account; see src/content/media.ts.
 *
 * Every URL asks Cloudinary for the best format and quality for the visitor's browser
 * (f_auto / q_auto) and never upscales (c_limit), so 4K originals are delivered at web size.
 */

export const CLOUDINARY_CLOUD_NAME = "dksds2iwc";

const base = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}`;

/** Full film, for playback with sound. */
export function videoUrl(publicId: string, width = 720) {
  return `${base}/video/upload/f_auto:video,q_auto,c_limit,w_${width}/${publicId}.mp4`;
}

/** Short, silent excerpt for looping card previews: much lighter than the full film. */
export function previewUrl(publicId: string, [start, duration]: readonly [number, number], width = 480) {
  return `${base}/video/upload/so_${start},du_${duration},ac_none,f_auto:video,q_auto:eco,c_limit,w_${width}/${publicId}.mp4`;
}

/** A still frame from a video, at `at` seconds. */
export function posterUrl(publicId: string, at = 0, width = 720) {
  return `${base}/video/upload/so_${at},f_auto,q_auto,c_limit,w_${width}/${publicId}.jpg`;
}

/** next/image loader for Cloudinary images: `src` is the public ID. */
export function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `${base}/image/upload/f_auto,c_limit,w_${width},q_${quality || "auto"}/${src}`;
}
