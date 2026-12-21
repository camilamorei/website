// Pause the night-sky animations while a sky is off screen, so they cost nothing there.
const io = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('sky-paused', !e.isIntersecting)));
document.querySelectorAll('[data-sky]').forEach(el => io.observe(el));

export {};
