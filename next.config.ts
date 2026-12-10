import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * The Chronicles app origin feeds every outbound link (`/fr/auth/login`, the
 * header CTA, every page CTA). It must never be hard-coded in a component, so
 * a production build without it fails here instead of shipping broken links.
 */
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXT_PUBLIC_APP_ORIGIN;

if (process.env.NODE_ENV === "production" && !appUrl) {
  throw new Error(
    "NEXT_PUBLIC_APP_URL is required for a production build: set it to the " +
      "Origin of the Chronicles app (e.g. https://app.chronicles.mg). See .env.example.",
  );
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Next.js 16 runs Turbopack by default; Tailwind is wired through its
  // Turbopack loader (same setup create-next-app@16.4 generates).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
