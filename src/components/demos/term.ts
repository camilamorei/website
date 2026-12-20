import type { TermLine } from '../../data/projects';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Renders terminal lines as the HTML that goes inside <pre class="term">. */
export function termHTML(lines: TermLine[]): string {
  return lines
    .map(l => (typeof l === 'string' ? escape(l) : 'p' in l ? `<span class="p">${escape(l.p)}</span>` : `<span class="ok">${escape(l.ok)}</span>`))
    .join('\n');
}
