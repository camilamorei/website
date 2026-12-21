// sitemap.xml: one entry per language page, each listing its translations (and the
// x-default), matching the hreflang links in each page's <head>.
import type { APIRoute } from 'astro';
import { HTML_LANG, LANGS, absolute, langPath } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const url = (l: (typeof LANGS)[number]) => absolute(langPath(l), site);
  const alternates = [
    ...LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en')}"/>`,
  ].join('\n');
  const entries = LANGS.map(l => `  <url>\n    <loc>${url(l)}</loc>\n${alternates}\n  </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
