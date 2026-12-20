// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE_PATH come from the CI workflow (actions/configure-pages), so the same
// build works at https://camilamorei.github.io/website/ and at a custom domain root.
const site = process.env.SITE || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
