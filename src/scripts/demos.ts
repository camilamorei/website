// Project demos (terminal typing, SQL injection login): they replay when the card reaches
// the middle of the screen and again on hover.
import { reduceMotion } from './env';

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

const term = document.getElementById('term');
const termHTML = term?.innerHTML ?? '';
let termBusy = false;
async function playTerm() {
  if (!term || termBusy || reduceMotion) return;
  termBusy = true;
  term.innerHTML = '';
  for (const line of termHTML.split('\n')) {
    if (line.startsWith('<span class="p">')) {
      const raw = new DOMParser().parseFromString(line, 'text/html').body.textContent ?? '';
      const span = document.createElement('span');
      span.className = 'p';
      term.appendChild(span);
      for (let i = 1; i <= raw.length; i++) { span.textContent = raw.slice(0, i); await sleep(26); }
      term.insertAdjacentText('beforeend', '\n');
      await sleep(200);
    } else {
      term.insertAdjacentHTML('beforeend', line + '\n');
      await sleep(150);
    }
  }
  term.innerHTML = termHTML;
  termBusy = false;
}

const email = document.getElementById('injEmail');
const step1 = document.getElementById('injS1');
const step2 = document.getElementById('injS2');
let injBusy = false;
async function typeInto(el: HTMLElement, text: string) {
  el.textContent = '';
  for (let i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await sleep(45); }
}
async function playInj() {
  if (!email || !step1 || !step2 || injBusy || reduceMotion) return;
  injBusy = true;
  step1.style.opacity = '0'; step2.style.opacity = '0';
  await typeInto(email, 'example@example.com'); await sleep(250);
  step1.style.opacity = '1'; await sleep(800);
  await typeInto(email, "' OR 1=1--"); await sleep(250);
  step2.style.opacity = '1';
  injBusy = false;
}

const plays: Record<string, () => void> = { term: playTerm, inj: playInj };
const cards = document.querySelectorAll<HTMLElement>('[data-demo]');
cards.forEach(c => c.addEventListener('mouseenter', () => plays[c.dataset.demo!]?.()));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) plays[(e.target as HTMLElement).dataset.demo!]?.();
  }), { rootMargin: '-38% 0px -38% 0px' });
  cards.forEach(c => io.observe(c));
}
