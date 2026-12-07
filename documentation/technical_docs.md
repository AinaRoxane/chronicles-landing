# chronicles-landing — Technical documentation

The public marketing site: what Chronicles is, who writes on it, what it costs, and the
announcements worth reading. It is **static content** — no authentication, no API calls, no
user data.

> Companion docs: [`api_specs.md`](./api_specs.md) (there is no API; this page documents the
> i18n and link contracts instead), [`runbooks.md`](./runbooks.md), repo `README.md`.

---

## 1. Runtime shape

| Item | Value |
|---|---|
| Framework | Next.js **16.4.6** (App Router, Turbopack), React 19.3.0 |
| i18n | **next-intl 4.16.2** (not intlayer — a different mechanism from the product apps) |
| Styling | Tailwind **4.3.5**, wired through the `@tailwindcss/turbopack` loader |
| Port | **3001** (`next dev -p 3001`, `next start -p 3001`) |
| Data | none — no fetch, no database, no auth |
| Tests | none; `npm run typecheck` + `npm run lint` + `npm run build` |

## 2. Locales — currently French only

```ts
// src/i18n/routing.ts
locales: ["fr"]        // other locales get a prefix later, e.g. /en/…
```

Consequences worth knowing before touching links:

- **French is unprefixed**: `/`, `/about`, `/creators`, `/pricing`, `/announcement`.
- Adding `"en"` to `routing.locales` makes English live at `/en/...` while French keeps `/`.
- Copy lives in `messages/<locale>.json` (today `messages/fr.json` only). A missing key renders
  the key path — there is no silent fallback to English, because there is no English bundle.

`src/i18n/navigation.ts` exports the locale-aware `Link` / `redirect`; **use those**, not
`next/link`, or a future locale switch will drop the prefix.

## 3. Directory map

```
app/[locale]/
  (site)/            public shell (header + footer + locale switch)
    page.tsx         home
    about/ creators/ pricing/ announcement/
  (not-found)/[...rest]/page.tsx      real 404 for unknown paths
src/
  components/  layout/ (shell) · pages/ (page-level composition) ·
               sections/ (hero, features, pricing table…) · seo/ · ui/ (buttons, cards)
  i18n/        request.ts (getRequestConfig) · routing.ts (locales) · navigation.ts (Link)
  lib/         small helpers
  styles/      global CSS + Tailwind entry
messages/fr.json   all copy
proxy.ts           middleware: resolves/rewrites the [locale] segment
```

Composition rule: a **page** composes **sections**; a section may use **ui** primitives. No
page imports another page.

## 4. What this app deliberately does *not* do

| Not here | Where it lives |
|---|---|
| Sign-up / login | reader app `/auth/login` → mijery-sso |
| Reading, the catalogue | reader app (`:3000`) |
| Author/curator tools | Chronicle Studio (`:4000`) |
| Analytics, pricing enforcement | chronicles-api |
| Cookie banners / consent state | MIJERY ID (terms acceptance) |

Keeping the landing app dependency-free is intentional: it must survive an API outage, and it
must load fast on a slow Malagasy mobile connection.

## 5. SEO

`src/components/seo/` centralises metadata. Because the site is one locale today, canonical
URLs are the unprefixed paths. **When a second locale is added**, the canonical for each page
must include its prefix, and `alternates.languages` should be filled — otherwise the two
locales compete in search.

There is no `sitemap.xml` / `robots.txt` route yet; if you add one it belongs in `app/` (Next
generates it as a route handler).

## 6. Known constraints

| Constraint | Why |
|---|---|
| One locale | `routing.locales = ["fr"]`; the header switcher has nothing to switch to |
| No data layer | any "live" number on the page would have to be fetched at build time or hand-written |
| Tailwind via a Turbopack loader | a CSS plugin outside that loader chain will not apply |
| Links must use `src/i18n/navigation` | plain `next/link` drops the locale prefix once a second locale exists |
| Copy in JSON, not JSX | a new string in a component is a missing-key bug waiting to happen |
