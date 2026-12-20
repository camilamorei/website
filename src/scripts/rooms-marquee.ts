// TryHackMe rooms marquee: each row is rendered once; a hidden copy makes the scroll loop seamless.
import { reduceMotion } from './env';

if (!reduceMotion) {
  document.querySelectorAll<HTMLElement>('#rooms .track').forEach(track => {
    for (const item of [...track.children]) {
      const copy = item.cloneNode(true) as HTMLElement;
      copy.setAttribute('aria-hidden', 'true');
      track.appendChild(copy);
    }
  });
}
