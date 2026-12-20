// Renders scripts/og/card.html to public/og.png (1200×630), the image shown in link previews.
// Run with `npm run og` after changing the card or the avatar, and commit the PNG.
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const card = new URL('./card.html', import.meta.url);
const out = fileURLToPath(new URL('../../public/og.png', import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(card.href, { waitUntil: 'networkidle' });
// Fail rather than silently render fallback fonts.
const ok = await page.evaluate(async () => {
  const faces = ['400 84px Redaction', '400 24px Geist', '400 20px "Geist Mono"'];
  await Promise.all(faces.map(f => document.fonts.load(f)));
  return faces.every(f => document.fonts.check(f)) && document.querySelector('img').complete;
});
if (!ok) { await browser.close(); throw new Error('Fonts or avatar did not load; is the network up?'); }
await page.screenshot({ path: out });
await browser.close();
console.log(`wrote ${out}`);
