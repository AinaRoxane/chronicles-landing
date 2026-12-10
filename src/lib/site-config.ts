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
