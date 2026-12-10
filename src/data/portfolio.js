export const profile = {
  name: 'Md. Tareq Hasan',
  shortName: 'Tareq',
  role: 'Backend Developer',
  tagline: 'Java & Spring Boot · Docker & VPS Deployment',
  location: 'Comilla, Bangladesh',
  email: 'hasantareqoishi@gmail.com',
  github: 'https://github.com/mdtareqhasan',
  linkedin: 'https://www.linkedin.com/in/md-tareq-hasan-801801343/',
  available: true,
  availabilityNote: 'Open to internships, part-time roles & collaboration',
  summary:
    'CSE student at Comilla University focused on backend engineering. I build secure, scalable REST APIs with Java 21 & Spring Boot 3, and I have deployed a live production system end-to-end — Docker, PostgreSQL, Nginx and HTTPS on a VPS. I also build mobile (Flutter) and web (React) clients, and practise DSA & System Design daily.',
}

export const terminalLines = [
  { prompt: '$', text: 'whoami', out: 'tareq@comilla — backend developer' },
  { prompt: '$', text: 'cat stack.yaml', out: 'java 21 · spring boot 3 · postgres 16 · docker' },
  { prompt: '$', text: 'systemctl status production', out: '● active (running) — deployed on VPS' },
]

export const stats = [
  { value: '21+', label: 'Repositories' },
  { value: '4', label: 'Role tiers' },
  { value: '1', label: 'Prod system' },
  { value: '3.54', label: 'CGPA / 4.00' },
]

export const skills = [
  {
    group: 'Backend',
    key: 'backend',
    items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'REST APIs', 'JPA / Hibernate', 'JWT Auth', 'OAuth2', 'Bean Validation'],
  },
  {
    group: 'Database',
    key: 'database',
    items: ['PostgreSQL 16', 'MySQL 8', 'Flyway', 'Firebase', 'Redis'],
  },
  {
    group: 'DevOps & Deploy',
    key: 'devops',
    items: ['Docker', 'Docker Compose', 'Nginx', 'Linux VPS', 'HTTPS / TLS', 'Maven', 'GitHub Actions'],
  },
  {
    group: 'Frontend & Mobile',
    key: 'frontend',
    items: ['Flutter', 'Dart', 'React 18', 'TypeScript', 'Tailwind CSS', 'HTML / CSS', 'Thymeleaf'],
  },
  {
    group: 'Languages',
    key: 'languages',
    items: ['Java', 'C', 'C++', 'Dart', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    group: 'Fundamentals',
    key: 'fundamentals',
    items: ['DSA', 'System Design', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
]

export const tools = [
  'Git & GitHub',
  'IntelliJ IDEA',
  'Android Studio',
  'Postman',
  'Swagger / OpenAPI',
  'Cloudinary',
  'AWS',
  'Vercel',
  'Maven',
  'MySQL Workbench',
  'Figma',
]

export const projects = [
  {
    id: 'fuel-supply-intelligence',
    name: 'Fuel Supply Intelligence',
    subtitle: 'Fuel Management System',
    kind: 'Decision Support · Platform',
    year: '2026 — Live',
    featured: true,
    status: 'Live Demo',
    repo: 'https://github.com/mdtareqhasan/Fuel-Management-System',
    live: 'https://fuel-demo.kubijatra.com',
    links: [
      { label: 'Live Demo', href: 'https://fuel-demo.kubijatra.com' },
      { label: 'Grafana', href: 'https://grafana-demo.kubijatra.com/dashboards' },
      { label: 'Prometheus', href: 'https://prometheus-demo.kubijatra.com/query' },
    ],
    description:
      'Explainable risk analysis and operator-approved shipment decisions over a simulated fuel network — built on the official BUP Fuel Supply Simulator.',
    long:
      'Fuel Supply Intelligence is an operator console over the official BUP Fuel Supply Simulator. The simulator owns the live network state; the platform reads and validates that state, forecasts demand, projects hours-to-stockout, raises rule-based anomaly flags and builds constraint-checked shipment proposals — but never dispatches fuel on its own. Every proposal must be reviewed by an operator, revalidated against a fresh world, persisted with an idempotency key before a single POST, and reconciled back against simulator state. PostgreSQL stores snapshots, proposals, commands and audit events with database-enforced constraints, while Prometheus and Grafana provide the operational picture.',
    stack: ['Java 25', 'Spring Boot 3.5', 'React 18', 'TypeScript', 'PostgreSQL 16', 'Flyway', 'Prometheus', 'Grafana', 'Docker Compose'],
    highlights: [
      'Circuit breaker with separate read/write channels and bounded retries',
      'SSE refresh path with a coalesced re-read and REST polling fallback',
      '8 Prometheus alert rules as code, each with a runbook reference',
      '5 PostgreSQL tables with database-enforced decision constraints',
      'EWMA / naive / profile demand forecasting with explainable anomaly flags',
      'Idempotent, operator-approved shipment commands with reconciliation',
    ],
    shots: [
      { src: '/projects/fuel-station-console.webp', alt: 'Station inventory console with service health and stock levels' },
      { src: '/projects/fuel-risk-summary.webp', alt: 'Risk summary and rule-based anomaly flags across the network' },
      { src: '/projects/fuel-depot-console.webp', alt: 'Depot inventory and shipment view' },
      { src: '/projects/fuel-stockout-risk.webp', alt: 'Station stockout risk table with projected hours to stockout' },
      { src: '/projects/fuel-network-event.webp', alt: 'Network inventory and active simulator event view' },
      { src: '/projects/fuel-depot-recommendations.webp', alt: 'Depot risk and shipment recommendations' },
      { src: '/projects/fuel-proposal-alternatives.webp', alt: 'Proposal alternatives and unmet supply needs with reasons' },
      { src: '/projects/fuel-proposal-review.webp', alt: 'Proposal review dialog with approval bounds and reasons' },
      { src: '/projects/fuel-shipment-ledger.webp', alt: 'Shipment ledger with route, quantity and simulator status' },
      { src: '/projects/fuel-unmet-needs.webp', alt: 'Unmet supply needs and the reason each could not be met' },
      { src: '/projects/fuel-simulator-routes.webp', alt: 'Simulator route inventory with depot, transit time and shipment limits' },
      { src: '/projects/fuel-demand-spike.webp', alt: 'Active demand-spike event in the simulator snapshot' },
      { src: '/projects/fuel-grafana-health.webp', alt: 'Grafana Fuel Platform resilience dashboard with circuit breaker state' },
      { src: '/projects/fuel-grafana-metrics.webp', alt: 'Grafana operations overview metrics' },
      { src: '/projects/fuel-prometheus-targets.webp', alt: 'Prometheus scrape targets showing backend and Prometheus targets UP' },
    ],
  },
  {
    id: 'cou-bus-tracker',
    name: 'CoU Bus Tracker',
    subtitle: 'CoU Jatra',
    kind: 'Full-Stack Platform',
    year: '2025 — Live',
    featured: true,
    status: 'In Production',
    repo: 'https://github.com/mdtareqhasan/cou-bus-tracker-api',
    live: 'https://admin.kubijatra.com',
    links: [
      { label: 'API', href: 'https://github.com/mdtareqhasan/cou-bus-tracker-api' },
      { label: 'Admin Panel', href: 'https://github.com/mdtareqhasan/cou_bus_tracker_admin_panel' },
      { label: 'Super Admin', href: 'https://github.com/mdtareqhasan/cou-bus-tracker-super-admin' },
      { label: 'Flutter App', href: 'https://github.com/mdtareqhasan/CoU_Bus_Tracker_Flutter' },
    ],
    description:
      'Real-time bus tracking and transport management for students, teachers and staff at Comilla University — deployed in production.',
    long:
      'A complete transport platform covering live bus location, seat allocation, schedules and notices. The Spring Boot 3 API (Java 21) layers Spring Security, JPA, Bean Validation and OpenAPI docs over a PostgreSQL 16 database with Flyway-managed migrations. Clients are a Bengali-first Flutter app (Dart + Riverpod) and a React + Vite admin panel, with the whole stack running in Docker Compose behind Nginx with custom subdomains and HTTPS on a VPS.',
    stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Flutter', 'React', 'Docker', 'Nginx'],
    highlights: [
      'JWT + role-based access — student, teacher, admin, super admin',
      'Phone OTP verification via BulkSMSBD',
      'PostgreSQL 16 with Flyway schema migrations',
      'Docker Compose in dev & prod, Nginx with HTTPS on a VPS',
      'Cloudinary, SMTP email and Google sign-in integrations',
    ],
    shots: [
      { src: '/projects/bus-admin-dashboard.webp', alt: 'CoU Bus Tracker admin dashboard showing live fleet statistics' },
      { src: '/projects/bus-flutter-location.webp', alt: 'Flutter app live bus location tracking on a map', tall: true },
      { src: '/projects/bus-admin-bus-list.webp', alt: 'Admin panel bus list and fleet management' },
      { src: '/projects/bus-flutter-schedule.webp', alt: 'Flutter app bus schedule screen', tall: true },
      { src: '/projects/bus-backend-architecture.webp', alt: 'Backend architecture diagram of the CoU Bus Tracker system' },
      { src: '/projects/bus-container-diagram.webp', alt: 'Docker container deployment diagram' },
      { src: '/projects/bus-flutter-home.webp', alt: 'Flutter app home screen with Bengali interface', tall: true },
    ],
  },
  {
    id: 'medicare-hms',
    name: 'Medicare HMS',
    subtitle: 'Hospital Management System',
    kind: 'Full-Stack · AI',
    year: '2025',
    featured: true,
    status: 'Shipped',
    repo: 'https://github.com/mdtareqhasan/Medicare_HMS',
    description:
      'Hospital management covering patients, doctors, appointments, prescriptions, lab tests, pharmacy and billing in one platform.',
    long:
      'Medicare HMS is a production-ready full-stack hospital management system. The React 18 + TypeScript frontend talks to a Spring Boot 3.2 (Java 17) backend over MySQL 8. It includes a scheduling engine with doctor conflict detection, an analytics dashboard, JWT authentication across 6 user roles, and "CureBot" — an AI assistant powered by Groq LLM handling medical FAQs, appointment guidance and lab-result explanations.',
    stack: ['React 18', 'TypeScript', 'Spring Boot 3.2', 'MySQL 8', 'Groq AI', 'Tailwind'],
    highlights: [
      'CureBot AI assistant powered by the Groq LLM',
      'Doctor scheduling with conflict detection',
      'Analytics dashboard and BDT billing',
      'JWT auth spanning 6 distinct user roles',
    ],
    shots: [
      { src: '/projects/hms-dashboard-dark.webp', alt: 'Medicare HMS analytics dashboard in dark mode' },
      { src: '/projects/hms-doctors.webp', alt: 'Doctor directory and scheduling management' },
      { src: '/projects/hms-curebot.webp', alt: 'CureBot AI assistant interface', tall: true },
      { src: '/projects/hms-pharmacy.webp', alt: 'Pharmacy inventory management screen' },
      { src: '/projects/hms-appointment.webp', alt: 'Appointment booking with conflict detection' },
      { src: '/projects/hms-billing.webp', alt: 'Billing and invoice management in BDT' },
    ],
  },
  {
    id: 'space-ghosts',
    name: 'Space Ghosts',
    subtitle: 'Space Ghost',
    kind: '3D Web · Education',
    year: '2026',
    featured: true,
    status: 'Live',
    repo: 'https://github.com/Team-Relic-Watchers/space-ghost',
    live: 'https://space-ghosts.vercel.app',
    links: [
      { label: 'Live App', href: 'https://space-ghosts.vercel.app' },
      { label: 'Demo Video', href: 'https://youtu.be/Xkt4cdaI0KE' },
    ],
    description:
      'An immersive learning platform for NASA\'s abandoned space robots and rovers — fully in English and বাংলা, running entirely in the browser.',
    long:
      'Space Ghosts turns the stories of 17 NASA spacecraft into a journey. Children travel back through time, meet the machines left behind on the Moon, Mars and in deep space, and learn what really happened to each one — by reading, listening, playing and exploring. Built with React 19, TypeScript and Three.js, with no backend, no login and no tracking. The 3D Ranger 7 mission is rebuilt from real NASA data: LOLA DEM elevation, LRO WAC colour, and the actual sub-solar position on 31 July 1964.',
    stack: ['React 19', 'TypeScript', 'Three.js', 'i18next', 'Web Speech API'],
    highlights: [
      '17 NASA spacecraft with 119 bilingual stories',
      'Real NASA terrain, colour and sun position in 3D',
      'English + বাংলা with 245 UI strings per locale',
      'Microsoft TTS narration with a no-gibberish guarantee',
      '170 quiz questions and a per-machine puzzle corner',
    ],
    shots: [
      { src: '/projects/sg-ghosts.webp', alt: 'Space Ghosts campaign map showing all 17 NASA spacecraft' },
      { src: '/projects/sg-home.webp', alt: 'Space Ghosts home screen with the Pandastein character' },
      { src: '/projects/sg-puzzle.webp', alt: 'Puzzle corner for rebuilding a spacecraft jigsaw' },
      { src: '/projects/sg-ranger7.webp', alt: 'Ranger 7 3D mission explorer' },
    ],
  },
  {
    id: 'scm',
    name: 'Smart Contact Manager',
    subtitle: 'SCM 2.0',
    kind: 'Full-Stack Web',
    year: '2024',
    featured: false,
    status: 'Shipped',
    repo: 'https://github.com/mdtareqhasan/scm2.0',
    description:
      'Cloud-based contact management built with Spring Boot and Tailwind CSS — photo uploads, social links, search and secure auth.',
    long:
      'A modern contact management application with email signup and verification links, Google and GitHub social login via OAuth2, contact photo uploads to AWS/Cloudinary, email sending with attachments, Excel export, search, pagination and favourites.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'Tailwind CSS', 'OAuth2', 'AWS'],
    highlights: [
      'OAuth2 social login — Google & GitHub',
      'Contact photo uploads via AWS / Cloudinary',
      'Email with attachments, Excel export, search & pagination',
    ],
  },
  {
    id: 'seat-allocation',
    name: 'CoU Bus Seat Allocation',
    kind: 'Team Project',
    year: '2025',
    featured: false,
    status: 'Shipped',
    repo: 'https://github.com/mdtareqhasan/CoU-BUS-Seat-Allocation',
    links: [
      { label: 'Team Repo', href: 'https://github.com/mdtareqhasan/CoU-Bus-Seat-Allocation-System-Group-04-' },
    ],
    description:
      'Group project automating campus bus seat assignment with a Java Spring Boot service and a dedicated Flutter client.',
    long:
      'Built as a four-member team project, this system handles seat reservation logic for campus bus routes, exposing a Spring Boot API consumed by a Flutter application for students to claim and manage their seats.',
    stack: ['Java', 'Spring Boot', 'Flutter', 'MySQL'],
    highlights: ['Seat reservation & assignment logic', 'Group of 4 collaboration', 'Flutter + Spring Boot stack'],
  },
  {
    id: 'gemini-security-labs',
    name: 'Gemini Security Labs',
    kind: 'Agent Security',
    year: '2026',
    featured: false,
    status: 'Practice',
    repo: 'https://github.com/mdtareqhasan/gemini-security-labs',
    links: [
      { label: 'Personal Fork', href: 'https://github.com/mdtareqhasan/gemini-security-labs-for-myself' },
    ],
    description:
      'Agent security practice lab — hands-on labs for probing prompt injection, tool misuse and agentic failure modes.',
    long:
      'A structured practice environment for agent security. Each lab isolates a distinct class of agent failure — prompt injection, tool misuse, and other autonomous-agent failure modes — and works through the exploitation and mitigation for each.',
    stack: ['Python', 'Agents', 'LLM Security', 'Docker'],
    highlights: ['Prompt injection & tool misuse labs', 'Isolated agent failure modes', 'Exploit and mitigation walkthroughs'],
  },
  {
    id: 'crud-cicd',
    name: 'CRUD App · CI/CD',
    kind: 'DevOps',
    year: '2025',
    featured: false,
    status: 'Shipped',
    repo: 'https://github.com/mdtareqhasan/crud-app-cicd',
    description:
      'Full-stack CRUD application wired end-to-end with a GitHub Actions CI/CD pipeline for automated build and deployment.',
    long:
      'A full-stack CRUD application with a complete CI/CD pipeline on GitHub Actions — automated builds, quality gates and deployment steps defined declaratively in the workflow.',
    stack: ['Java', 'Spring Boot', 'GitHub Actions', 'Docker'],
    highlights: ['Automated build & deploy pipeline', 'Declarative GitHub Actions workflows'],
  },
  {
    id: 'dsa-bootcamp',
    name: 'DSA Bootcamp — Java',
    kind: 'Learning',
    year: '2025',
    featured: false,
    status: 'Ongoing',
    repo: 'https://github.com/mdtareqhasan/DSA-Bootcamp-Java',
    description:
      'Code samples, assignments and notes from a Java data structures & algorithms plus interview-preparation bootcamp.',
    long:
      'Ongoing study notes and solutions from the WeMakeDevs Java DSA and interview preparation bootcamp — covering core data structures, algorithmic patterns and interview problem solving.',
    stack: ['Java', 'Algorithms', 'Data Structures'],
    highlights: ['Core DSA patterns and solutions', 'Interview preparation notes', 'Daily practice habit'],
  },
  {
    id: 'neetcode',
    name: 'NeetCode Submissions',
    kind: 'Practice',
    year: '2025',
    featured: false,
    status: 'Ongoing',
    repo: 'https://github.com/mdtareqhasan/neetcode-submissions',
    description:
      'My NeetCode.io problem submissions — structured, repeated problem-solving across the full curated question set.',
    long:
      'A running collection of NeetCode.io solutions, used as the daily practice backbone behind consistent DSA and interview readiness.',
    stack: ['Java', 'Algorithms'],
    highlights: ['Curated DSA question set', 'Consistent daily submissions'],
  },
  {
    id: 'poridhi-lab',
    name: 'Poridhi Labs',
    kind: 'Learning',
    year: '2025',
    featured: false,
    status: 'Ongoing',
    repo: 'https://github.com/mdtareqhasan/poridhi-lab',
    links: [{ label: 'GitHub Actions Lab', href: 'https://github.com/mdtareqhasan/github-actions-lab' }],
    description:
      'All labs from Poridhi.io — hands-on community labs covering backend, DevOps and tooling fundamentals.',
    long:
      'A consolidated repository of every Poridhi.io lab I have worked through, spanning backend services, GitHub Actions and DevOps tooling.',
    stack: ['Java', 'Docker', 'GitHub Actions'],
    highlights: ['Backend & DevOps labs', 'GitHub Actions practice'],
  },
]

export const experience = [
  {
    role: 'Backend Developer',
    org: 'Independent / Academic Projects',
    period: '2024 — Present',
    current: true,
    points: [
      'Designed and shipped a live production transport platform serving students, teachers and staff at Comilla University.',
      'Built secure REST APIs with Java 21, Spring Boot 3, Spring Security, JPA/Hibernate and Bean Validation.',
      'Owned the full deployment path — Docker, Docker Compose, Nginx reverse proxy, TLS and a Linux VPS.',
      'Designed JWT + role-based access covering student, teacher, admin and super-admin tiers with phone OTP verification.',
      'Managed PostgreSQL 16 with Flyway migrations and built an OpenAPI-documented backend for mobile and web clients.',
      'Integrated Cloudinary media handling, BulkSMSBD OTP delivery, SMTP email and Google sign-in.',
    ],
  },
  {
    role: 'AI & Security Engineering',
    org: 'Self-Directed Projects',
    period: '2025 — Present',
    current: true,
    points: [
      'Built an agent security practice lab probing prompt injection, tool misuse and autonomous-agent failure modes.',
      'Worked on model integration across Groq LLM and Google Gemini for assistant features in production apps.',
      'Built explainable demand forecasting and rule-based anomaly detection for a live fuel-supply decision platform.',
    ],
  },
  {
    role: 'Platform & Reliability Engineering',
    org: 'Fuel Supply Intelligence',
    period: '2026 — Present',
    current: true,
    points: [
      'Shipped an operator console over the official BUP Fuel Supply Simulator — Java 25, Spring Boot 3.5, React 18 and PostgreSQL 16.',
      'Designed a guarded write path: revalidate on approval, persist the idempotency key before any POST, then reconcile against simulator state.',
      'Added a circuit breaker with separate read and write channels, bounded retries and an SSE refresh path with a REST polling fallback.',
      'Instrumented the stack with Prometheus and Grafana — 8 alert rules as code, each paired with a runbook.',
      'Deployed a 6-service Docker Compose stack to a VPS behind Nginx with HTTPS on loopback-only ports.',
    ],
  },
  {
    role: 'Frontend & 3D Web',
    org: 'Team Relic Watchers',
    period: '2026 — Present',
    current: true,
    points: [
      'Contributed to Space Ghosts, an immersive learning platform for NASA\'s abandoned spacecraft, live at space-ghosts.vercel.app.',
      'Built features on a React 19 + TypeScript + Three.js stack running entirely in the browser with no backend.',
      'Worked on bilingual English/বাংলা narration, 3D mission scenes and the interactive learning-game layer.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    org: 'Comilla University',
    period: '2023 — 2027',
    running: true,
    detail: 'CGPA 3.54 / 4.00',
    note: 'Currently running. Coursework spans algorithms, systems, databases and software engineering fundamentals.',
  },
]

export const achievements = [
  {
    title: 'Shipped a live production system',
    detail:
      'Deployed CoU Bus Tracker on a VPS with Docker, Nginx, PostgreSQL and HTTPS — running for real users, not a demo.',
  },
  {
    title: 'HackFusion 2026 — Participant',
    detail: 'Leading University, Sylhet. Competed in a multi-team national hackathon.',
  },
  {
    title: 'System Design notes',
    detail:
      'Written notes covering scalability, the CAP theorem, microservices and distributed systems fundamentals.',
  },
  {
    title: 'Daily DSA practice',
    detail:
      'Actively practising DSA and system design daily across NeetCode and a dedicated Java interview bootcamp.',
  },
]

export const timeline = [
  { year: '2023', event: 'Started B.Sc. CSE at Comilla University' },
  { year: '2024', event: 'Built Smart Contact Manager — first full-stack Spring Boot app' },
  { year: '2025', event: 'Medicare HMS — full-stack hospital platform with AI assistant' },
  { year: '2025', event: 'CoU Bus Tracker shipped to production on a VPS' },
  { year: '2025', event: 'Started DSA & System Design bootcamp' },
  { year: '2026', event: 'Fuel Supply Intelligence — operator console for a fuel network, live on VPS' },
  { year: '2026', event: 'Space Ghosts — 3D NASA learning platform, live on Vercel' },
  { year: '2026', event: 'HackFusion 2026 — Participant, Leading University' },
]

export const marqueeItems = [
  'Java 21',
  'Spring Boot 3',
  'PostgreSQL',
  'Docker',
  'Nginx',
  'Kubernetes-ready',
  'MySQL',
  'Flyway',
  'JWT',
  'OAuth2',
  'Redis',
  'REST APIs',
  'Flutter',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'AWS',
  'Linux',
  'Maven',
  'Microservices',
  'System Design',
  'DSA',
]

export const nav = [
  { id: 'about', label: 'About', cmd: 'cat about.md' },
  { id: 'skills', label: 'Skills', cmd: 'ls ./skills' },
  { id: 'projects', label: 'Projects', cmd: 'ls ./projects' },
  { id: 'experience', label: 'Experience', cmd: 'cat experience.md' },
  { id: 'contact', label: 'Contact', cmd: './contact.sh' },
]
