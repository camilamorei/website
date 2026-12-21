# camilasec.dev

Camila Moreira Maciel's portfolio, built with [Astro](https://astro.build) as a static site in three languages:
English at `/`, Portuguese at `/pt/` and Russian at `/ru/`.

## Development

The toolchain (Node.js 22, lychee and oxipng) comes from the Nix flake, so nothing needs to be installed globally.

```sh
direnv allow          # once; or run `nix develop` to enter the shell by hand
npm install
npm run dev           # http://localhost:4321
```

| Command            | What it does                                                         |
| ------------------ | -------------------------------------------------------------------- |
| `npm run dev`      | Dev server with live reload                                          |
| `npm run build`    | Builds the static site into `dist/`                                  |
| `npm run preview`  | Serves `dist/` the way production does                               |
| `npm run check`    | Type-checks everything, including that every translation key exists |
| `npm run validate` | Validates the built HTML                                             |
| `npm test`         | Playwright smoke tests against the built site (run `build` first)    |
| `npm run links`    | Checks every link in the built site (run `build` first)              |
| `npm run og`       | Re-renders the link-preview images (`public/og*.png`), one per language |
| `npm run icons`    | Re-renders `apple-touch-icon.png` and `favicon.ico` from `favicon.svg` |

The first `npm test` needs a browser: `npx playwright install chromium`.

### Base path

The site builds for https://camilasec.dev by default. To build it for a sub-path, such as the GitHub Pages project URL,
set `SITE` and `BASE_PATH`, and use the same `BASE_PATH` for the tests and link check:

```sh
SITE=https://camilamorei.github.io BASE_PATH=/website npm run build
BASE_PATH=/website npm test
```

CI takes both values from the repository's Pages settings, so adding a custom domain needs no code change.

## Where things live

```
src/pages/            one page per language (each renders <Home lang=…/>), the 404 page,
                      and robots.txt / sitemap.xml, generated from the language list
src/components/       page sections (Hero, About, Skills, Certifications, Projects, Contact, Footer…)
src/components/demos/ the animated project thumbnails
src/data/             content: profile links, skills, certifications, projects, TryHackMe rooms
src/i18n/             UI strings: en.ts, pt.ts, ru.ts, plus helpers
src/scripts/          client-side behaviour, one module per feature, loaded from main.ts
src/styles/           global CSS, one file per section, imported in order from index.css
public/img/           images, served as-is
tests/                Playwright smoke tests
```

### Editing text

- **Page title and search description**: `meta.*` keys in the same files.
- **Section text** (headings, intros, buttons): add or change the key in `src/i18n/en.ts`, then in `pt.ts` and `ru.ts`.
  `npm run check` fails if a language is missing a key or has one that English doesn't.
- **Projects, certifications, skills**: edit `src/data/`. A text field is either a plain string (the same in every
  language) or `{ en, pt, ru }`.
- **TryHackMe rooms**: add to the list in `src/data/rooms.ts`. The count shown on the card is computed from it.

The language switch stores the visitor's choice in `localStorage`, so `/` sends returning visitors to their language.

## Deployment

`.github/workflows/site.yml` runs on every push and pull request: type-check, build, HTML validation,
smoke tests and link check. Pushes to `master` are then deployed to GitHub Pages.

This requires **Settings → Pages → Build and deployment → Source: GitHub Actions** on the repository.
