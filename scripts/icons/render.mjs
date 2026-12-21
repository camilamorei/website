// Renders the eye mark (public/favicon.svg) into the bitmap icons that need it:
//   public/apple-touch-icon.png  180×180, full-bleed (iOS rounds the corners itself)
//   public/favicon.ico           48×48 PNG in an ICO wrapper, for clients that ask for /favicon.ico
// Run with `npm run icons` after changing favicon.svg, and commit the results.
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const pub = (f) => fileURLToPath(new URL(`../../public/${f}`, import.meta.url));
const favicon = readFileSync(pub('favicon.svg'), 'utf8');
// Touch icon: square black background and some padding around the eye.
const touch = favicon
  .replace("viewBox='0 0 32 32'", "viewBox='-5 -5 42 42'")
  .replace("<rect width='32' height='32' rx='8'", "<rect x='-5' y='-5' width='42' height='42'");
if (touch === favicon) throw new Error('favicon.svg changed shape; update scripts/icons/render.mjs');

const browser = await chromium.launch();
async function png(svg, size) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  const buf = await page.screenshot({ omitBackground: true });
  await page.close();
  return buf;
}
try {
  writeFileSync(pub('apple-touch-icon.png'), await png(touch, 180));

  // ICO container holding one PNG image (supported by every current browser).
  const img = await png(favicon, 48);
  const header = Buffer.alloc(6 + 16);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(48, 6); // width
  header.writeUInt8(48, 7); // height
  header.writeUInt8(0, 8); // palette size
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(img.length, 14); // image size
  header.writeUInt32LE(header.length, 18); // image offset
  writeFileSync(pub('favicon.ico'), Buffer.concat([header, img]));
  console.log('wrote public/apple-touch-icon.png and public/favicon.ico');
} finally {
  await browser.close();
}
