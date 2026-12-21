// Top menu: highlight the section currently on screen (and keep it in view on phones).
const links = [...document.querySelectorAll<HTMLAnchorElement>('.topnav a')];
const targets = links.map(a => document.querySelector(a.getAttribute('href')!));

const bar = document.querySelector<HTMLElement>('.topnav .nav');
let last = -1;

function mark() {
  let cur = 0;
  targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= innerHeight * 0.4) cur = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
  // on phones the menu scrolls sideways: keep the highlighted link in view
  if (cur !== last && bar && bar.scrollWidth > bar.clientWidth) {
    const a = links[cur].getBoundingClientRect(), b = bar.getBoundingClientRect();
    bar.scrollTo({ left: bar.scrollLeft + a.left - b.left - (bar.clientWidth - a.width) / 2, behavior: last < 0 ? 'auto' : 'smooth' });
  }
  last = cur;
}
addEventListener('scroll', mark, { passive: true });
mark();

export {};
