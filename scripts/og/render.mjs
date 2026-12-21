// Renders scripts/og/card.html once per language, the images shown in link previews:
// public/og.png (English), public/og-pt.png and public/og-ru.png. The subtitle comes from
// src/i18n and the night sky from the same generator as the site, so each card shows what
// that page's hero shows.
// Run with `npm run og` after changing the card, the avatar or those strings; commit the PNGs.
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import en from '../../src/i18n/en.ts';
import pt from '../../src/i18n/pt.ts';
import ru from '../../src/i18n/ru.ts';
import { skyMarkup } from '../../src/components/night-sky.ts';

const LANGS = [
  { lang: 'en', html: 'en', file: 'og.png', t: en },
  { lang: 'pt', html: 'pt-BR', file: 'og-pt.png', t: pt },
  { lang: 'ru', html: 'ru', file: 'og-ru.png', t: ru },
];
const card = new URL('./card.html', import.meta.url).href;

const browser = await chromium.launch();
try {
  for (const { html, file, t } of LANGS) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(card, { waitUntil: 'networkidle' });
    await page.evaluate(([lang, sky, sub]) => {
      document.documentElement.lang = lang;
      document.getElementById('sky').innerHTML = sky;
      const el = document.getElementById('sub');
      el.textContent = sub;
      // Too long for one line (Russian): break at the " · " separator instead of leaving it dangling.
      if (el.getClientRects().length && el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * 1.5) {
        el.replaceChildren(...sub.split(' · ').flatMap((part, i) => (i ? [document.createElement('br'), part] : [part])));
      }
    }, [html, skyMarkup('hero', 'og'), t['hero.sub']]);
    // Load each font for the text it shows (Cyrillic is a separate download), and fail
    // rather than silently render fallback fonts.
    const ok = await page.evaluate(async () => {
      const text = (sel) => document.querySelector(sel).textContent;
      const need = [
        ['400 84px Redaction', text('h1')],
        ['400 24px Geist', text('#sub').toUpperCase()],
        ['400 20px "Geist Mono"', text('.brand') + text('.hello')],
      ];
      await Promise.all(need.map(([font, s]) => document.fonts.load(font, s)));
      return need.every(([font, s]) => document.fonts.check(font, s)) && document.querySelector('img').complete;
    });
    if (!ok) throw new Error(`${file}: fonts or avatar did not load; is the network up?`);
    // the subtitle must stay clear of the avatar
    const gap = await page.evaluate(() => document.querySelector('.avatar').getBoundingClientRect().left - document.getElementById('sub').getBoundingClientRect().right);
    if (gap < 24) throw new Error(`${file}: subtitle runs into the avatar (gap ${Math.round(gap)}px)`);
    const out = fileURLToPath(new URL(`../../public/${file}`, import.meta.url));
    await page.screenshot({ path: out });
    await page.close();
    console.log(`wrote ${out}`);
  }
} finally {
  await browser.close();
}
