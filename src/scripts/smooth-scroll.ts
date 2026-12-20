// Smooth, gliding scroll (Lenis); in-page links glide to their section.
import Lenis from 'lenis';
import { reduceMotion } from './env';

export let lenis: Lenis | null = null;

if (!reduceMotion) {
  const instance = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.9 });
  lenis = instance;
  const raf = (time: number) => { instance.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    instance.scrollTo(a.getAttribute('href')!, { offset: -24, duration: 1.6 });
  }));
}
