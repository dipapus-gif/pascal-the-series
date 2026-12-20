/**
 * Central portfolio data for Pascal Anorue.
 * Facts come from his public GitHub repositories (github.com/dipapus-gif) and from his
 * LinkedIn profile (roles, dates and certifications he shared as screenshots).
 * Credential IDs are deliberately not published.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Pascal Chimdindu Anorue',
  displayName: 'Pascal Anorue',
  firstName: 'PASCAL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN ANORUE ORIGINAL',
  role: 'Cybersecurity Analyst & Full-Stack Developer',
  headline:
    'AI-Driven Cybersecurity & Ethical Hacker | AI Security, Agentic Security Engineering & Governance | Full-Stack Web Designer & Developer',
  location: 'Nigeria',
  availability: 'Remote & global ready',
  tagline: ['Cybersecurity', 'Ethical Hacking', 'AI Security', 'Web & App Development'],
  intro:
    'A cybersecurity analyst and ethical hacker. I run penetration tests on systems I have written permission to test, deploy the SIEMs that watch for the same attacks, and automate the response. I also design and build the web and apps people use, from UI/UX to full-stack code, with content and advertising to launch them. I trained as a petroleum engineer before moving into cybersecurity, and I am learning Spanish for relocation opportunities.',
  links: {
    linkedin: 'https://www.linkedin.com/in/pascal-anorue-840465375',
    github: 'https://github.com/dipapus-gif',
  },
  resumePdf: '/assets/Pascal_Anorue_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Pascal Anorue',
  },
  interests: ['Detection Engineering', 'SOC Automation', 'AI for Security'],
};

export type Service = { title: string; line: string; proof: string };

/** Work beyond security, from his LinkedIn headline and his own description of his work. */
export const services: Service[] = [
  { title: 'UI/UX design', line: 'Interfaces designed to be clear first, from security dashboards to storefronts.', proof: 'SOC Sentinel · La Liaison storefront' },
  { title: 'Full-stack web development', line: 'Front end, back end and database, shipped and deployed.', proof: 'Next.js · React · TypeScript · Postgres · Vercel' },
  { title: 'App development', line: 'Websites that also ship as installable desktop and Windows apps.', proof: 'Naija Hub · BDAG Explorer · WinShield' },
  { title: 'Content development', line: 'Reports, case studies and write-ups that explain technical work in plain language.', proof: 'Pen-test report · La Liaison product films' },
  { title: 'Advertising', line: 'Campaign creative and promotion that gets a product or business noticed.', proof: 'La Liaison films · T8 Advertising Agency (my agency)' },
];

export const education = [
  {
    school: 'Networkwalks Academy',
    place: 'Cybersecurity internship',
    degree: 'Batch B084 · mentored by Waqas Karim, CCIE',
    period: 'October 2026 – Present',
    score: '4 labs published',
  },
  {
    school: 'TechCrush',
    place: 'Ethical Hacking programme',
    degree: 'Capstone project: WinShield anti-ransomware',
    period: '2026',
    score: 'Capstone',
  },
  {
    school: 'Madonna University Nigeria',
    place: 'Bachelor of Engineering (B.Eng.)',
    degree: 'Petroleum Engineering',
    period: 'July 2010 – September 2023',
    score: 'B.Eng.',
  },
];

export const experience = [
  {
    company: 'IqraSec Academy',
    role: 'Web Application / Penetration Testing Intern',
    place: 'Remote · Scripting and automation',
    period: 'November – December 2026',
    points: ['Web application penetration testing, with scripting and automation.'],
  },
  {
    company: 'Networkwalks',
    role: 'Cyber Security Analyst (Intern)',
    place: 'Remote · Batch B084',
    period: 'October – December 2026',
    points: [
      'Built a Kali Linux lab on a custom NAT network, then ran active reconnaissance, WAF detection and password-cracking labs, each published with evidence.',
      'Led a five-day, written-permission black-box penetration test of a hospital web application and delivered a client-style report with six findings, two of them critical.',
      'Wrote up each engagement with scope, methodology, severity ratings and remediation advice.',
    ],
  },
  {
    company: 'TechCrush',
    role: 'Ethical Hacker',
    place: 'Nigeria · Hybrid, part-time',
    period: 'September – December 2026',
    points: [
      'Ethical Hacking programme, completed with a Certified Ethical Hacker (CEH) certificate of completion in December 2026.',
      'Capstone project: WinShield, an anti-ransomware tool.',
    ],
  },
  {
    company: 'TechCrush',
    role: 'Cybersecurity Student',
    place: 'Nigeria · Hybrid, part-time',
    period: 'July – October 2026',
    points: ['Cybersecurity foundations on Kali Linux.'],
  },
  {
    company: 'Malak Ventures',
    role: 'Cloud Security Intern',
    place: 'Remote',
    period: 'October – November 2026',
    points: ['Cloud computing and cyber security risk.'],
  },
  {
    company: 'VulnTech',
    role: 'Cybersecurity Intern',
    place: 'India · Remote',
    period: 'September – October 2026',
    points: ['Cybersecurity training with Python programming fundamentals.'],
  },
  {
    company: 'Freelance',
    role: 'Account Manager',
    place: 'Federal Capital Territory, Nigeria · Self-employed',
    period: 'May 2023 – September 2026',
    points: ['Security research and security consulting.'],
  },
  {
    company: 'Opal and Emerald Nigeria Limited',
    role: 'Administrative Assistant',
    place: 'Abuja',
    period: 'January 2021 – February 2023',
    points: ['Administration and HR, with network security implementation.'],
  },
  {
    company: 'MTN',
    role: 'Sales Specialist',
    place: 'Asaba, Delta State',
    period: 'June 2015 – November 2016',
    points: ['Sales management and customer service.'],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  /** Deployed site, when there is one. */
  live?: string;
  /** Real screenshots of the work, shown in the project modal. */
  shots?: { src: string; caption: string }[];
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'soc-sentinel',
    title: 'SOC Sentinel',
    year: '2026',
    genre: 'Security Platform • SIEM • AI Co-pilot',
    logline: 'One platform for vulnerability scanning, threat detection and incident response, built for SOC analysts, pentesters and bug bounty hunters.',
    stack: ['Nmap-style scanning', 'MITRE ATT&CK', 'Splunk', 'Wazuh', 'AI co-pilot', 'Netlify'],
    build: [
      'Designed and built a single command center that brings together nmap-style port scanning, TLS certificate checks and MITRE ATT&CK mapping, so an analyst can detect, investigate and respond from one place.',
      'Connected it to the two SIEMs I run in my labs, Splunk and Wazuh, and added an AI co-pilot to help investigate alerts.',
      'Published it as a live site with a dashboard, a one-click vulnerability scan and a Responsible Use page that states what the tool is for.',
    ],
    features: [
      'Vulnerability scanner: port scanning and TLS certificate checks',
      'MITRE ATT&CK mapping',
      'Splunk and Wazuh SIEM integrations',
      'AI co-pilot for investigation',
      'Dashboard, workflow and Responsible Use pages',
    ],
    metrics: [
      { value: '2', label: 'SIEMs integrated: Splunk and Wazuh' },
      { value: '3', label: 'jobs in one place: scan, detect, respond' },
      { value: 'Live', label: 'deployed on Netlify' },
    ],
    live: 'https://socsentinelpca.netlify.app',
    shots: [{ src: '/assets/shots/soc-sentinel.webp', caption: 'The SOC Sentinel landing page, live on Netlify.' }],
    palette: { from: '#021a12', via: '#0a6b4a', to: '#04100c', accent: '#2fe3a0' },
    motif: 'shield',
  },
  {
    id: 'hospital-pentest',
    title: 'Hospital Penetration Test',
    year: '2026',
    genre: 'Pen Test • Web • Black-box',
    logline: 'A five-day black-box test of a hospital web application that chained four weaknesses into a full data breach.',
    stack: ['Kali Linux', 'SQL injection', 'IDOR', 'OWASP Testing Guide'],
    build: [
      'Ran a written-permission black-box test of the Mediroza General Hospital lab site with no credentials, no source code and only public internet access.',
      'SQL injection bypassed the patient portal login, an insecure direct object reference exposed every patient lab report, weak encryption on those reports fell offline in seconds, and a public database backup held employee salaries and the shareholder register.',
      'Delivered an executive summary, scope, methodology and remediation plan, and mapped the exposure to South Africa’s POPIA.',
    ],
    features: [
      'SQL injection authentication bypass',
      'IDOR enumeration of patient lab reports',
      'Offline cracking of weakly encrypted reports',
      'Exposed internal database backup',
      'Client-style report with remediation',
    ],
    metrics: [
      { value: '6', label: 'findings' },
      { value: '2', label: 'critical findings' },
      { value: '3 / 3', label: 'patient lab reports recovered' },
      { value: '30', label: 'employee salaries exposed' },
      { value: '10', label: 'shareholders exposed' },
    ],
    github: 'https://github.com/dipapus-gif/NETWORKSWALKS-PASCAL-B084-WK4-PROJECT-HOSPITAL-PENETRATION-TESTING',
    shots: [
      { src: '/assets/shots/hosp-login.webp', caption: 'Patient portal login page of the test target, during the authentication-bypass testing.' },
      { src: '/assets/shots/hosp-crack.webp', caption: 'Terminal session cracking the password on a downloaded report during the engagement.' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'splunk-siem',
    title: 'Splunk SIEM Capstone',
    year: '2026',
    genre: 'SIEM • Detection • Incident Response',
    logline: 'A Splunk deployment across Windows and Linux, attacked on purpose and mapped to MITRE ATT&CK.',
    stack: ['Splunk Enterprise 10.4.3', 'Universal Forwarder', 'WinEventLog', 'Kali Linux'],
    build: [
      'Deployed Splunk Enterprise on a Windows host, with Universal Forwarders on Windows and Kali sending logs over TCP port 9997.',
      'Simulated three attacks and wrote up each detection and response: SSH brute force (T1110.001), hidden local admin and UID 0 backdoor accounts (T1136.001), and security event log clearing (T1070.001).',
      'Confirmed that forwarding logs off the host preserved the evidence after the local log was wiped.',
    ],
    features: [
      'Windows and Kali log ingestion',
      'Brute-force, account-creation and log-wipe detections',
      'MITRE ATT&CK mapping',
      'Off-host evidence preservation',
    ],
    metrics: [
      { value: '3', label: 'attack techniques detected' },
      { value: '2', label: 'platforms monitored' },
      { value: '9997', label: 'forwarder port' },
    ],
    github: 'https://github.com/dipapus-gif/SIEM-Deployment-Capstone',
    shots: [
      { src: '/assets/shots/siem-events.webp', caption: 'Splunk search showing the failed-password events from the simulated SSH brute force.' },
      { src: '/assets/shots/siem-search.webp', caption: 'Splunk Enterprise search for Windows security event 4720, the account-creation detection.' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'wazuh-homelab',
    title: 'Wazuh SIEM Home Lab',
    year: '2026',
    genre: 'SIEM • Blue Team • Home Lab',
    logline: 'Thirty wrong passwords over SSH, escalated by Wazuh into a level 10 brute-force alert.',
    stack: ['Wazuh', 'Hydra', 'VirtualBox', 'Ubuntu 26.04', 'Kali Linux'],
    build: [
      'Deployed the Wazuh manager, indexer and dashboard on an Ubuntu VM, with a Kali VM running the agent over bridged networking, and fixed service startup order, dashboard timeouts and a package conflict.',
      'Attacked the agent with Hydra. The first run found a default credential. The second used 30 wrong passwords to simulate a sustained attack.',
      'Watched single failed logins stay low severity, then escalate into a correlated, MITRE-mapped brute-force alert.',
    ],
    features: [
      'Full Wazuh stack with auto-start on boot',
      'Agent enrolment and status checks',
      'Hydra SSH brute-force simulation',
      'Alert timeline and source attribution',
    ],
    metrics: [
      { value: '638+', label: 'alerts in 24 hours' },
      { value: '9', label: 'level 10 brute-force alerts' },
      { value: '5', label: 'MITRE techniques identified' },
    ],
    github: 'https://github.com/dipapus-gif/wazuh-siem-homelab',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'ai-malware-triage',
    title: 'AI Malware Triage Pipeline',
    year: '2026',
    genre: 'SOC Automation • AI • Threat Intel',
    logline: 'A suspicious file triggers an alert, an LLM assessment, an incident ticket and a phone notification.',
    stack: ['n8n', 'Wazuh', 'VirusTotal v3', 'Groq · Llama 3.3 70B', 'Trello', 'ntfy.sh'],
    build: [
      'A Wazuh webhook starts an n8n workflow whenever an endpoint agent flags a suspicious file.',
      'The workflow looks up the hash on VirusTotal, asks an LLM to evaluate the threat, opens a Trello incident ticket and pushes an instant notification through ntfy.sh.',
      'Shipped as an importable workflow with screenshots of the run.',
    ],
    features: [
      'Webhook-triggered incident workflow',
      'VirusTotal hash lookup',
      'LLM threat evaluation',
      'Automatic Trello ticketing',
      'Mobile push alerts',
    ],
    metrics: [
      { value: '6', label: 'chained services' },
      { value: '70B', label: 'parameter model for triage' },
    ],
    github: 'https://github.com/dipapus-gif/ai-malware-triage-pipeline',
    shots: [
      { src: '/assets/shots/triage-flow.webp', caption: 'The n8n workflow: webhook, VirusTotal lookup, analysis, risk classification, then alert and ticket.' },
      { src: '/assets/shots/triage-exec.webp', caption: 'A successful execution of the triage pipeline in n8n.' },
      { src: '/assets/shots/triage-alerts.webp', caption: 'High-risk malware alerts arriving on the phone through ntfy.' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
  {
    id: 'log-anomaly-detector',
    title: 'AI Log Anomaly Detector',
    year: '2026',
    genre: 'Machine Learning • Security Logs',
    logline: 'A model that learns what normal session logs look like and flags what does not, benchmarked on NSL-KDD.',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'Streamlit', 'pytest'],
    build: [
      'Built an Isolation Forest pipeline with a command-line tool, a FastAPI service with sign-in and rate limiting, a Streamlit dashboard and a test suite.',
      'Benchmarked it against a One-Class SVM on the NSL-KDD intrusion dataset and reported the weak spots: four features alone missed most attacks, and with flag and service added the two models were effectively tied.',
    ],
    features: [
      'Isolation Forest and One-Class SVM comparison',
      'CLI, REST API and dashboard',
      'Password hashing, signed sessions, rate limiting',
      'Honest benchmark write-up with ROC curves',
    ],
    metrics: [
      { value: '0.92', label: 'ROC AUC, Isolation Forest, 38 features' },
      { value: '0.89', label: 'ROC AUC, One-Class SVM' },
      { value: '0.938', label: 'Isolation Forest with flag and service' },
    ],
    github: 'https://github.com/dipapus-gif/AI-Driven-Log-Anomaly-Detector',
    shots: [
      { src: '/assets/shots/anom-overview.webp', caption: 'Overview dashboard: alerts by severity, log volume and top ATT&CK techniques.' },
      { src: '/assets/shots/anom-incidents.webp', caption: 'An investigated incident: SSH brute force that succeeded, with timeline and evidence.' },
      { src: '/assets/shots/anom-landing.webp', caption: 'The Log Anomaly Detector landing page.' },
      { src: '/assets/shots/anom-roc.webp', caption: 'ROC curves comparing four models on the NSL-KDD test set.' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
  {
    id: 'winshield',
    title: 'WinShield',
    year: '2026',
    genre: 'Anti-ransomware • Windows • Capstone',
    logline: 'Windows anti-ransomware detection, prevention and incident response, built for the TechCrush capstone.',
    stack: ['C#', '.NET 8 · WPF', 'PowerShell', 'GitHub Actions', 'Vercel'],
    build: [
      'Built a WPF .NET 8 desktop app with on-device accounts and recovery keys, a single-file browser edition and a product site with docs.',
      'Every push to main builds a self-contained WinShield.exe and attaches it to a GitHub release. Run as administrator, it can suspend processes, quarantine files and isolate the network.',
      'Documented as an addition to Microsoft Defender and backups, not a replacement.',
    ],
    features: [
      'Desktop, browser and web editions',
      'Process suspension, quarantine and network isolation',
      'Automated release builds',
      'Live product site',
    ],
    metrics: [
      { value: '3', label: 'editions: Windows, browser, site' },
      { value: '65 MB', label: 'self-contained download' },
    ],
    github: 'https://github.com/dipapus-gif/WINSHIELD-TECHCRUSH-ETHICAL-HACKING-CAPSTONE-PROJECT',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'naija-hub',
    title: 'Naija Hub',
    year: '2026',
    genre: 'Full-Stack • Platform • AI',
    logline: 'A Next.js platform for escrow, flights, apartments, ajo, NAFDAC checks, QR and payments.',
    stack: ['TypeScript', 'Next.js 16', 'Postgres', 'Drizzle', 'Electron'],
    build: [
      'Built a Next.js 16 platform on Postgres with Drizzle ORM, with an AI co-pilot that falls back to a built-in offline assistant when no model key is set.',
      'Ships as a website and as a desktop app with an offline page, deployed on Vercel with a Neon database.',
    ],
    features: ['Escrow, flights, apartments, ajo, NAFDAC, QR and pay sections', 'AI co-pilot with offline fallback', 'Website and desktop app'],
    metrics: [
      { value: '2', label: 'ways to run it: web and desktop' },
      { value: 'AI', label: 'co-pilot with offline fallback' },
    ],
    github: 'https://github.com/dipapus-gif/NAIJA-HUB',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'soc-sentinel',
    title: 'SOC Sentinel',
    org: 'Live security platform',
    detail: 'Scanning, MITRE ATT&CK mapping, Splunk and Wazuh integrations and an AI co-pilot in one command center.',
    laurel: 'Flagship',
    link: 'https://socsentinelpca.netlify.app',
  },
  {
    id: 'hospital-pentest',
    title: '2 Critical Findings',
    org: 'Hospital pen test',
    detail: 'Chained SQL injection, IDOR, weak encryption and an exposed backup into a full unauthenticated data breach, reported to client standard.',
    laurel: 'Pen Test',
    link: 'https://github.com/dipapus-gif/NETWORKSWALKS-PASCAL-B084-WK4-PROJECT-HOSPITAL-PENETRATION-TESTING',
  },
  {
    id: 'splunk',
    title: '3 Techniques Detected',
    org: 'Splunk SIEM capstone',
    detail: 'Brute force, backdoor accounts and log clearing, each detected and mapped to MITRE ATT&CK.',
    laurel: 'SIEM Capstone',
    link: 'https://github.com/dipapus-gif/SIEM-Deployment-Capstone',
  },
  {
    id: 'wazuh',
    title: '9 Level 10 Alerts',
    org: 'Wazuh home lab',
    detail: 'Correlated 638+ events from 24 hours into brute-force alerts mapped to five ATT&CK techniques.',
    laurel: 'Blue Team',
    link: 'https://github.com/dipapus-gif/wazuh-siem-homelab',
  },
  {
    id: 'anomaly',
    title: '0.92 ROC AUC',
    org: 'NSL-KDD benchmark',
    detail: 'Isolation Forest on 38 numeric features, compared against a One-Class SVM with the weak spots reported.',
    laurel: 'Machine Learning',
    link: 'https://github.com/dipapus-gif/AI-Driven-Log-Anomaly-Detector',
  },
  {
    id: 'techcrush',
    title: 'TechCrush Capstone',
    org: 'Ethical Hacking programme',
    detail: 'Delivered WinShield as a Windows app, a browser edition and a product site with automated release builds.',
    laurel: 'Capstone',
    link: 'https://winshield-web-final.vercel.app',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** From his LinkedIn profile (33 of 36 credentials shown so far). Credential IDs are not published. */
export const certifications: Certification[] = [
  { issuer: 'UniAthena', name: 'Basics of Python', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'UniAthena', name: 'Basics of Artificial Intelligence', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Simplilearn', name: 'Introduction to Cybercrime', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Fortinet', name: 'Fortinet NSE 1 Certified in Cybersecurity', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Fortinet', name: 'Fortinet Cybersecurity and Cloud Fundamentals 1.0 (NSE 1 exam)', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Hackviser', name: 'Certified Cybersecurity Foundations', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Mastercard (Forage)', name: 'Cybersecurity Job Simulation: phishing email simulation', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'OPSWAT Academy', name: 'Introduction to Critical Infrastructure Protection', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Simplilearn', name: 'Ethical Hacking 101: Beginners guide to Ethical Hacking', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'TechCrush', name: 'Certified Ethical Hacker (CEH) · certificate of completion', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'TechCrush', name: 'Cybersecurity', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'VulnTech', name: 'Cybersecurity', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'AI Security University', name: 'AI Governance Conference', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'AI Security University', name: 'AI Pen-Testing Conference', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'AI Security University', name: 'Getting Ahead of the Mythos Effect', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'AI Security University', name: 'How to Recover From an AI Breach', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'AI Security University', name: 'LLM Security Fundamentals', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Securiti AI', name: 'AI Security', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'IBM', name: 'AI Fundamentals: Foundations for Understanding AI', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: '365 Data Science', name: 'Intro to AI Agents and Agentic AI', link: 'https://learn.365datascience.com/c/91e9ad171d/' },
  { issuer: '365 Financial Analyst', name: 'Introduction to Programming Using Python', link: 'https://learn.365financialanalyst.com/c/ebc4894dad/' },
  { issuer: 'Deloitte', name: 'Australia Cyber Job Simulation', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Cisco Networking Academy', name: 'Security Operations and Defensive Analyst', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Cisco Networking Academy', name: 'Introduction to Cybersecurity', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Cisco', name: 'Cyber Threat Management', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Simplilearn', name: 'Introduction to CISSP Security Assessment & Testing and Security Operations', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'Microsoft', name: 'Career Essentials in Cybersecurity by Microsoft and LinkedIn', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'LinkedIn', name: 'Microsoft Security Copilot', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'LinkedIn', name: 'Cybersecurity Foundations', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'LinkedIn', name: 'Cybersecurity Awareness: Cybersecurity Terminology', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'LinkedIn', name: 'The Cybersecurity Threat Landscape', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'LinkedIn', name: 'Generative AI: From Prompts to Partnership', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
  { issuer: 'UniAthena', name: 'Basics of Oil & Gas: Reserves, Risk & Value', link: 'https://www.linkedin.com/in/pascal-anorue-840465375/details/certifications/' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'detection',
    title: 'Detection & Response',
    subtitle: 'Seeing the attack',
    skills: [
      { name: 'Wazuh', mono: 'Wz' },
      { name: 'Splunk', mono: 'Sp' },
      { name: 'Universal Forwarder', mono: 'Uf' },
      { name: 'MITRE ATT&CK', mono: 'At' },
      { name: 'n8n', mono: 'n8' },
    ],
  },
  {
    id: 'web',
    title: 'Web Design & Development',
    subtitle: 'Designing and shipping what people use',
    skills: [
      { name: 'UI/UX Design', mono: 'Ux' },
      { name: 'Full-Stack Web Development', mono: 'Fs' },
      { name: 'Responsive Web Design', mono: 'Rw' },
      { name: 'App Development', mono: 'Ap' },
      { name: 'Content Development', mono: 'Cd' },
      { name: 'Advertising', mono: 'Ad' },
    ],
  },
  {
    id: 'offensive',
    title: 'Offensive',
    subtitle: 'Breaking in, with permission',
    skills: [
      { name: 'Kali Linux', mono: 'Ka' },
      { name: 'Hydra', mono: 'Hy' },
      { name: 'John the Ripper', mono: 'Jr' },
      { name: 'wafw00f', mono: 'Wf' },
      { name: 'whatweb', mono: 'Ww' },
      { name: 'dnsrecon', mono: 'Dr' },
      { name: 'Vajra', mono: 'Vj' },
    ],
  },
  {
    id: 'intel-ai',
    title: 'Threat Intel & AI',
    subtitle: 'Judgement at machine speed',
    skills: [
      { name: 'VirusTotal v3', mono: 'Vt' },
      { name: 'Groq · Llama 3.3', mono: 'Ll' },
      { name: 'scikit-learn', mono: 'Sk' },
      { name: 'Isolation Forest', mono: 'If' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'What the tools are written in',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'C#', mono: 'C#' },
      { name: 'PowerShell', mono: 'Ps' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    subtitle: 'Interfaces & services',
    skills: [
      { name: 'Next.js', mono: 'Nx' },
      { name: 'React', mono: 'Re' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Streamlit', mono: 'St' },
      { name: '.NET 8 · WPF', mono: 'Nt' },
      { name: 'Electron', mono: 'El' },
      { name: 'Vite', mono: 'Vi' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'Shipping the work',
    skills: [
      { name: 'VirtualBox', mono: 'Vb' },
      { name: 'Postgres', mono: 'Pg' },
      { name: 'Drizzle', mono: 'Dz' },
      { name: 'Vercel', mono: 'Ve' },
      { name: 'GitHub Actions', mono: 'Gh' },
      { name: 'Docker', mono: 'Dk' },
    ],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    subtitle: 'Learning for relocation',
    skills: [{ name: 'Spanish · elementary', mono: 'Es' }],
  },
  {
    id: 'interests',
    title: 'Next Up',
    subtitle: 'From the lab notes',
    skills: [
      { name: 'Wazuh Active Response', mono: 'Ar' },
      { name: 'Nmap scan detection', mono: 'Nm' },
      { name: 'File Integrity Monitoring', mono: 'Fi' },
    ],
  },
];

/** Where each skill appears in the published work. */
export const skillEvidence: Record<string, string[]> = {
  'UI/UX Design': ['SOC Sentinel', 'La Liaison storefront'],
  'Full-Stack Web Development': ['SOC Sentinel', 'Naija Hub', 'La Liaison storefront'],
  'Responsive Web Design': ['La Liaison storefront'],
  'App Development': ['Naija Hub', 'WinShield'],
  'Content Development': ['Hospital pen-test report', 'La Liaison films'],
  Advertising: ['La Liaison films', 'T8 Advertising Agency (my agency)'],
  'Spanish · elementary': ['Learning on Duolingo'],
  Wazuh: ['Wazuh SIEM Home Lab', 'AI Malware Triage Pipeline'],
  Splunk: ['Splunk SIEM Capstone'],
  'Universal Forwarder': ['Splunk SIEM Capstone'],
  'MITRE ATT&CK': ['Splunk SIEM Capstone', 'Wazuh SIEM Home Lab'],
  n8n: ['AI Malware Triage Pipeline'],
  'Kali Linux': ['Week 1 lab setup', 'Hospital Penetration Test', 'Wazuh SIEM Home Lab'],
  Hydra: ['Wazuh SIEM Home Lab'],
  'John the Ripper': ['Week 3 password cracking'],
  wafw00f: ['Week 2 active recon'],
  whatweb: ['Week 2 active recon'],
  dnsrecon: ['Week 2 active recon'],
  Vajra: ['Cloud penetration lab'],
  'VirusTotal v3': ['AI Malware Triage Pipeline'],
  'Groq · Llama 3.3': ['AI Malware Triage Pipeline'],
  'scikit-learn': ['AI Log Anomaly Detector'],
  'Isolation Forest': ['AI Log Anomaly Detector'],
  Python: ['AI Log Anomaly Detector'],
  TypeScript: ['Naija Hub'],
  'C#': ['WinShield'],
  PowerShell: ['WinShield'],
  'Next.js': ['Naija Hub'],
  FastAPI: ['AI Log Anomaly Detector'],
  Streamlit: ['AI Log Anomaly Detector'],
  '.NET 8 · WPF': ['WinShield'],
  Electron: ['Naija Hub'],
  VirtualBox: ['Week 1 lab setup', 'Wazuh SIEM Home Lab'],
  Postgres: ['Naija Hub'],
  Vercel: ['WinShield', 'Naija Hub'],
  'GitHub Actions': ['WinShield'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Lab',
    period: 'October – November 2026',
    synopsis: 'Networkwalks Academy, Batch B084. Three weeks of labs, each published with evidence.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Setup',
        description: 'VirtualBox with Kali Linux on a custom NAT network, tuned memory, a shared folder and a static IPv4 address set with nmcli.',
        tags: ['VirtualBox', 'Kali Linux', 'nmcli'],
        runtime: 'Week 1',
        palette: ocean,
      },
      {
        code: 'S01 E02',
        title: 'The Recon',
        description: 'Active reconnaissance and WAF detection with wafw00f, whatweb, dnsrecon, whois and curl. A ModSecurity firewall in front of Apache and WordPress.',
        tags: ['wafw00f', 'dnsrecon', 'whatweb'],
        runtime: 'Week 2',
        palette: violet,
      },
      {
        code: 'S01 E03',
        title: 'The Crack',
        description: 'Extracted PDF hashes, ran dictionary attacks in a browser lab, then cracked them offline with John the Ripper.',
        tags: ['John the Ripper', 'Dictionary attack'],
        runtime: 'Week 3',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'The Engagement',
    period: 'November 2026',
    synopsis: 'A five-day, written-permission black-box penetration test.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Breach',
        description: 'A hospital web application falls to a chain of four weaknesses. Six findings, two critical, reported to client standard.',
        tags: ['SQL injection', 'IDOR', 'OWASP'],
        runtime: 'Week 4',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'The Cloud',
        description: 'Cloud reconnaissance and enumeration with the Vajra framework in an isolated Kali environment, with scoping and rules of engagement documented.',
        tags: ['Vajra', 'Cloud pentest'],
        runtime: 'October 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'The Detections',
    period: 'October – December 2026',
    synopsis: 'Building the systems that would have caught the attacks.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Alert',
        description: 'Wazuh escalates thirty failed SSH logins into a level 10 brute-force alert mapped to MITRE ATT&CK.',
        tags: ['Wazuh', 'Hydra'],
        runtime: 'October 2026',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'The Telemetry',
        description: 'A Splunk deployment across Windows and Linux detects brute force, backdoor accounts and log clearing.',
        tags: ['Splunk', 'T1110', 'T1136', 'T1070'],
        runtime: 'October 2026',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'The Automation',
        description: 'A suspicious file becomes a VirusTotal lookup, an LLM verdict, a Trello ticket and a phone alert.',
        tags: ['n8n', 'VirusTotal', 'Groq'],
        runtime: 'October 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: 'November – December 2026',
    synopsis: 'Software built end to end, from model to installer.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Shield',
        description: 'WinShield, an anti-ransomware tool for Windows with automated release builds, built for the TechCrush capstone.',
        tags: ['C#', '.NET 8', 'GitHub Actions'],
        runtime: 'November 2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Model',
        description: 'An Isolation Forest log anomaly detector benchmarked on NSL-KDD at 0.92 ROC AUC.',
        tags: ['scikit-learn', 'FastAPI'],
        runtime: 'December 2026',
        palette: jade,
      },
      {
        code: 'S04 E03',
        title: 'The Platforms',
        description: 'Naija Hub, a full-stack product with web, desktop and phone editions.',
        tags: ['Next.js', 'Postgres'],
        runtime: 'November – December 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next steps written down in the Wazuh lab notes.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Wazuh Active Response, Nmap scan detection, File Integrity Monitoring and a vulnerable web app as a dedicated target.',
        tags: ['Active Response', 'Nmap', 'FIM'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'The flagship', title: 'SOC Sentinel', detail: 'Scan • ATT&CK • Splunk • Wazuh • AI', palette: jade },
  { label: 'The big case', title: 'Hospital Pen Test', detail: '6 findings • 2 critical', palette: crimson },
  { label: 'The detection', title: 'Wazuh Level 10', detail: '30 failed logins • 1 alert', palette: ocean },
  { label: 'The capstone', title: 'Splunk SIEM', detail: '3 ATT&CK techniques detected', palette: amber },
  { label: 'The automation', title: 'AI Triage', detail: 'Alert to ticket to phone', palette: violet },
  { label: 'The model', title: '0.92 ROC AUC', detail: 'Isolation Forest on NSL-KDD', palette: jade },
  { label: 'The product', title: 'WinShield', detail: 'Anti-ransomware for Windows', palette: crimson },
  { label: 'The platform', title: 'Naija Hub', detail: 'Next.js • Postgres • AI co-pilot', palette: amber },
  { label: 'The cloud lab', title: 'Vajra', detail: 'Cloud recon and enumeration', palette: jade },
  { label: 'Next episode', title: 'Active Response', detail: 'Automatic IP blocking in Wazuh', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Training',
    title: 'Networkwalks · B084',
    lines: ['Cybersecurity internship, October 2026', 'Mentored by Waqas Karim, CCIE'],
    chips: ['4 labs', 'Kali Linux'],
  },
  {
    kicker: 'Offence',
    title: 'Break it first.',
    lines: ['Recon, password cracking, cloud enumeration', 'A five-day hospital penetration test'],
    chips: ['Kali', 'Hydra', 'John', 'Vajra'],
  },
  {
    kicker: 'Defence',
    title: 'Then catch it.',
    lines: ['Wazuh and Splunk detections mapped to MITRE ATT&CK', '638+ alerts in 24 hours, 9 at level 10'],
    chips: ['Wazuh', 'Splunk', 'ATT&CK'],
  },
  {
    kicker: 'Automation',
    title: 'Then automate it.',
    lines: ['Wazuh → n8n → VirusTotal → Groq → Trello → ntfy', 'From alert to ticket to phone'],
  },
  {
    kicker: 'Projects',
    title: 'Eight Originals',
    lines: ['Pen test, two SIEMs, AI triage, anomaly detector', 'WinShield, Naija Hub, SOC Sentinel'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['Wazuh Active Response · Nmap detection · File Integrity Monitoring'],
  },
];

export type ProfileId = 'pascal' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'pascal',
    name: 'Pascal',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Résumé, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Training & focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the work', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments`, palette: crimson },
  story: { nav: 'Résumé', card: 'The Full Story', meta: 'Résumé • View & download', palette: violet },
};
