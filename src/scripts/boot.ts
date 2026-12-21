// Boot screen on the first visit of a session: kernel log, a scan, a decrypt bar and
// ACCESS GRANTED, then it tears away. Base.astro adds .boot to <html> when it should run;
// any key, click or tap skips it. `booted` resolves once the page is showing.
const root = document.documentElement;

type Line = [text: string, cls?: string, pause?: number];
const LINES: Line[] = [
  ['[    0.000000] camilasec kernel 6.6.6-purple #1 SMP PREEMPT', 'dim'],
  ['[    0.004211] mounting /dev/lab on /home/camila ...', 'dim'],
  ['[  OK  ] Started auditd.service', 'ok'],
  ['[  OK  ] Loaded 42 sigma rules into /etc/detections', 'ok'],
  ['[  OK  ] Reached target offensive.target', 'ok', 160],
  ['$ nmap -sV --top-ports 3 camilasec.dev', 'cmd', 220],
  ['PORT     STATE  SERVICE  VERSION', 'dim'],
  ['22/tcp   open   ssh      OpenSSH 9.9'],
  ['443/tcp  open   https    portfolio/2026', 'vi', 160],
  ['$ ./decrypt --profile camila', 'cmd', 120],
];

function run(): Promise<void> {
  const scr = document.createElement('div');
  scr.className = 'bootscr';
  scr.setAttribute('aria-hidden', 'true');
  scr.innerHTML = '<span class="skip">press any key to skip</span>';
  document.body.append(scr);
  root.classList.remove('boot');

  let skipped = false;
  const timers: number[] = [];
  const after = (ms: number) => new Promise<void>(r => timers.push(window.setTimeout(r, ms)));
  const line = (text: string, cls?: string) => {
    const p = document.createElement('p');
    p.textContent = text;
    if (cls) p.className = cls;
    scr.insertBefore(p, scr.lastChild);
    return p;
  };

  return new Promise(resolve => {
    const finish = () => {
      if (skipped) return;
      skipped = true;
      timers.forEach(clearTimeout);
      removeEventListener('keydown', finish);
      removeEventListener('pointerdown', finish);
      try { sessionStorage.setItem('booted', '1'); } catch { /* storage unavailable */ }
      scr.classList.add('out');
      setTimeout(() => { scr.remove(); resolve(); }, 560);
    };
    addEventListener('keydown', finish);
    addEventListener('pointerdown', finish);

    (async () => {
      for (const [text, cls, pause = 0] of LINES) {
        if (skipped) return;
        line(text, cls);
        await after(55 + pause);
      }
      const bar = line('', 'vi');
      for (let i = 0; i <= 24 && !skipped; i++) {
        bar.textContent = `[${'█'.repeat(i)}${'░'.repeat(24 - i)}] ${Math.round((i / 24) * 100)}%`;
        await after(28);
      }
      if (skipped) return;
      line('ACCESS GRANTED', 'granted');
      await after(800);
      finish();
    })();
  });
}

export const booted: Promise<void> = root.classList.contains('boot') ? run() : Promise.resolve();
