import { test, expect, type Page } from '@playwright/test';

const PAGES = [
  { path: './', lang: 'en', title: 'Camila Moreira Maciel · Offensive Security & Purple Team', ogImage: /\/og\.png$/, heading: 'What I practice', description: /^Camila Moreira Maciel, offensive security/, locale: 'en_US', toTop: 'Back to top', dot: 'Go to 1' },
  { path: 'pt/', lang: 'pt-BR', title: 'Camila Moreira Maciel · Segurança Ofensiva e Purple Team', ogImage: /\/og-pt\.png$/, heading: 'O que eu pratico', description: /^Camila Moreira Maciel, segurança ofensiva/, locale: 'pt_BR', toTop: 'Voltar ao topo', dot: 'Ir para 1' },
  { path: 'ru/', lang: 'ru', title: 'Camila Moreira Maciel · Наступательная безопасность и Purple Team', ogImage: /\/og-ru\.png$/, heading: 'Что я практикую', description: /^Camila Moreira Maciel: наступательная безопасность/, locale: 'ru_RU', toTop: 'Наверх', dot: 'Перейти к 1' },
];

/** Fails the test on any console error or uncaught exception. */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  return errors;
}

for (const p of PAGES) {
  test(`${p.lang} page renders without errors`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
    await expect(page.locator('h1')).toHaveText('Camila Moreira Maciel');
    await expect(page).toHaveTitle(p.title);
    // canonical: this page's own address, the same one link previews use
    const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
    expect(new URL(canonical!).pathname).toBe(new URL(page.url()).pathname);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical!);
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'Person').name).toBe('Camila Moreira Maciel');
    await expect(page.locator('#skills h2')).toHaveText(p.heading);
    await expect(page.locator(`link[rel=alternate][hreflang="${p.lang}"]`)).toHaveCount(1);
    // search snippet, link-preview locale and screen-reader labels are in the page's language
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', p.description);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', p.locale);
    await expect(page.locator('#toTop')).toHaveAttribute('aria-label', p.toTop);
    await expect(page.locator('#pjDots button').first()).toHaveAttribute('aria-label', p.dot);
    // link-preview image: declared, and actually served as a PNG
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toMatch(p.ogImage);
    // fetch from this server, even when the build points og:image at the live domain
    const img = await page.request.get(new URL(new URL(og!, page.url()).pathname, page.url()).href);
    expect(img.status()).toBe(200);
    expect(img.headers()['content-type']).toBe('image/png');
    expect(errors).toEqual([]);
  });
}

test.describe('language switch', () => {
  test.use({ reducedMotion: 'reduce' });

  test('opens the picked language and keeps the reading position', async ({ page }) => {
    await page.goto('./');
    await page.evaluate(() => scrollTo(0, 2500));
    // the switch sits at the top of the page and scrolls away, so click it in place (as the
    // terminal's `lang` command does) instead of letting Playwright scroll up to it
    await page.locator('#lang [data-l="pt"]').dispatchEvent('click');
    await expect(page).toHaveURL(/\/pt\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(2400);
    await expect(page.locator('#lang span.on')).toHaveText('PT');
  });

  test('clicking between the codes cycles EN → PT → RU', async ({ page }) => {
    await page.goto('pt/');
    await page.locator('#lang i').first().click();
    await expect(page).toHaveURL(/\/ru\/$/);
  });

  test('the English page sends a returning visitor to their language', async ({ page }) => {
    await page.goto('ru/');
    await page.goto('./');
    await expect(page).toHaveURL(/\/ru\/$/);
    await page.locator('#lang [data-l="en"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('page behaviour', () => {
  test.use({ reducedMotion: 'reduce' });

  test('menu highlights the section on screen and back-to-top appears after the hero', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.topnav a.on')).toHaveText('Home');
    await expect(page.locator('#toTop')).not.toHaveClass(/show/);
    await page.evaluate(() => scrollTo(0, document.getElementById('projects')!.getBoundingClientRect().top + scrollY + 200));
    await expect(page.locator('.topnav a.on')).toHaveText('Projects');
    await expect(page.locator('#toTop')).toHaveClass(/show/);
  });

  test('project slider pages through the cards', async ({ page }) => {
    await page.goto('./');
    const count = page.locator('#pjCount');
    const prev = page.locator('.pj-arrow.prev'), next = page.locator('.pj-arrow.next');
    await expect(count).toHaveText('1 / 5');
    await expect(prev).toBeDisabled();
    await next.click();
    await expect(count).toHaveText('2 / 5');
    await page.locator('#pjDots button').last().click();
    await expect(count).toHaveText('5 / 5');
    await expect(next).toBeDisabled();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(count).toHaveText('5 / 7');
  });

  test('rooms count matches the marquee list', async ({ page }) => {
    await page.goto('./');
    const shown = Number(await page.locator('.rooms-count b').textContent());
    const listed = await page.locator('#rooms .track span').count();
    expect(shown).toBe(listed);
  });
});

test.describe('motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('marquee rows are doubled for a seamless loop', async ({ page }) => {
    await page.goto('./');
    const rows = page.locator('#rooms .track');
    const first = rows.first();
    const all = await first.locator('span').count();
    const copies = await first.locator('span[aria-hidden="true"]').count();
    expect(copies * 2).toBe(all);
  });

  test('the injection demo plays when its card reaches mid-screen', async ({ page }) => {
    await page.goto('./');
    await page.locator('#pjDots button').nth(2).click(); // cards 3–5, including Juice Shop
    const card = page.locator('.pcard[data-demo="inj"]');
    await card.evaluate(el => { const r = el.getBoundingClientRect(); scrollTo(0, r.top + scrollY - innerHeight / 2 + r.height / 2); });
    await expect(page.locator('#injEmail')).toHaveText(/^e/, { timeout: 3000 });
  });

  test('the terminal demo replays on hover', async ({ page }) => {
    await page.goto('./');
    await page.locator('#pjDots button').last().click();
    const term = page.locator('#term');
    await expect(term).toContainText('root');
    await page.locator('.pcard[data-demo="term"]').hover();
    await expect(term).not.toContainText('root', { timeout: 2000 });
    await expect(term).toContainText('root', { timeout: 10000 });
  });
});

test.describe('search engines and browsers', () => {
  test('robots.txt allows crawling and points to the sitemap', async ({ request }) => {
    const res = await request.get('robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('User-agent: *');
    expect(body).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m);
  });

  test('sitemap lists the three language pages, each with its translations', async ({ request }) => {
    const res = await request.get('sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
    expect(locs.map(p => p.replace(/^.*?\/(pt\/|ru\/)?$/, '$1'))).toEqual(['', 'pt/', 'ru/']);
    expect(xml.match(/hreflang="/g)).toHaveLength(3 * 4); // en, pt-BR, ru and x-default per page
  });

  test('icons are served', async ({ request }) => {
    for (const [file, type] of [['favicon.svg', 'image/svg+xml'], ['favicon.ico', 'image/'], ['apple-touch-icon.png', 'image/png']]) {
      const res = await request.get(file);
      expect(res.status(), file).toBe(200);
      expect(res.headers()['content-type'], file).toContain(type);
    }
  });

  test('a missing page gets the 404 page, which is not indexed', async ({ page }) => {
    // Chrome logs the page's own 404 as a console error, so check failed requests instead.
    const failed: string[] = [];
    page.on('pageerror', e => failed.push(e.message));
    page.on('response', r => { if (r.status() >= 400 && !r.url().includes('no-such-page')) failed.push(`${r.status()} ${r.url()}`); });
    const res = await page.goto('no-such-page/');
    expect(res!.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText("This page doesn't exist");
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
    await page.getByRole('link', { name: 'Voltar ao início' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    expect(failed).toEqual([]);
  });
});
