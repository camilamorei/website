// Motion extras, all behind the `js` class (motion allowed):
// hero parallax (pointer + scroll), stardust bursts when you click the hero, magnetic
// buttons, staggered chips, counting stats and a reading-progress line at the top.
const root = document.documentElement;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

if (root.classList.contains('js')) {
  // --- hero parallax: --px/--py follow the pointer (-1..1), --sy follows the scroll (0..1)
  const pin = document.querySelector<HTMLElement>('.intro-pin');
  if (pin) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const step = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      pin.style.setProperty('--px', x.toFixed(3));
      pin.style.setProperty('--py', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    if (fine) {
      pin.addEventListener('pointermove', e => {
        tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1;
        if (!raf) raf = requestAnimationFrame(step);
      });
      pin.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(step); });
    }
    const onScroll = () => pin.style.setProperty('--sy', Math.min(scrollY / pin.offsetHeight, 1).toFixed(3));
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- stardust: clicking the sky (not a link or button) throws pixels out of the pointer
    const COLORS = ['#C3A1E8', '#F5D5E0', '#FFFFFF', '#9B6BD3'];
    pin.addEventListener('click', e => {
      if ((e.target as Element).closest('a,button')) return;
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('i');
        s.className = 'dust';
        const size = Math.random() < 0.4 ? 6 : 3;
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;background:${COLORS[i % COLORS.length]}`;
        document.body.append(s);
        const a = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
        const d = 40 + Math.random() * 70;
        s.animate([
          { transform: 'translate(-50%,-50%)', opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 30}px))`, opacity: 0 },
        ], { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
      }
    });
  }

  // --- magnetic buttons: pulled a few pixels toward the pointer while it is over them
  if (fine) {
    document.querySelectorAll<HTMLElement>('.cta .btn, .hero-soc a, .contact-card .skill-ico').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; });
    });
  }

  // --- chips pop in one after another when their list scrolls in
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('pop');
  }), { threshold: 0.3 });
  document.querySelectorAll('.ab-chips, .cg-chips').forEach(list => {
    [...list.children].forEach((li, i) => (li as HTMLElement).style.setProperty('--i', String(i)));
    list.classList.add('chips-wait');
    io.observe(list);
  });

  // --- stat numbers count up from zero when they scroll in
  const counters = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    counters.unobserve(e.target);
    const el = e.target as HTMLElement, target = Number(el.dataset.count), start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      el.textContent = String(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => counters.observe(el));

  // --- reading progress along the top edge
  const bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  };
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();
}

export {};
