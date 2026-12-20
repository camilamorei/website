// Mouse trail: the dot sticks to the pointer, the ring eases behind it and grows over links and buttons.
import { reduceMotion } from './env';

const dot = document.querySelector<HTMLElement>('.trail-dot');
const ring = document.querySelector<HTMLElement>('.trail-ring');
if (!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches && dot && ring) {
  const root = document.documentElement;
  let x = -100, y = -100, rx = -100, ry = -100, on = false;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if (!on) { on = true; rx = x; ry = y; root.classList.add('trail-on'); }
    dot.style.transform = `translate(${x}px,${y}px)`;
    root.classList.toggle('trail-hover', !!(e.target as Element).closest('a,button,[role="button"],.pcard,.cg-card,.skill'));
  }, { passive: true });
  document.addEventListener('pointerleave', () => { on = false; root.classList.remove('trail-on'); });
  (function loop() {
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
}
