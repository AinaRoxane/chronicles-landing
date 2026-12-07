# chronicles-landing — Runbook

Run everything from `~/Documents/CHRONICLES/chronicles-landing`.

---

## 1. Prerequisites

| Dependency | Why |
|---|---|
| Node 20+ | Next 16.4 |
| Nothing else | no database, no API, no auth — this app runs alone |

That is the point: it must stay up while the rest of the platform is down.

## 2. First run

```bash
npm install
npm run dev        # http://localhost:3001
```

No `.env` is required today. If you add one, remember Next only exposes `NEXT_PUBLIC_*` to the
browser.

## 3. Validation loop

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run build       # the only check that proves every route compiles
```

## 4. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| A label renders as `home.hero.title` | the key is missing from `messages/fr.json` | add it (and check the section that reads it) |
| 404 on a page that exists | the file is outside `app/[locale]/(site)/`, so the middleware never matches it | move it under `(site)` |
| Links lose the `/fr` prefix behaviour | a plain `next/link` was used instead of `src/i18n/navigation` | import the exported `Link` |
| Tailwind classes do nothing | the CSS file is outside the Turbopack loader rule in `next.config.ts` | keep imports inside `src/styles/` |
| Styles look right in dev, broken in prod | a class was built dynamically (`` `text-${x}` ``) and Tailwind could not see it | use a static class map |
| Adding `en` shows French copy under `/en` | `messages/en.json` was not added | add the bundle **before** the locale |
| Build fails on a TypeScript error you cannot find | the route segment types are generated | `rm -rf .next && npm run build` |

## 5. Adding a locale (the one migration this app will need)

1. `messages/en.json` — copy the shape of `fr.json`, translate every value.
2. `src/i18n/routing.ts` — `locales: ["fr", "en"]`; keep `defaultLocale: "fr"` so French
   stays unprefixed.
3. Replace any remaining `next/link` with the locale-aware `Link` from `src/i18n/navigation`.
4. SEO: add `alternates.languages` to the metadata, and make the canonical per-locale.
5. QA: `/` (French) and `/en` both render, and the switcher keeps you on the same page.

## 6. Build & deploy

```bash
npm ci
npm run build
npm start          # port 3001
```

It is a static-content Next app: deploy behind any reverse proxy, or export it statically if
you drop the middleware. There is no runtime state to migrate.

## 7. Relationship to the other apps

| App | Port | Depends on the landing app? |
|---|---|---|
| chronicles-landing | 3001 | — |
| chronicles-front | 3000 | links to it (`NEXT_PUBLIC_LANDING_URL`) |
| chronicles-studio-front | 4000 | links to the reader app |
| chronicles-api | 8081 | no |
| mijery-sso | 8082 | no |
| mijery-media | 8090 | no |

Nothing in the landing app calls the API, so **API/SSO outages must not affect it**. If a page
here starts failing during a backend incident, something has been added that should not be
there.
