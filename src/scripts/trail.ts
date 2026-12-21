// Stardust trail: a few pixels ease after the cursor's tip, each one chasing the one before,
// and turn pink over links, buttons and cards. The cursor itself is a CSS pixel cursor.
import { reduceMotion } from './env';

const dots = [...document.querySelectorAll<HTMLElement>('.trail span')];
if (!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches && dots.length) {
  const root = document.documentElement;
  const pts = dots.map(() => ({ x: -100, y: -100 }));
  let x = -100, y = -100, frame = 0;

  // runs only while the pixels are still catching up, then stops until the pointer moves
  const step = () => {
    let moving = false, px = x, py = y;
    pts.forEach((p, i) => {
      p.x += (px - p.x) * 0.35; p.y += (py - p.y) * 0.35;
      if (Math.abs(px - p.x) + Math.abs(py - p.y) > 0.5) moving = true;
      dots[i].style.transform = `translate(${Math.round(p.x)}px,${Math.round(p.y)}px)`;
      px = p.x; py = p.y;
    });
    frame = moving ? requestAnimationFrame(step) : 0;
  };

  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if (!root.classList.contains('trail-on')) {
      pts.forEach(p => { p.x = x; p.y = y; });
      root.classList.add('trail-on');
    }
    root.classList.toggle('trail-hover', !!(e.target as Element).closest('a,button,[role="button"],.pcard,.cg-card,.skill'));
    if (!frame) frame = requestAnimationFrame(step);
  }, { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('trail-on'));
}
