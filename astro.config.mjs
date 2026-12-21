// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE_PATH come from the CI workflow (actions/configure-pages), so the build follows
// the repository's Pages settings. Locally it defaults to the live domain, which canonical
// links, the sitemap and link previews need as absolute URLs.
const site = process.env.SITE || 'https://camilasec.dev';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
