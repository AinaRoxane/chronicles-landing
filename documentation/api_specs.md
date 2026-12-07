# chronicles-landing — Interface specification

This app has **no API of its own** (no routes, no data, no auth). What it exposes to the rest
of the platform is a set of **public URLs**, and what it consumes is a **copy catalogue**. Both
are specified here, because they are the only things that can break.

---

## 1. Pages served

| URL (French, unprefixed) | Purpose | Primary CTA |
|---|---|---|
| `/` | home: what Chronicles is, formats (webnovel/webcomic), Malagasy focus | → reader app |
| `/creators` | why write here: audience, formats, revenue share | → Studio / author onboarding |
| `/pricing` | free chapters vs paid chapters, coin model | → reader app |
| `/about` | the project, the language, the team | — |
| `/announcement` | product announcements (long-form) | → reader app |
| `/{anything-else}` | real 404 page (`(not-found)/[...rest]`) | → `/` |

When a second locale is enabled, every URL above gains a prefix (`/en/...`) **except French**,
which stays unprefixed.

## 2. Outbound links (the real contract)

The landing site is the top of the funnel; these links are the hand-off points.

| Destination | Purpose | Notes |
|---|---|---|
| Reader app (`:3000` in dev) | read / sign up | the app owns its own auth redirect |
| Chronicle Studio (`:4000` in dev) | author & curator tools | requires an AUTHOR/CURATOR/ADMIN role |
| MIJERY ID (`:8082`) | account management | only reachable from the reader app, not linked directly here |

> The reader app's `NEXT_PUBLIC_LANDING_URL` points back here, so the two apps must agree on
> each other's origin. Neither origin is hardcoded in the landing app — keep it that way.

## 3. Copy contract (`messages/fr.json`)

One bundle, French. Structure mirrors the page it serves:

```
home.hero.*            title, subtitle, primary/secondary CTA labels
home.formats.*         webnovel / webcomic descriptions
home.audience.*        reader vs author value propositions
creators.*             what an author gets, revenue share wording
pricing.*              free vs paid, coin explanation, FAQ
about.*                story, mission, language
announcement.*         announcement entries
common.*               nav labels, footer, CTA verbs
```

Rules:

- A component **never** contains user-visible prose; it reads a key.
- A missing key renders the key path (e.g. `home.hero.title`) — treat that in QA as a bug.
- Adding a locale = adding `messages/<locale>.json` **and** the code to `routing.locales`. A
  half-added locale serves French copy under `/en/...`, which is worse than no `/en/...`.

## 4. SEO surface

| Item | Today | When a second locale lands |
|---|---|---|
| Canonical | unprefixed path | must include the active prefix |
| `alternates.languages` | not emitted | fill with every locale |
| OpenGraph image | shared static asset | can stay shared |
| `sitemap.xml` / `robots.txt` | not implemented | add `app/sitemap.ts` / `app/robots.ts` |

## 5. Acceptable use

There is no form here — no sign-up, no newsletter, no contact submission. If one is ever added
it must not collect credentials: identity belongs to MIJERY ID, and duplicating a password field
on a marketing page is the classic way to teach users to phish themselves.
