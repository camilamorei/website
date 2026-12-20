import { defineConfig, devices } from '@playwright/test';

// Runs against the production build served by `astro preview`. Build first (`npm run build`).
// BASE_PATH must match the one the site was built with (CI builds for GitHub Pages' path).
const PORT = 4322;
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}${base}`, ...devices['Desktop Chrome'] },
  webServer: {
    // --ignore-lock keeps the server in the foreground (Astro backgrounds it when it detects an AI agent)
    // and lets it run alongside a preview server you already have open.
    command: `npx astro preview --port ${PORT} --ignore-lock`,
    url: `http://localhost:${PORT}${base}`,
    reuseExistingServer: !process.env.CI,
  },
});
