import { booted } from './boot';

// Terminal flourishes: type the whoami prompt, decode the name and subtitle, then decode
// section headings and eyebrows as they scroll in. Only when the `js` class is set.
const GLYPHS = '!<>-_\\/[]{}=+*^?#01$%&';
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

// Swap each letter for a span showing a random glyph, settle them left to right, then put
// the original text nodes back so the markup ends exactly as it started.
function decode(el: Element, duration = 700): Promise<void> {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const groups: { orig: Text; nodes: Node[] }[] = [];
  const cells: HTMLSpanElement[] = [];
  for (const orig of texts) {
    const nodes: Node[] = [];
    for (const ch of orig.data) {
      if (/\s/.test(ch)) { nodes.push(document.createTextNode(ch)); continue; }
      const s = document.createElement('span');
      s.className = 'dc'; s.textContent = ch; s.dataset.g = glyph();
      nodes.push(s); cells.push(s);
    }
    orig.replaceWith(...nodes);
    groups.push({ orig, nodes });
  }
  return new Promise(resolve => {
    const start = performance.now();
    let last = 0;
    const frame = (now: number) => {
      const p = (now - start) / duration;
      const shuffle = now - last > 55;
      if (shuffle) last = now;
      let open = 0;
      cells.forEach((s, i) => {
        if (s.classList.contains('ok')) return;
        if (p >= 0.25 + (i / cells.length) * 0.75) s.classList.add('ok');
        else { open++; if (shuffle) s.dataset.g = glyph(); }
      });
      if (open) { requestAnimationFrame(frame); return; }
      for (const { orig, nodes } of groups) { nodes[0].parentNode?.insertBefore(orig, nodes[0]); nodes.forEach(n => n.parentNode?.removeChild(n)); }
      resolve();
    };
    requestAnimationFrame(frame);
  });
}

async function typeOut(el: HTMLElement, speed = 75) {
  const text = el.textContent ?? '';
  el.textContent = '';
  el.classList.add('cy-on');
  for (const ch of text) { await wait(speed); el.textContent += ch; }
}

if (document.documentElement.classList.contains('js')) {
  const cmd = document.querySelector<HTMLElement>('.hello .cmd');
  const name = document.querySelector('.intro-title h1');
  const sub = document.querySelector('.intro-title .sub');
  (async () => {
    await booted;
    await wait(250);
    if (cmd) await typeOut(cmd);
    await wait(120);
    name?.classList.add('cy-on');
    const n = name ? decode(name, 900) : Promise.resolve();
    await wait(350);
    sub?.classList.add('cy-on');
    if (sub) await decode(sub, 800);
    await n;
  })();


  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); decode(e.target, 750); }
  }), { threshold: 0 });
  document.querySelectorAll('.wrap h2, .sk-eyebrow, .pj-eyebrow').forEach(el => io.observe(el));
}

export {};
