import type { Localized } from '../i18n';

/** One line of a terminal demo: a prompt line (`p`), a highlighted result (`ok`) or plain output. */
export type TermLine = string | { p: string } | { ok: string };

export type Thumb =
  | { kind: 'term'; lines: TermLine[] }
  | { kind: 'image'; src: string; width: number; height: number; alt: string }
  | { kind: 'modules'; items: string[] }
  | { kind: 'injection' }
  | { kind: 'rooms' };

export interface Project {
  title: string;
  repo: string;
  date: { iso: string; label: Localized };
  summary: Localized;
  problem: Localized;
  tech: string;
  thumb: Thumb;
  /** Animated demo replayed when the card reaches mid-screen or is hovered. */
  demo?: 'term' | 'inj';
}

const NOV_2026: Localized = { en: 'November 2026', pt: 'Novembro de 2026', ru: 'Ноябрь 2026' };
const OCT_2026: Localized = { en: 'October 2026', pt: 'Outubro de 2026', ru: 'Октябрь 2026' };
const SEP_2026: Localized = { en: 'September 2026', pt: 'Setembro de 2026', ru: 'Сентябрь 2026' };

export const featured = {
  title: 'Adversary Emulation Lab',
  repo: 'https://github.com/camilamorei/adversary-emulation-lab',
  eyebrow: 'Purple team',
  windowTitle: ['purple@lab · T1003.008', 'auditd'],
  terminal: [
    { p: '$ sudo cat /etc/shadow' },
    { p: '$ sudo ausearch -k shadow -i' },
    'type=SYSCALL comm=cat exe=/usr/bin/cat',
    'type=PATH name=/etc/shadow',
    { p: '$ sigma check shadow-file-read.yml' },
    { ok: '0 errors · level high' },
  ] satisfies TermLine[],
  problem: {
    en: 'Detection rules are often written without ever seeing the attack they are meant to catch.',
    pt: 'Regras de detecção muitas vezes são escritas sem nunca ver o ataque que deveriam pegar.',
    ru: 'Правила обнаружения часто пишут, ни разу не увидев атаку, которую они должны ловить.',
  } satisfies Localized,
  main: {
    en: 'Adversary emulation on Linux with auditd. For each MITRE ATT&amp;CK technique I run the attack, find its telemetry in the logs and write a Sigma rule, converted to Splunk.',
    pt: 'Emulação de adversário no Linux com auditd. Para cada técnica do MITRE ATT&amp;CK eu executo o ataque, encontro a telemetria nos logs e escrevo uma regra Sigma, convertida para o Splunk.',
    ru: 'Эмуляция противника в Linux с auditd. Для каждой техники MITRE ATT&amp;CK я выполняю атаку, нахожу телеметрию в логах и пишу правило Sigma, конвертированное в Splunk.',
  } satisfies Localized,
  result: {
    en: 'Four techniques so far, from account discovery and reverse shells to cron persistence and reading /etc/shadow, each one with a Sigma rule that passes sigma check.',
    pt: 'Quatro técnicas até agora, de descoberta de contas e reverse shells a persistência via cron e leitura do /etc/shadow, cada uma com uma regra Sigma que passa no sigma check.',
    ru: 'Пока четыре техники, от обнаружения учётных записей и reverse shell до закрепления через cron и чтения /etc/shadow, каждая с правилом Sigma, которое проходит sigma check.',
  } satisfies Localized,
  tech: 'MITRE ATT&CK · auditd · Sigma · sigma-cli · Splunk · Linux',
};

export const projects: Project[] = [
  {
    title: 'Detection as Code',
    repo: 'https://github.com/camilamorei/detection-as-code',
    date: { iso: '2026-11', label: NOV_2026 },
    summary: {
      en: 'Sigma rules for Windows, Active Directory and Linux, covering Kerberoasting, AS-REP Roasting, DCSync, PsExec, WMI and Pass-the-Hash.',
      pt: 'Regras Sigma para Windows, Active Directory e Linux, cobrindo Kerberoasting, AS-REP Roasting, DCSync, PsExec, WMI e Pass-the-Hash.',
      ru: 'Правила Sigma для Windows, Active Directory и Linux, охватывающие Kerberoasting, AS-REP Roasting, DCSync, PsExec, WMI и Pass-the-Hash.',
    },
    problem: {
      en: 'Active Directory attacks like Kerberoasting hide inside normal Windows authentication events.',
      pt: 'Ataques ao Active Directory como Kerberoasting se escondem dentro de eventos normais de autenticação do Windows.',
      ru: 'Атаки на Active Directory, такие как Kerberoasting, прячутся внутри обычных событий аутентификации Windows.',
    },
    tech: 'Sigma · Windows · Active Directory',
    thumb: {
      kind: 'term',
      lines: [
        { p: 'title: Kerberoasting via RC4' },
        'logsource:',
        '  product: windows',
        'detection:',
        '  selection:',
        '    EventID: 4769',
        "    TicketEncryptionType: '0x17'",
        { ok: 'condition: selection' },
      ],
    },
  },
  {
    title: 'Personal SIEM Lab',
    repo: 'https://github.com/camilamorei/personal-siem-lab',
    date: { iso: '2026-11', label: NOV_2026 },
    summary: {
      en: 'Flask login logs shipped to Splunk by the Universal Forwarder, with SPL detections for brute force and password spraying, a dashboard and scheduled alerts.',
      pt: 'Logs de login de uma aplicação Flask enviados ao Splunk pelo Universal Forwarder, com detecções em SPL para força bruta e password spraying, um dashboard e alertas agendados.',
      ru: 'Логи входа Flask, отправленные в Splunk через Universal Forwarder, с SPL-детекциями для brute force и password spraying, дашбордом и запланированными оповещениями.',
    },
    problem: {
      en: 'Brute force and password spraying look like ordinary failed logins until something correlates them.',
      pt: 'Força bruta e password spraying parecem logins falhos comuns até que algo os correlacione.',
      ru: 'Brute force и password spraying выглядят как обычные неудачные входы, пока что-то их не сопоставит.',
    },
    tech: 'Splunk · SPL · Universal Forwarder · Flask',
    thumb: { kind: 'image', src: 'img/siem-dashboard.webp', width: 1200, height: 582, alt: 'Splunk dashboard with failed and successful logins' },
  },
  {
    title: 'Junior Security Analyst',
    repo: 'https://github.com/camilamorei/junior-security-analyst',
    date: { iso: '2026-10', label: OCT_2026 },
    summary: {
      en: 'Notes from every module of the junior security analyst path: how a SOC works, L1 alert triage and reporting, Splunk, Elastic and EDR.',
      pt: 'Anotações de todos os módulos da trilha de analista de segurança júnior: como funciona um SOC, triagem e relatório de alertas N1, Splunk, Elastic e EDR.',
      ru: 'Заметки по каждому модулю пути junior security analyst: как работает SOC, триаж и отчёты по алертам L1, Splunk, Elastic и EDR.',
    },
    problem: {
      en: 'Learning how a real SOC works before sitting in one.',
      pt: 'Aprender como um SOC de verdade funciona antes de trabalhar em um.',
      ru: 'Понять, как работает настоящий SOC, прежде чем работать в нём.',
    },
    tech: 'SOC · SIEM · Splunk · Elastic · EDR',
    thumb: {
      kind: 'modules',
      items: [
        'SOC Role in Blue Team',
        'SOC L1 Alert Reporting',
        'Introduction to SIEM',
        'Splunk: The Basics',
        'Elastic Stack: The Basics',
        'Introduction to EDR',
        'SOC Metrics and Objectives',
      ],
    },
  },
  {
    title: 'Network Traffic Analysis',
    repo: 'https://github.com/camilamorei/network-traffic-analysis',
    date: { iso: '2026-09', label: SEP_2026 },
    summary: {
      en: 'Investigation of teardrop.cap with TShark: IPv4 fragmentation, inconsistent UDP lengths, DNS activity and packet reassembly, with every output kept as evidence.',
      pt: 'Investigação do teardrop.cap com TShark: fragmentação IPv4, tamanhos UDP inconsistentes, atividade DNS e remontagem de pacotes, com cada saída guardada como evidência.',
      ru: 'Расследование teardrop.cap с TShark: фрагментация IPv4, несогласованные длины UDP, активность DNS и сборка пакетов, каждый вывод сохранён как доказательство.',
    },
    problem: {
      en: 'A capture full of malformed fragments, and no idea yet which packets matter.',
      pt: 'Uma captura cheia de fragmentos malformados, sem saber ainda quais pacotes importam.',
      ru: 'Захват, полный искажённых фрагментов, и пока неясно, какие пакеты важны.',
    },
    tech: 'TShark · Wireshark · tcpdump · PCAP',
    thumb: { kind: 'image', src: 'img/wireshark-teardrop.webp', width: 1200, height: 362, alt: 'teardrop.cap packet list in Wireshark' },
  },
  {
    title: 'Juice Shop Audit',
    repo: 'https://github.com/camilamorei/juice-shop-security-audit',
    date: { iso: '2026-09', label: SEP_2026 },
    summary: {
      en: 'Audit of OWASP Juice Shop with reconnaissance, exploitation, impact, OWASP Top 10 category and remediation for each finding.',
      pt: 'Auditoria do OWASP Juice Shop com reconhecimento, exploração, impacto, categoria do OWASP Top 10 e correção para cada falha.',
      ru: 'Аудит OWASP Juice Shop с разведкой, эксплуатацией, влиянием, категорией OWASP Top 10 и исправлением для каждой находки.',
    },
    problem: {
      en: 'An intentionally vulnerable shop where every input field is a possible way in.',
      pt: 'Uma loja vulnerável de propósito, onde cada campo de entrada é uma possível porta de entrada.',
      ru: 'Намеренно уязвимый магазин, где каждое поле ввода может быть входом.',
    },
    tech: 'Burp Suite · OWASP Top 10 · SQLi · XSS',
    thumb: { kind: 'injection' },
    demo: 'inj',
  },
  {
    title: 'TryHackMe Write-ups',
    repo: 'https://github.com/camilamorei/tryhackme-writeups',
    date: { iso: '2026-09', label: SEP_2026 },
    summary: {
      en: "Commented solutions for every room I've completed, from networking basics to threat detection on Windows, Linux and Active Directory, phishing and malware analysis.",
      pt: 'Soluções comentadas de todas as salas que concluí, de fundamentos de redes a detecção de ameaças em Windows, Linux e Active Directory, phishing e análise de malware.',
      ru: 'Решения с комментариями для каждой пройденной комнаты, от основ сетей до обнаружения угроз в Windows, Linux и Active Directory, анализа фишинга и вредоносного ПО.',
    },
    problem: {
      en: 'Over a hundred rooms solved, and notes that were scattered and easy to forget.',
      pt: 'Mais de cem salas resolvidas, e anotações espalhadas e fáceis de esquecer.',
      ru: 'Больше ста решённых комнат и заметки, которые были разбросаны и легко забывались.',
    },
    tech: 'Active Directory · Malware · Phishing',
    thumb: { kind: 'rooms' },
  },
  {
    title: 'HTB Write-ups',
    repo: 'https://github.com/camilamorei/htb-writeups',
    date: { iso: '2026-09', label: SEP_2026 },
    summary: {
      en: 'Hack The Box Starting Point labs, step by step: Nmap enumeration, an exposed Telnet service with a blank root password, and an FTP lab.',
      pt: 'Labs do Starting Point do Hack The Box, passo a passo: enumeração com Nmap, um serviço Telnet exposto com senha de root em branco e um lab de FTP.',
      ru: 'Лаборатории Hack The Box Starting Point, шаг за шагом: сканирование с Nmap, открытый сервис Telnet с пустым паролем root и лаборатория FTP.',
    },
    problem: {
      en: 'A target machine with nothing but an IP address to start from.',
      pt: 'Uma máquina alvo sem nada além de um endereço IP para começar.',
      ru: 'Целевая машина, у которой для начала есть только IP-адрес.',
    },
    tech: 'Nmap · Telnet · FTP',
    thumb: {
      kind: 'term',
      lines: [
        { p: '$ nmap <TARGET_IP>' },
        'PORT    STATE  SERVICE',
        '23/tcp  open   telnet',
        { p: '$ telnet <TARGET_IP> 23' },
        'login: ******  password: (blank)',
        { p: '# whoami' },
        { ok: 'root' },
      ],
    },
    demo: 'term',
  },
];
