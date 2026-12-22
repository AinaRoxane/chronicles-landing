import { siteConfig } from "./site-config";

/**
 * Build the external login URL for a given locale.
 * Redirects to the Chronicles application (auth, reader, studio).
 * The origin always comes from `NEXT_PUBLIC_APP_URL` (see site-config.ts):
 * a production build without it fails, so no origin is ever hard-coded here.
 */
export function loginUrl(locale: string): string {
  const short = locale.split("-")[0]; // "mg-MG" -> "mg"
  return `${siteConfig.appUrl}/${short}/auth/login`;
}

/** Public "Explorer" page of the Chronicles reader app. */
export function exploreUrl(locale: string): string {
  const short = locale.split("-")[0];
  return `${siteConfig.appUrl}/${short}/explore`;
}

/**
 * Chronicles Studio (creator console). Falls back to the reader app origin,
 * where a signed-in creator reaches Studio from their account.
 */
export function studioUrl(): string {
  return siteConfig.studioUrl || siteConfig.appUrl;
}

/** Feedback mailto link (same destination as the old `data-link="feedback"`). */
export function feedbackMailto(): string {
  const subject = encodeURIComponent("Feedback — Chronicles MG");
  return `mailto:${siteConfig.feedbackEmail}?subject=${subject}`;
}

/** Plain contact mailto (creator signup requests, etc.). */
export function contactMailto(): string {
  return `mailto:${siteConfig.feedbackEmail}`;
}

export const socialLinks = siteConfig.socials;
