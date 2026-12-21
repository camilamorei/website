// UI strings for the English page; the keys here define what pt.ts and ru.ts must provide.
// Values may contain trusted inline HTML (links, <em>, <b>). Text that stays English
// in every language lives directly in the components and data files.
export default {
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.practice': 'Practice',
  'nav.certifications': 'Certifications',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',

  'hero.hello': 'Hello, my name is...',
  'hero.sub': 'Offensive Security · Purple Team',
  'hero.getStarted': 'My projects',
  'hero.learnMore': 'About me',

  'about.eyebrow': 'About me',
  'about.p1': "I'm a cybersecurity student from Brazil focused on offensive security, with a purple team approach. When I study an attack, I also want to understand it from the defender's side, what telemetry it generates and how it can be detected.",
  'about.p2': 'Most of my practice happens in my own labs. In my <a href="https://github.com/camilamorei/adversary-emulation-lab" target="_blank" rel="noopener">adversary emulation lab</a> I reproduce MITRE ATT&amp;CK techniques on Linux, such as credential access through /etc/shadow, reverse shells over /dev/tcp and persistence via cron, capture the activity with auditd and turn it into Sigma rules converted to Splunk. On the web side I work through <a href="https://github.com/camilamorei/juice-shop-security-audit" target="_blank" rel="noopener">OWASP Juice Shop</a> and the <a href="https://github.com/camilamorei/portswigger-web-security-academy" target="_blank" rel="noopener">PortSwigger labs</a> with Burp Suite, mostly access control, IDOR and SQL injection, and I document <a href="https://github.com/camilamorei/htb-writeups" target="_blank" rel="noopener">Hack The Box machines</a> step by step.',
  'about.p3': 'For Active Directory, I wrote <a href="https://github.com/camilamorei/detection-as-code" target="_blank" rel="noopener">Sigma rules</a> for Kerberoasting, AS-REP Roasting, DCSync and Pass-the-Hash based on Windows security events. I also set up a <a href="https://github.com/camilamorei/personal-siem-lab" target="_blank" rel="noopener">Splunk SIEM</a> with SPL correlation searches for brute force and password spraying, and analyzed <a href="https://github.com/camilamorei/network-traffic-analysis" target="_blank" rel="noopener">packet captures</a> with TShark to investigate IPv4 fragmentation and malformed traffic.',
  'about.techHeading': 'Technologies &amp; Languages',

  'skills.eyebrow': 'Skills',
  'skills.heading': 'What I <em>practice</em>',
  'skills.intro': 'The work I practice in labs and courses, on both the attack and the defense side.',

  'certs.eyebrow': 'Credentials',
  'certs.heading': 'My <em>certifications</em>',
  'certs.intro': 'Courses and learning paths I completed, from cloud security to the basics of attack and defense.',
  'certs.verify': 'verify certificate ↗',

  'projects.eyebrow': 'Selected work',
  'projects.heading': 'My <em>projects</em>',
  'projects.intro': 'Labs, audits and write-ups where I attack something and then learn how to catch it.',
  'projects.source': 'Source',
  'projects.roomsCount': '<b>{n}</b> rooms',
  'projects.roomsDocumented': 'documented',

  'contact.heading': 'Contact',
  'contact.intro': 'Want to talk about security, a project or an opportunity? Reach me here.',

  'footer.tag': 'I break things in my own lab and write the detections that catch them.',
  'footer.status': 'Always up for a good lab',
  'footer.small': "CTFs, labs and security projects. Let's talk.",
  'footer.cta': 'Get in touch',
  'footer.github': 'See my GitHub',
  'footer.sayHi': 'Say hi',
  'footer.copy': '© 2026 Camila Moreira Maciel · built from scratch in Brazil',

  // Browser tab, search results and link previews
  'meta.title': 'Camila Moreira Maciel · Offensive Security & Purple Team',
  'meta.description': 'Camila Moreira Maciel, offensive security and purple team. Labs, detections and write-ups.',
  'meta.ogDescription': 'Offensive security and purple team portfolio.',
  'meta.ogImageAlt': 'Camila Moreira Maciel, offensive security and purple team, next to her pixel-art avatar',
  // Not visible: screen-reader labels
  'a11y.home': '{name}, home',
  'a11y.sections': 'Sections',
  'a11y.intro': 'Intro',
  'a11y.language': 'Language: EN / PT / RU',
  'a11y.prevProjects': 'Previous projects',
  'a11y.nextProjects': 'Next projects',
  'a11y.goToPage': 'Go to {n}',
  'a11y.toTop': 'Back to top',
  'a11y.terminal': 'Open terminal',
  'a11y.closeTerminal': 'Close terminal',
};
