import en from './en';
import pt from './pt';
import ru from './ru';

export const LANGS = ['en', 'pt', 'ru'] as const;
export type Lang = (typeof LANGS)[number];

/** Value of <html lang> for each page. */
export const HTML_LANG: Record<Lang, string> = { en: 'en', pt: 'pt-BR', ru: 'ru' };

/** Text that differs per language. Every language is required. */
export type Localized = Record<Lang, string>;
/** A plain string is shown as-is in every language. */
export type Text = string | Localized;

export type UIKey = keyof typeof en;
const UI: Record<Lang, Record<UIKey, string>> = { en, pt, ru };

/**
 * Returns a lookup for the page's UI strings. Values may contain trusted inline HTML.
 * `{name}` placeholders are filled from `vars`, e.g. t('projects.roomsCount', { n: 136 }).
 */
export function useTranslations(lang: Lang) {
  return (key: UIKey, vars: Record<string, string | number> = {}) =>
    UI[lang][key].replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m));
}

/** Picks the right language from a Text value. */
export function tx(text: Text, lang: Lang): string {
  return typeof text === 'string' ? text : text[lang];
}

/** Site base path, always ending in a slash ("/" or "/website/"). */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** URL of a language's page. */
export function langPath(lang: Lang): string {
  return lang === 'en' ? BASE : `${BASE}${lang}/`;
}

/** Absolute URL of a site path (from langPath or asset), using the configured site. */
export function absolute(path: string, site: URL | undefined): string {
  if (!site) throw new Error('`site` is not set in astro.config.mjs');
  return new URL(path, site).href;
}

/** URL of a file in public/. */
export function asset(path: string): string {
  return BASE + path.replace(/^\//, '');
}
