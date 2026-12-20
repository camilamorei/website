// Projects slider: 3 cards per view (2 on tablets, 1 on phones, set by --per in CSS),
// with arrows, dots and a counter.
const track = document.getElementById('pjTrack');
const prev = document.querySelector<HTMLButtonElement>('.pj-arrow.prev');
const next = document.querySelector<HTMLButtonElement>('.pj-arrow.next');
const dots = document.getElementById('pjDots');
const count = document.getElementById('pjCount');

if (track && prev && next && dots && count) {
  const cards = [...track.children] as HTMLElement[];
  let i = 0;
  const perView = () => parseInt(getComputedStyle(track).getPropertyValue('--per')) || 4;
  const pages = () => Math.max(1, cards.length - perView() + 1);

  function render() {
    const n = pages();
    i = Math.min(i, n - 1);
    const gap = parseFloat(getComputedStyle(track!).columnGap) || 0;
    track!.style.transform = `translateX(${-(i * (cards[0].offsetWidth + gap))}px)`;
    if (dots!.children.length !== n) {
      dots!.innerHTML = '';
      for (let k = 0; k < n; k++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', dots!.dataset.label!.replace('{n}', String(k + 1)));
        b.addEventListener('click', () => { i = k; render(); });
        dots!.appendChild(b);
      }
    }
    [...dots!.children].forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    count!.textContent = `${i + 1} / ${n}`;
    prev!.disabled = i === 0;
    next!.disabled = i >= n - 1;
  }

  prev.addEventListener('click', () => { i = Math.max(0, i - 1); render(); });
  next.addEventListener('click', () => { i = Math.min(pages() - 1, i + 1); render(); });
  addEventListener('resize', render);
  render();
}

export {};
