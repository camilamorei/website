// Back-to-top button: shows once the hero is scrolled past.
const btn = document.getElementById('toTop');
if (btn) {
  const update = () => btn.classList.toggle('show', scrollY > innerHeight * 0.9);
  addEventListener('scroll', update, { passive: true });
  update();
}

export {};
