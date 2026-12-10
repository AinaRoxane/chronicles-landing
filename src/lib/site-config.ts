/**
 * Site configuration — replaces the old `js/config.js`.
 * Only NEXT_PUBLIC_* values are exposed to the browser.
 *
 * `appUrl` is the Chronicles app origin used by every outbound link
 * (`${appUrl}/{locale}/auth/login`). It is read from `NEXT_PUBLIC_APP_URL`;
 * the legacy `NEXT_PUBLIC_APP_ORIGIN` name is still accepted as a fallback so
 * existing deployments keep working. A production build without either value
 * fails in `next.config.ts` — never hard-code an origin here.
 */
export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  appUrl:
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_APP_ORIGIN ||
    "",
  /**
   * Chronicles Studio (creator console). It is a separate app; the platform
   * already exposes it as NEXT_PUBLIC_API_STUDIO_LINK, so that name is accepted
   * too. Falls back to the reader app origin when unset.
   */
  studioUrl:
    process.env.NEXT_PUBLIC_STUDIO_URL ||
    process.env.NEXT_PUBLIC_API_STUDIO_LINK ||
    "",
  feedbackEmail: process.env.FEEDBACK_EMAIL ?? "",
  socials: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "",
    tiktok:
      process.env.NEXT_PUBLIC_TIKTOK_URL ||
      "",
  },
} as const;
