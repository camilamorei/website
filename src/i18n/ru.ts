import type en from './en';

export default {
  'nav.home': 'Главная',
  'nav.about': 'Обо мне',
  'nav.practice': 'Практика',
  'nav.certifications': 'Сертификаты',
  'nav.projects': 'Проекты',
  'nav.contact': 'Контакты',

  'hero.hello': 'Привет, меня зовут...',
  'hero.sub': 'Наступательная безопасность · Purple Team',
  'hero.getStarted': 'Мои проекты',
  'hero.learnMore': 'Обо мне',

  'about.eyebrow': 'Обо мне',
  'about.p1': 'Я изучаю кибербезопасность в Бразилии и специализируюсь на наступательной безопасности с подходом purple team. Изучая атаку, я хочу понять её и со стороны защиты: какую телеметрию она создаёт и как её можно обнаружить.',
  'about.p2': 'Большая часть моей практики проходит в моих собственных лабораториях. В <a href="https://github.com/camilamorei/adversary-emulation-lab" target="_blank" rel="noopener">лаборатории эмуляции противника</a> я воспроизвожу техники MITRE ATT&amp;CK в Linux, например доступ к учётным данным через /etc/shadow, reverse shell через /dev/tcp и закрепление через cron, фиксирую активность с помощью auditd и превращаю её в правила Sigma, конвертированные в Splunk. В вебе я работаю с <a href="https://github.com/camilamorei/juice-shop-security-audit" target="_blank" rel="noopener">OWASP Juice Shop</a> и <a href="https://github.com/camilamorei/portswigger-web-security-academy" target="_blank" rel="noopener">лабораториями PortSwigger</a> в Burp Suite, в основном контроль доступа, IDOR и SQL injection, и пошагово документирую <a href="https://github.com/camilamorei/htb-writeups" target="_blank" rel="noopener">машины Hack The Box</a>.',
  'about.p3': 'Для Active Directory я написала <a href="https://github.com/camilamorei/detection-as-code" target="_blank" rel="noopener">правила Sigma</a> для Kerberoasting, AS-REP Roasting, DCSync и Pass-the-Hash на основе событий безопасности Windows. Также я настроила <a href="https://github.com/camilamorei/personal-siem-lab" target="_blank" rel="noopener">SIEM в Splunk</a> с корреляционными поисками SPL для brute force и password spraying и анализировала <a href="https://github.com/camilamorei/network-traffic-analysis" target="_blank" rel="noopener">захваты пакетов</a> в TShark, исследуя фрагментацию IPv4 и искажённый трафик.',
  'about.techHeading': 'Технологии и языки',

  'skills.eyebrow': 'Навыки',
  'skills.heading': 'Что я <em>практикую</em>',
  'skills.intro': 'То, что я практикую в лабораториях и курсах, как на стороне атаки, так и на стороне защиты.',

  'certs.eyebrow': 'Квалификации',
  'certs.heading': 'Мои <em>сертификаты</em>',
  'certs.intro': 'Курсы и учебные пути, которые я прошла, от облачной безопасности до основ атаки и защиты.',
  'certs.verify': 'проверить сертификат ↗',

  'projects.eyebrow': 'Избранные работы',
  'projects.heading': 'Мои <em>проекты</em>',
  'projects.intro': 'Лаборатории, аудиты и write-ups, где я атакую что-то, а потом учусь это обнаруживать.',
  'projects.source': 'Исходный код',
  'projects.roomsCount': '<b>{n}</b> комнат',
  'projects.roomsDocumented': 'задокументировано',

  'contact.heading': 'Контакты',
  'contact.intro': 'Хотите обсудить безопасность, проект или вакансию? Пишите мне здесь.',

  'footer.tag': 'Я взламываю системы в своей лаборатории и пишу правила обнаружения, которые это ловят.',
  'footer.status': 'Всегда готова к хорошей лабе',
  'footer.small': 'CTF, лаборатории и проекты по безопасности. Давайте поговорим.',
  'footer.cta': 'Связаться',
  'footer.github': 'Мой GitHub',
  'footer.sayHi': 'Напишите мне',
  'footer.copy': '© 2026 Camila Moreira Maciel · сделано с нуля в Бразилии',

  'meta.title': 'Camila Moreira Maciel · Наступательная безопасность и Purple Team',
  'meta.description': 'Camila Moreira Maciel: наступательная безопасность и purple team. Лаборатории, правила обнаружения и write-ups.',
  'meta.ogDescription': 'Портфолио по наступательной безопасности и purple team.',
  'meta.ogImageAlt': 'Camila Moreira Maciel, наступательная безопасность и purple team, рядом с её пиксельным аватаром',
  'a11y.home': '{name}, главная',
  'a11y.sections': 'Разделы',
  'a11y.intro': 'Вступление',
  'a11y.language': 'Язык: EN / PT / RU',
  'a11y.prevProjects': 'Предыдущие проекты',
  'a11y.nextProjects': 'Следующие проекты',
  'a11y.goToPage': 'Перейти к {n}',
  'a11y.toTop': 'Наверх',
  'a11y.terminal': 'Открыть терминал',
  'a11y.closeTerminal': 'Закрыть терминал',
} satisfies Record<keyof typeof en, string>;
