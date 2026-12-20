// Top menu: highlight the section currently on screen.
const links = [...document.querySelectorAll<HTMLAnchorElement>('.topnav a')];
const targets = links.map(a => document.querySelector(a.getAttribute('href')!));

function mark() {
  let cur = 0;
  targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= innerHeight * 0.4) cur = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
}
addEventListener('scroll', mark, { passive: true });
mark();

export {};
