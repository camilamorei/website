// PT / EN / RU switch. Each language is a separate page: clicking a code opens it, clicking
// elsewhere on the switch cycles EN → PT → RU. The choice is remembered (the English page
// redirects to it, see Base.astro) and the reader keeps their place on the page.
const ORDER = ['en', 'pt', 'ru'] as const;
type Lang = (typeof ORDER)[number];
const SCROLL_KEY = 'lang-switch-scroll';

const store = (storage: () => Storage, key: string, value?: string) => {
  try {
    if (value === undefined) { const v = storage().getItem(key); storage().removeItem(key); return v; }
    storage().setItem(key, value);
  } catch { /* storage unavailable (private mode, blocked cookies) */ }
  return null;
};

const btn = document.getElementById('lang') as HTMLButtonElement | null;
if (btn) {
  const current = btn.dataset.current as Lang;
  store(() => localStorage, 'lang', current);

  const saved = store(() => sessionStorage, SCROLL_KEY);
  if (saved !== null) scrollTo(0, Number(saved));

  btn.addEventListener('click', e => {
    const picked = (e.target as Element).closest<HTMLElement>('[data-l]');
    const next = (picked?.dataset.l as Lang | undefined) ?? ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
    if (next === current) return;
    store(() => localStorage, 'lang', next);
    store(() => sessionStorage, SCROLL_KEY, String(Math.round(scrollY)));
    location.href = btn.dataset[`href${next[0].toUpperCase()}${next.slice(1)}`]!;
  });
}

export {};
