// Pixel-art icons for the decorative layer, drawn from character grids ('X' = filled pixel).
const GRIDS = {
  skull: [
    '..XXXXXXX..',
    '.XXXXXXXXX.',
    'XXXXXXXXXXX',
    'XX..XXX..XX',
    'XX..XXX..XX',
    'XXXXX.XXXXX',
    '.XXXX.XXXX.',
    '..XXXXXXX..',
    '..X.X.X.X..',
    '..XXXXXXX..',
  ],
  lock: [
    '..XXXXX..',
    '.X.....X.',
    '.X.....X.',
    '.X.....X.',
    'XXXXXXXXX',
    'XXXXXXXXX',
    'XXXX.XXXX',
    'XXXX.XXXX',
    'XXXXXXXXX',
    'XXXXXXXXX',
  ],
  key: [
    '.XXX.........',
    'X...X........',
    'X...XXXXXXXXX',
    'X...X....X.X.',
    '.XXX.....X.X.',
  ],
  bug: [
    '..X.....X..',
    '...X...X...',
    '..XXXXXXX..',
    '.XX.XXX.XX.',
    'XXXXXXXXXXX',
    'X.XXXXXXX.X',
    'X.XXXXXXX.X',
    '..XXXXXXX..',
    '.X.......X.',
  ],
  shield: [
    'XXXXXXXXX',
    'X.......X',
    'X...X...X',
    'X..XXX..X',
    'X...X...X',
    '.X.....X.',
    '..X...X..',
    '...X.X...',
    '....X....',
  ],
  term: [
    'XXXXXXXXXXX',
    'X.........X',
    'X.X.......X',
    'X..X......X',
    'X.X..XXX..X',
    'X.........X',
    'XXXXXXXXXXX',
  ],
  spark: [
    '..X..',
    '..X..',
    'XXXXX',
    '..X..',
    '..X..',
  ],
} as const;

export type PixelIconName = keyof typeof GRIDS;

export function pixelIcon(name: PixelIconName) {
  const rows = GRIDS[name];
  const w = rows[0].length, h = rows.length;
  let rects = '';
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'X') rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }));
  return { w, h, svg: `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" fill="currentColor">${rects}</svg>` };
}
