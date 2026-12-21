# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static Astro portfolio for Camila Moreira Maciel, live at https://camilasec.dev, in three languages: English at `/`, Portuguese at `/pt/` and Russian at `/ru/`. It was migrated from a single hand-written `index.html` and kept pixel-identical. Treat the current look as the spec: a change that isn't meant to be visible must not move a pixel.

## Toolchain and commands

Node 22, lychee and oxipng come from the Nix flake (`flake.nix`, nixpkgs `nixos-26.05`). Nothing is installed globally. If direnv hasn't loaded the shell, prefix commands with `nix develop -c`.

```sh
npm run dev        # dev server on :4321
npm run build      # static site into dist/
npm run check      # astro check: types, including translation-key parity
npm run validate   # html-validate on dist/ (run build first)
npm test           # Playwright smoke tests against dist/ (run build first)
npm run links      # lychee over dist/ (run build first)
npm run og         # re-render public/og.png, og-pt.png, og-ru.png
npm run icons      # re-render apple-touch-icon.png and favicon.ico from public/favicon.svg
```

- **One test:** `npx playwright test -g "language switch"`, or `npx playwright test tests/smoke.spec.ts:<line>`.
- **The first test run** needs a browser: `npx playwright install chromium`.
- **How tests start the server:** Playwright runs its own `astro preview --port 4322 --ignore-lock`. Without `--ignore-lock`, Astro 7 backgrounds the preview server when it detects an agent and refuses a second one per project, and Playwright reports that as a crash.
- **Base path:** `SITE` defaults to `https://camilasec.dev` and `BASE_PATH` to `/`. When building for a sub-path (`SITE=https://camilamorei.github.io BASE_PATH=/website npm run build`), run `npm test` and `npm run links` with the same `BASE_PATH`.

CI (`.github/workflows/site.yml`) runs check → build → validate → test → links inside `nix develop` on every push and pull request. It deploys `master` to GitHub Pages, with SITE and BASE_PATH taken from `actions/configure-pages`. Actions are pinned to full commit SHAs, with the version in a comment; keep it that way when updating them. The root `CNAME` file is unused: Pages deploys through Actions, so the custom domain lives in the repo's Pages settings.

## Architecture

**Pages and layout**
- `src/pages/index.astro`, `pt/index.astro` and `ru/index.astro` each render `<Home lang=…/>`.
- `src/layouts/Base.astro` owns the whole `<head>`: translated title and description, canonical, hreflang, Open Graph, JSON-LD, icons and fonts.
- The English page alone has an inline script that sends a returning visitor to the language saved in `localStorage.lang`.
- `notFound` mode (used by `src/pages/404.astro`) drops the SEO tags, the redirect and the page scripts, and adds `noindex`.
- `robots.txt.ts` and `sitemap.xml.ts` are build-time endpoints, generated from `LANGS`.

**URLs.** Never hard-code `/`. Use `langPath(lang)` and `asset(path)` from `src/i18n/index.ts`, which respect `BASE_PATH`, and `absolute(path, Astro.site)` for absolute URLs.

**Translations**
- UI strings are keyed in `src/i18n/en.ts`. `pt.ts` and `ru.ts` are typed `satisfies Record<keyof typeof en, string>`, so `npm run check` fails on a missing or extra key.
- `t(key, { n })` fills `{n}`-style placeholders.
- Values may contain trusted inline HTML and are rendered with `set:html`.
- Per-item content lives in `src/data/*.ts`, as `Text = string | { en, pt, ru }`. A plain string means "same in every language".
- Some visible labels ("The problem", "Featured", "✓ completed", chips, tech lines) are deliberately English on every page, to match the original site. Don't translate them as a side effect of other work.

**Client scripts.** `src/scripts/main.ts` imports one module per behaviour, and the order matters:
- `lang-switch` must run first, because it restores the scroll position saved during a language change before Lenis starts.
- Lenis is bundled from npm and exported from `smooth-scroll.ts`.
- A script module with no imports must end with `export {};`, or `astro check` treats it as a global script and reports redeclared variables.
- Demos autoplay through an IntersectionObserver on `[data-demo]` cards.

**CSS**
- `src/styles/index.css` imports plain global stylesheets, one per section, in cascade order.
- Don't use Astro scoped `<style>`: scoping changes selector specificity, and so which rule wins.
- Reveal-on-scroll and other motion apply only under the `js` class, which Base sets inline when IntersectionObserver exists and reduced motion is off.
- `not-found.css` is imported only by the 404 page.

**Generated images.** `public/og*.png` and the bitmap icons are committed outputs, not hand-made:
- `scripts/og/render.mjs` fills `scripts/og/card.html` with each language's `hero.sub` and the night sky from `src/components/night-sky.ts`. Re-run `npm run og` after changing that string, the card, the sky or the avatar.
- The render scripts fail on purpose if web fonts or the avatar don't load.

## Verifying visual changes

Smoke tests cover behaviour, not appearance. When a change should be invisible:
1. Build `master` and the branch.
2. Serve each from its own port.
3. Compare full-page Playwright screenshots (`reducedMotion: 'reduce'`) of all three languages at several widths. Use a pixel diff such as pixelmatch, not by eye.

Google Fonts sometimes loads late, which makes screenshot diffs fail at random. Re-run before trusting a diff, or block `fonts.googleapis.com` and `fonts.gstatic.com` on both sides. Port 4321 may already be taken by a developer's `astro dev`; pick other ports.

## Editing content

- **Projects, certifications, skills, profile links:** `src/data/`.
- **TryHackMe rooms:** `src/data/rooms.ts`. The count shown on the card is computed from the list.
- **Section text, page title and search description:** the `meta.*` and other keys in `src/i18n/{en,pt,ru}.ts`.
