// Back-to-top button: shows once the hero is scrolled past. The same moment sets `past-hero` on
// <html>, which phones use to hold back the floating >_ button until the hero buttons are gone.
const btn = document.getElementById('toTop');
const update = () => {
  const past = scrollY > innerHeight * 0.9;
  btn?.classList.toggle('show', past);
  document.documentElement.classList.toggle('past-hero', past);
};
addEventListener('scroll', update, { passive: true });
update();

export {};
