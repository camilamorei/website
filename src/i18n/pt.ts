import type en from './en';

export default {
  'nav.home': 'Início',
  'nav.about': 'Sobre',
  'nav.practice': 'Prática',
  'nav.certifications': 'Certificações',
  'nav.projects': 'Projetos',
  'nav.contact': 'Contato',

  'hero.hello': 'Olá, meu nome é...',
  'hero.sub': 'Segurança Ofensiva · Purple Team',
  'hero.getStarted': 'Meus projetos',
  'hero.learnMore': 'Sobre mim',

  'about.eyebrow': 'Sobre mim',
  'about.p1': 'Sou estudante de cibersegurança no Brasil, com foco em segurança ofensiva e uma abordagem de purple team. Quando estudo um ataque, também quero entendê-lo pelo lado de quem defende, que telemetria ele gera e como pode ser detectado.',
  'about.p2': 'A maior parte da minha prática acontece nos meus próprios labs. No meu <a href="https://github.com/camilamorei/adversary-emulation-lab" target="_blank" rel="noopener">lab de emulação de adversário</a> reproduzo técnicas do MITRE ATT&amp;CK no Linux, como acesso a credenciais pelo /etc/shadow, reverse shells via /dev/tcp e persistência via cron, capturo a atividade com o auditd e transformo em regras Sigma convertidas para o Splunk. No lado web, pratico no <a href="https://github.com/camilamorei/juice-shop-security-audit" target="_blank" rel="noopener">OWASP Juice Shop</a> e nos <a href="https://github.com/camilamorei/portswigger-web-security-academy" target="_blank" rel="noopener">labs da PortSwigger</a> com o Burp Suite, principalmente controle de acesso, IDOR e SQL injection, e documento <a href="https://github.com/camilamorei/htb-writeups" target="_blank" rel="noopener">máquinas do Hack The Box</a> passo a passo.',
  'about.p3': 'Para Active Directory, escrevi <a href="https://github.com/camilamorei/detection-as-code" target="_blank" rel="noopener">regras Sigma</a> para Kerberoasting, AS-REP Roasting, DCSync e Pass-the-Hash com base em eventos de segurança do Windows. Também montei um <a href="https://github.com/camilamorei/personal-siem-lab" target="_blank" rel="noopener">SIEM no Splunk</a> com buscas de correlação em SPL para força bruta e password spraying, e analisei <a href="https://github.com/camilamorei/network-traffic-analysis" target="_blank" rel="noopener">capturas de pacotes</a> com o TShark para investigar fragmentação IPv4 e tráfego malformado.',
  'about.techHeading': 'Tecnologias e Linguagens',

  'skills.eyebrow': 'Habilidades',
  'skills.heading': 'O que eu <em>pratico</em>',
  'skills.intro': 'O que eu pratico em labs e cursos, tanto no lado do ataque quanto no da defesa.',

  'certs.eyebrow': 'Credenciais',
  'certs.heading': 'Minhas <em>certificações</em>',
  'certs.intro': 'Cursos e trilhas que concluí, de segurança em nuvem aos fundamentos de ataque e defesa.',
  'certs.verify': 'verificar certificado ↗',

  'projects.eyebrow': 'Trabalhos selecionados',
  'projects.heading': 'Meus <em>projetos</em>',
  'projects.intro': 'Labs, auditorias e write-ups onde eu ataco algo e depois aprendo a detectar.',
  'projects.source': 'Código',
  'projects.roomsCount': '<b>{n}</b> salas',
  'projects.roomsDocumented': 'documentadas',

  'contact.heading': 'Contato',
  'contact.intro': 'Quer conversar sobre segurança, um projeto ou uma oportunidade? Me chama por aqui.',

  'footer.tag': 'Eu quebro coisas no meu próprio lab e escrevo as detecções que as pegam.',
  'footer.status': 'Sempre topo um bom lab',
  'footer.small': 'CTFs, labs e projetos de segurança. Vamos conversar.',
  'footer.cta': 'Fale comigo',
  'footer.github': 'Ver meu GitHub',
  'footer.sayHi': 'Diga oi',
  'footer.copy': '© 2026 Camila Moreira Maciel · feito do zero no Brasil',

  'meta.title': 'Camila Moreira Maciel · Segurança Ofensiva e Purple Team',
  'meta.description': 'Camila Moreira Maciel, segurança ofensiva e purple team. Labs, detecções e write-ups.',
  'meta.ogDescription': 'Portfólio de segurança ofensiva e purple team.',
  'meta.ogImageAlt': 'Camila Moreira Maciel, segurança ofensiva e purple team, ao lado do seu avatar em pixel art',
  'a11y.home': '{name}, início',
  'a11y.sections': 'Seções',
  'a11y.intro': 'Introdução',
  'a11y.language': 'Idioma: EN / PT / RU',
  'a11y.prevProjects': 'Projetos anteriores',
  'a11y.nextProjects': 'Próximos projetos',
  'a11y.goToPage': 'Ir para {n}',
  'a11y.toTop': 'Voltar ao topo',
  'a11y.terminal': 'Abrir terminal',
  'a11y.closeTerminal': 'Fechar terminal',
} satisfies Record<keyof typeof en, string>;
