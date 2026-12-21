// Corner terminal: ` (backtick) or the >_ button opens it. The commands read the page
// itself, so whatever language the page is in is what `cat about` prints.
import { lenis } from './smooth-scroll';

const btn = document.getElementById('shellBtn') as HTMLButtonElement | null;
const term = document.getElementById('shell');
const out = document.getElementById('shellOut');
const form = document.getElementById('shellForm') as HTMLFormElement | null;
const input = document.getElementById('shellInput') as HTMLInputElement | null;
const closeBtn = document.getElementById('shellClose');

const SECTIONS: Record<string, string> = {
  '~': 'intro', home: 'intro', about: 'about', practice: 'skills', skills: 'skills',
  certifications: 'certifications', certs: 'certifications', projects: 'projects', contact: 'contact',
};
const COMMANDS = ['help', 'whoami', 'ls', 'cd', 'cat', 'projects', 'certs', 'skills', 'contact', 'lang', 'nmap', 'hack', 'sudo', 'rm', 'date', 'echo', 'history', 'clear', 'exit'];

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const text = (sel: string) => [...document.querySelectorAll(sel)].map(el => el.textContent?.trim() ?? '').filter(Boolean);

export function glitch() {
  const root = document.documentElement;
  if (!root.classList.contains('js')) return;
  root.classList.remove('glitching');
  void root.offsetWidth;
  root.classList.add('glitching');
  setTimeout(() => root.classList.remove('glitching'), 720);
}

if (btn && term && out && form && input && closeBtn) {
  btn.hidden = false;
  const history: string[] = [];
  let hIndex = 0;
  let greeted = false;
  let busy = false;

  const print = (content: string, cls?: string, html = false) => {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    if (html) p.innerHTML = content; else p.textContent = content;
    out.append(p);
    out.scrollTop = out.scrollHeight;
    return p;
  };
  const link = (href: string, label: string) => {
    const a = document.createElement('a');
    a.href = href; a.textContent = label;
    if (!href.startsWith('#') && !href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
    print('').append(a);
    out.scrollTop = out.scrollHeight;
  };

  const open = () => {
    term.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    if (!greeted) {
      greeted = true;
      print(' ██████╗ █████╗ ███╗   ███╗██╗██╗      █████╗\n██╔════╝██╔══██╗████╗ ████║██║██║     ██╔══██╗\n██║     ███████║██╔████╔██║██║██║     ███████║\n╚██████╗██║  ██║██║ ╚═╝ ██║██║███████╗██║  ██║\n ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚══════╝╚═╝  ╚═╝', 'vi');
      print("welcome. type 'help' to see what you can do.", 'dim');
    }
    input.focus();
  };
  const close = () => {
    term.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  };
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el); else el.scrollIntoView({ behavior: 'smooth' });
  };
  const shake = () => { term.classList.remove('shake'); void term.offsetWidth; term.classList.add('shake'); };

  const run = async (raw: string) => {
    const [cmd = '', ...args] = raw.trim().split(/\s+/);
    const arg = args.join(' ');
    switch (cmd.toLowerCase()) {
      case '': return;
      case 'help':
        print([
          'whoami            who runs this box',
          'ls                list sections',
          'cd <section>      jump to a section',
          'cat about         read the about me',
          'projects          list projects',
          'certs             list certifications',
          'skills            what I practice',
          'contact           ways to reach me',
          'lang <en|pt|ru>   switch language',
          'nmap              scan this site',
          'hack              ...',
          'clear / exit',
        ].join('\n'));
        return;
      case 'whoami': {
        const name = text('.intro-title h1')[0] ?? 'camila';
        const sub = text('.intro-title .sub')[0] ?? '';
        print(`${name}\n${sub}`, 'vi');
        return;
      }
      case 'ls':
        print('about/  practice/  certifications/  projects/  contact/', 'vi');
        return;
      case 'cd': {
        const id = SECTIONS[(args[0] ?? '~').replace(/\/$/, '').toLowerCase()];
        if (!id) { print(`cd: no such directory: ${arg}`, 'err'); return; }
        go(id);
        return;
      }
      case 'cat':
        if (/^about/i.test(arg)) { text('.ab-p').forEach(t => print(t)); return; }
        print(arg ? `cat: ${arg}: permission denied` : 'cat: what should I read? try: cat about', 'err');
        return;
      case 'projects':
        document.querySelectorAll<HTMLAnchorElement>('.pf-body h3 a, .pcard h3 a').forEach(a => link(a.href, `▸ ${a.textContent?.trim()}`));
        return;
      case 'certs':
        text('.cg-grid h4').forEach(t => print(`✓ ${t}`, 'vi'));
        return;
      case 'skills':
        print(text('.skill h3').map(t => `◆ ${t}`).join('\n'), 'vi');
        return;
      case 'contact':
        document.querySelectorAll<HTMLAnchorElement>('.contact-card').forEach(a => link(a.href, `${a.querySelector('.contact-label')?.textContent} → ${a.querySelector('.contact-handle')?.textContent?.replace('↗', '').trim()}`));
        return;
      case 'lang': {
        const l = args[0]?.toLowerCase();
        const target = l && document.querySelector<HTMLElement>(`#lang [data-l="${l}"]`);
        if (!target) { print('usage: lang <en|pt|ru>', 'err'); return; }
        target.click();
        return;
      }
      case 'nmap':
        busy = true;
        print(`Starting Nmap 7.95 against ${location.hostname} ...`, 'dim');
        for (const l of ['PORT     STATE  SERVICE', '22/tcp   open   ssh', '80/tcp   open   http  → 301 https', '443/tcp  open   https  portfolio/2026', '1337/tcp open   elite  ¯\\_(ツ)_/¯']) { await wait(180); print(l); }
        print('Nmap done: 1 IP address (1 host up)', 'dim');
        busy = false;
        return;
      case 'hack': {
        busy = true;
        const hex = () => Array.from({ length: 8 }, () => Math.floor(Math.random() * 0xffff).toString(16).padStart(4, '0')).join(' ');
        for (let i = 0; i < 14; i++) { print(`0x${(0x7f00 + i * 16).toString(16)}  ${hex()}`, 'dim'); await wait(45); }
        print('[*] bypassing firewall ...'); await wait(300);
        print('[*] injecting payload ...'); await wait(300);
        glitch();
        print('ACCESS GRANTED', 'vi'); await wait(400);
        print("jk. the only thing hacked here is your curiosity ;)", 'dim');
        busy = false;
        return;
      }
      case 'sudo':
        shake();
        print('camila is not in the sudoers file. This incident will be reported.', 'err');
        return;
      case 'rm':
        if (/-\w*r\w*f|-\w*f\w*r/.test(arg)) {
          busy = true;
          print('removing /home/camila/portfolio ...', 'err');
          for (const f of ['about/', 'projects/', 'certifications/', 'contact/']) { await wait(220); print(`rm: deleted ${f}`, 'err'); glitch(); }
          await wait(700);
          print('...just kidding. it is all still here.', 'vi');
          busy = false;
          return;
        }
        print('rm: permission denied', 'err');
        return;
      case 'date':
        print(new Date().toString());
        return;
      case 'echo':
        print(arg);
        return;
      case 'history':
        print(history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join('\n'));
        return;
      case 'clear':
        out.replaceChildren();
        return;
      case 'exit':
        close();
        return;
      default:
        print(`command not found: ${cmd}. try 'help'`, 'err');
    }
  };

  btn.addEventListener('click', () => (term.hidden ? open() : close()));
  closeBtn.addEventListener('click', close);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    const raw = input.value;
    input.value = '';
    const p = print('', 'in');
    p.innerHTML = '<b>camila@sec:~$</b> ';
    p.append(raw);
    if (raw.trim()) { history.push(raw.trim()); }
    hIndex = history.length;
    await run(raw);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && hIndex > 0) { e.preventDefault(); input.value = history[--hIndex]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hIndex = Math.min(hIndex + 1, history.length); input.value = history[hIndex] ?? ''; }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const [word, ...rest] = input.value.split(' ');
      if (rest.length === 0) { const m = COMMANDS.filter(c => c.startsWith(word)); if (m.length === 1) input.value = `${m[0]} `; else if (m.length) print(m.join('  '), 'dim'); }
      else if (word === 'cd') { const m = Object.keys(SECTIONS).filter(s => s.startsWith(rest.join(' '))); if (m.length === 1) input.value = `cd ${m[0]}`; }
    }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !term.hidden) { close(); return; }
    const t = e.target as HTMLElement;
    if ((e.key === '`' || e.key === '~') && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test(t.tagName) && !t.isContentEditable) {
      e.preventDefault();
      if (term.hidden) open(); else close();
    }
  });
}
