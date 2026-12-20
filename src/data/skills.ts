import type { Localized } from '../i18n';
import type { IconName } from '../components/icons';

export interface Skill {
  icon: IconName;
  title: Localized;
  body: Localized; // may contain entities such as &amp;
  /** Reveal delay in ms (the cards come in as staggered rows). */
  delay?: number;
}

export const skills: Skill[] = [
  {
    icon: 'browser',
    title: { en: 'Web App Testing', pt: 'Teste de aplicações web', ru: 'Тестирование веб-приложений' },
    body: {
      en: 'Testing web apps against the OWASP Top 10 with Burp Suite, from SQL injection and XSS to broken access control.',
      pt: 'Testar aplicações web contra o OWASP Top 10 com o Burp Suite, de SQL injection e XSS a falhas de controle de acesso.',
      ru: 'Тестирование веб-приложений по OWASP Top 10 с Burp Suite, от SQL injection и XSS до нарушений контроля доступа.',
    },
  },
  {
    icon: 'target',
    delay: 90,
    title: { en: 'Adversary Emulation', pt: 'Emulação de adversário', ru: 'Эмуляция противника' },
    body: {
      en: 'Running MITRE ATT&amp;CK techniques in my Linux lab and checking the traces each one leaves in the logs.',
      pt: 'Executar técnicas do MITRE ATT&amp;CK no meu lab Linux e checar os rastros que cada uma deixa nos logs.',
      ru: 'Выполнение техник MITRE ATT&amp;CK в моей Linux-лаборатории и проверка следов, которые каждая оставляет в логах.',
    },
  },
  {
    icon: 'bell',
    title: { en: 'Alert Triage', pt: 'Alert triage', ru: 'Триаж алертов' },
    body: {
      en: "Looking at each alert, deciding whether it's a real threat or a false positive and knowing when to escalate it.",
      pt: 'Olhar cada alerta, decidir se é uma ameaça real ou um falso positivo e saber a hora de escalar.',
      ru: 'Смотреть на каждый алерт, решать, реальная ли это угроза или ложное срабатывание, и знать, когда его эскалировать.',
    },
  },
  {
    icon: 'shield',
    delay: 90,
    title: { en: 'Incident Response', pt: 'Resposta a incidentes', ru: 'Реагирование на инциденты' },
    body: {
      en: 'Following the incident lifecycle, from identifying and containing a threat to recovering and learning from it.',
      pt: 'Seguir o ciclo de um incidente, desde identificar e conter a ameaça até a recuperação e as lições aprendidas.',
      ru: 'Следовать жизненному циклу инцидента, от выявления и сдерживания угрозы до восстановления и извлечения уроков.',
    },
  },
  {
    icon: 'eye',
    delay: 180,
    title: { en: 'Threat Intelligence', pt: 'Inteligência de ameaças', ru: 'Разведка угроз' },
    body: {
      en: 'Mapping attacker behavior to MITRE ATT&amp;CK and the Cyber Kill Chain, and checking indicators against threat intel sources.',
      pt: 'Mapear o comportamento de atacantes no MITRE ATT&amp;CK e na Cyber Kill Chain e checar indicadores em fontes de threat intel.',
      ru: 'Сопоставлять поведение атакующих с MITRE ATT&amp;CK и Cyber Kill Chain и проверять индикаторы по источникам threat intelligence.',
    },
  },
  {
    icon: 'mail',
    title: { en: 'Phishing Analysis', pt: 'Análise de phishing', ru: 'Анализ фишинга' },
    body: {
      en: "Breaking down suspicious emails by their headers, links and attachments to tell if they're malicious.",
      pt: 'Destrinchar e-mails suspeitos pelos cabeçalhos, links e anexos para saber se são maliciosos.',
      ru: 'Разбирать подозрительные письма по заголовкам, ссылкам и вложениям, чтобы понять, вредоносные ли они.',
    },
  },
  {
    icon: 'bug',
    delay: 90,
    title: { en: 'Malware Analysis', pt: 'Análise de malware', ru: 'Анализ вредоносного ПО' },
    body: {
      en: 'Running basic static and dynamic analysis on samples in isolated environments like REMnux and FLARE-VM.',
      pt: 'Fazer análise estática e dinâmica básica de amostras em ambientes isolados como REMnux e FLARE-VM.',
      ru: 'Проводить базовый статический и динамический анализ образцов в изолированных средах, таких как REMnux и FLARE-VM.',
    },
  },
  {
    icon: 'report',
    delay: 180,
    title: { en: 'Report Writing', pt: 'Escrita de relatórios', ru: 'Написание отчётов' },
    body: {
      en: 'Turning an investigation into a clear report that both technical and non-technical people can follow.',
      pt: 'Transformar uma investigação em um relatório claro, que pessoas técnicas e não técnicas consigam acompanhar.',
      ru: 'Превращать расследование в понятный отчёт, который могут понять и технические, и нетехнические люди.',
    },
  },
];
