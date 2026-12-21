// Pixel-art night sky, drawn from a fixed seed so every build is identical. Used by
// NightSky.astro on the site and by scripts/og/render.mjs for the link-preview cards.
// Stars and the skyline are SVG patterns in screen pixels: they tile to any width and keep
// square pixels. Each animated part is its own element, so animation only touches opacity
// and transform (see src/styles/sky.css). The "hero" scene adds the moon, clouds, shooting
// star and city; "stars" is just the starfield, for the darker bands further down the page.
export type SkyScene = 'hero' | 'stars';

type Px = { x: number; y: number; s: number; c: string; o: number };
type Bld = { x: number; w: number; h: number };
type Win = { x: number; y: number; c: string };

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STAR = ['#F3E8FA', '#F3E8FA', '#F3E8FA', '#C3A1E8', '#F5D5E0'];
const WIN = ['#5E4675', '#5E4675', '#6C5185', '#C3A1E8', '#C3A1E8', '#F3E8FA', '#E8C77A'];
// skyline tile: the last building is clipped at the tile edge and the next tile starts a new one
const CW = 960, CH = 200;
const MOON_R = 9, MOON_N = MOON_R * 2;
const CRATERS = [[5.5, 6, 2.2], [12.5, 4.5, .9], [11, 11.5, 1.7], [6, 13.5, .9], [14.5, 9.5, .8]];
// clouds: long flat bars, [x, width] per 6px row
const CLOUDS = [
  { cls: 'c1', rows: [[18, 64], [0, 120], [30, 70]] },
  { cls: 'c2', rows: [[22, 40], [0, 96], [8, 128], [40, 60]] },
  { cls: 'c3', rows: [[0, 74], [14, 52]] },
];
// shooting star: a bright head and a fading trail, [x, y, w, h, colour, opacity]
const SHOOT: [number, number, number, number, string, number][] = [
  [0, 20, 4, 4, '#FFFFFF', 1], [4, 18, 6, 2, '#F3E8FA', .85], [10, 16, 8, 2, '#F3E8FA', .6],
  [18, 12, 10, 2, '#C3A1E8', .45], [28, 8, 12, 2, '#C3A1E8', .28], [40, 4, 20, 2, '#C3A1E8', .14],
];

const box = (x: number, y: number, w: number, h: number, c: string, o = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${o < 1 ? ` opacity="${+o.toFixed(2)}"` : ''}/>`;
const pixel = (p: Px) => box(p.x, p.y, p.s, p.s, p.c, p.o);
const win = (ws: Win[]) => ws.map(w => box(w.x, w.y, 3, 4, w.c)).join('');
const pattern = (pid: string, w: number, h: number, body: string) =>
  `<defs><pattern id="${pid}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${body}</pattern></defs><rect width="100%" height="100%" fill="url(#${pid})"/>`;
const svg = (cls: string, inner: string, viewBox?: string) =>
  `<svg class="${cls}"${viewBox ? ` viewBox="${viewBox}"` : ''} shape-rendering="crispEdges">${inner}</svg>`;

function moonPixels() {
  const px: Px[] = [];
  for (let y = 0; y < MOON_N; y++) for (let x = 0; x < MOON_N; x++) {
    const dx = x + .5 - MOON_R, dy = y + .5 - MOON_R, d = Math.hypot(dx, dy);
    if (d > MOON_R) continue;
    let c = '#E6E0EC';
    if (d > MOON_R - 1.6 && dx + dy > 2) c = '#BDB3CA'; // shaded lower-right rim
    else if (d > MOON_R - 1.2 && dx + dy < -6) c = '#F7F3FA'; // lit upper-left rim
    for (const [cx, cy, cr] of CRATERS) {
      const e = Math.hypot(x + .5 - cx, y + .5 - cy);
      if (e < cr) c = '#ABA0BA';
      else if (e < cr + .9 && x + .5 - cx + y + .5 - cy < 0) c = '#CFC7D9';
    }
    px.push({ x, y, s: 1, c, o: 1 });
  }
  return px;
}

/** The sky's inner markup; `id` prefixes the SVG pattern ids, so it must be unique on the page. */
export function skyMarkup(scene: SkyScene, id: string): string {
  const rand = rng(scene === 'hero' ? 20251220 : 77031);
  const pick = <T>(xs: T[]) => xs[Math.floor(rand() * xs.length)];

  // stars: one still layer and three twinkling ones, each with its own tile size so the
  // repeats don't line up into a visible grid
  function starTile(cls: string, w: number, h: number, n: number, sparkles: number) {
    const px: Px[] = [];
    for (let i = 0; i < n; i++) {
      const r = rand();
      px.push({ x: Math.floor(rand() * w / 2) * 2, y: Math.floor(rand() * h / 2) * 2, s: r < .72 ? 2 : r < .93 ? 3 : 4, c: pick(STAR), o: .35 + rand() * .65 });
    }
    // four-point sparkles: a 2px core with 2px arms
    for (let i = 0; i < sparkles; i++) {
      const x = Math.floor(rand() * (w - 12) / 2) * 2 + 6, y = Math.floor(rand() * (h - 12) / 2) * 2 + 6;
      px.push({ x, y, s: 2, c: '#FFFFFF', o: 1 });
      for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) px.push({ x: x + dx, y: y + dy, s: 2, c: '#F3E8FA', o: .75 });
      for (const [dx, dy] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) px.push({ x: x + dx, y: y + dy, s: 2, c: '#C3A1E8', o: .35 });
    }
    return svg(`sky-stars ${cls}`, pattern(`${id}-${cls}`, w, h, px.map(pixel).join('')));
  }
  const dense = scene === 'hero' ? 1 : .45;
  let out = [
    starTile('still', 560, 520, Math.round(70 * dense), 0),
    starTile('tw1', 610, 470, Math.round(22 * dense), 1),
    starTile('tw2', 690, 580, Math.round(22 * dense), 1),
    starTile('tw3', 470, 630, Math.round(18 * dense), 1),
  ].join('');
  if (scene !== 'hero') return out;

  // skyline: a far row of taller, fainter towers and a near row with windows
  function row(minW: number, maxW: number, minH: number, maxH: number) {
    const bs: Bld[] = [];
    for (let x = 0; x < CW;) {
      const w = Math.round((minW + rand() * (maxW - minW)) / 4) * 4;
      bs.push({ x, w, h: Math.round((minH + rand() * (maxH - minH)) / 4) * 4 });
      x += w + (rand() < .25 ? 4 : 0);
    }
    return bs;
  }
  const skyline = (bs: Bld[], c: string) => bs.map(b => {
    const top = CH - b.h;
    let roof = '';
    if (rand() < .3) roof = box(b.x + Math.round(b.w / 8) * 4 - 2, top - 12, 4, 12, c); // antenna
    else if (rand() < .3) roof = box(b.x + 4, top - 8, b.w - 8, 8, c); // stepped roof
    return box(b.x, top, b.w, b.h, c) + roof;
  }).join('');
  const far = row(36, 84, 70, 168), near = row(28, 76, 36, 120);
  const farSvg = skyline(far, '#170E23'), nearSvg = skyline(near, '#08050D');
  const lit: Win[] = [], flickA: Win[] = [], flickB: Win[] = [], farLit: Win[] = [];
  for (const b of near) for (let y = CH - b.h + 8; y < CH - 10; y += 10) for (let x = b.x + 6; x < b.x + b.w - 6; x += 8) {
    const r = rand();
    const p = { x, y, c: pick(WIN) };
    if (r < .1) lit.push(p); else if (r < .125) flickA.push(p); else if (r < .15) flickB.push(p);
  }
  for (const b of far) for (let y = CH - b.h + 10; y < CH - 40; y += 12) for (let x = b.x + 6; x < b.x + b.w - 6; x += 10)
    if (rand() < .06) farLit.push({ x, y, c: '#3D2A52' });
  const city = (pid: string, body: string) => pattern(`${id}-${pid}`, CW, CH, body);

  out += svg('sky-shoot', SHOOT.map(([x, y, w, h, c, o]) => box(x, y, w, h, c, o)).join(''), '0 0 60 24');
  out += CLOUDS.map(c => svg(`sky-cloud ${c.cls}`, c.rows.map(([x, w], i) => `<rect x="${x}" y="${i * 6}" width="${w}" height="6"/>`).join(''), `0 0 128 ${c.rows.length * 6}`)).join('');
  out += svg('sky-moon', moonPixels().map(pixel).join(''), `0 0 ${MOON_N} ${MOON_N}`);
  out += '<div class="sky-city">'
    + svg('far', city('far', farSvg + win(farLit)))
    + svg('near', city('near', nearSvg + win(lit)))
    + svg('lights a', city('la', win(flickA)))
    + svg('lights b', city('lb', win(flickB)))
    + '</div>';
  return out;
}
