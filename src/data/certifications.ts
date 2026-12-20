import type { Text, Localized } from '../i18n';
export type BrandLogoName = 'google' | 'aws' | 'tryhackme';

export interface Certification {
  logo: BrandLogoName;
  /** ISO date for <time datetime>, plus the visible label. */
  date: { iso: string; label: Text };
  title: string;
  org: Text;
  body: Localized;
  chips: string[];
  meta: string;
  /** Link to the issuer's verification page; certifications without one show "✓ completed". */
  verifyUrl?: string;
}

const OCT_2026: Localized = { en: 'Oct 2026', pt: 'out. 2026', ru: 'окт 2026' };

export const certifications: Certification[] = [
  {
    logo: 'google',
    date: { iso: '2026-10-28', label: OCT_2026 },
    title: 'Google Cybersecurity Professional Certificate',
    org: { en: 'Google · Coursera · 9 courses', pt: 'Google · Coursera · 9 cursos', ru: 'Google · Coursera · 9 курсов' },
    body: {
      en: 'Security risk management, networks and network security, Linux and SQL, threats and vulnerabilities, detection and response with SIEM and IDS tools, and automation with Python.',
      pt: 'Gestão de riscos de segurança, redes e segurança de redes, Linux e SQL, ameaças e vulnerabilidades, detecção e resposta com ferramentas de SIEM e IDS, e automação com Python.',
      ru: 'Управление рисками безопасности, сети и сетевая безопасность, Linux и SQL, угрозы и уязвимости, обнаружение и реагирование с инструментами SIEM и IDS и автоматизация с Python.',
    },
    chips: ['SIEM', 'IDS', 'Linux', 'SQL', 'Python'],
    meta: '9 courses',
    verifyUrl: 'https://coursera.org/verify/professional-cert/UOMNU02RSXP6',
  },
  {
    logo: 'aws',
    date: { iso: '2026-11', label: { en: 'Nov 2026', pt: 'nov. 2026', ru: 'ноя 2026' } },
    title: 'AWS Security Engineering',
    org: 'Amazon Web Services · Coursera',
    body: {
      en: 'Cloud security on AWS: security fundamentals and role workflow, governance and compliance, IAM, and centralized account management.',
      pt: 'Segurança em nuvem na AWS: fundamentos de segurança e rotina da função, governança e conformidade, IAM e gerenciamento centralizado de contas.',
      ru: 'Безопасность в облаке AWS: основы безопасности и рабочий процесс роли, управление и соответствие требованиям, IAM и централизованное управление аккаунтами.',
    },
    chips: ['AWS', 'IAM', 'Governance', 'Compliance'],
    meta: '4 courses',
  },
  {
    logo: 'tryhackme',
    date: { iso: '2026-10-27', label: OCT_2026 },
    title: 'Cyber Security 101',
    org: 'TryHackMe · 45 h',
    body: {
      en: 'Learning path covering the fundamentals of offensive and defensive security.',
      pt: 'Trilha que cobre os fundamentos de segurança ofensiva e defensiva.',
      ru: 'Учебный путь, охватывающий основы наступательной и оборонительной безопасности.',
    },
    chips: ['Offensive', 'Defensive', 'Networking', 'Web'],
    meta: '45 h',
  },
  {
    logo: 'tryhackme',
    date: { iso: '2026-10-06', label: OCT_2026 },
    title: 'Pre Security',
    org: 'TryHackMe · 19 h',
    body: {
      en: 'Introductory path on networking, the web, Linux and Windows.',
      pt: 'Trilha introdutória sobre redes, web, Linux e Windows.',
      ru: 'Вводный путь по сетям, вебу, Linux и Windows.',
    },
    chips: ['Networking', 'Web', 'Linux', 'Windows'],
    meta: '19 h',
  },
];
