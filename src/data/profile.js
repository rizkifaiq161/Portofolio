// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO CONTENT LIVES HERE.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Rizki Faiq Akbar',
  firstName: 'Rizki',
  initials: 'RF',
  role: 'Web Developer',
  location: 'Jakarta Utara, Indonesia',
  timezone: 'Asia/Jakarta',
  status: 'Open to freelance & collaborations',
  email: 'rizkifaiq960@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rizki-faiq-akbar/',
  github: 'https://github.com/rizkifaiq161',
  photo: '/me.jpg',

  intro:
    'Information Systems student at Universitas Indonesia and web developer at PT Rizki Mitra Gemilang. I came to code from design and content, so I build pages that look considered and say what they need to.',

  statement: [
    { t: 'I build websites the way I used to plan content: ' },
    { t: 'start with the reader', em: true },
    { t: ', decide what they need to see first, then make every section earn its place. Design, copy and code — ' },
    { t: 'one person, one vision', em: true },
    { t: '.' },
  ],

  services: [
    { title: 'Company websites', text: 'Fast, hand-coded sites with real product pages, galleries and WhatsApp-ready contact.' },
    { title: 'Web apps & backends', text: 'Dashboards, REST APIs and the testing, monitoring and deploys that keep them running.' },
    { title: 'UI design & content', text: 'Figma prototypes, visual identity and content plans — from app flows to a posting calendar.' },
  ],
}

// Short facts under the hero
export const facts = [
  { value: '1st', label: 'Gemastik XVII 2024, ICT Business Development' },
  { value: '3 yrs', label: 'at PT Rizki Mitra Gemilang' },
  { value: '8', label: 'awards & medals' },
  { value: '6', label: 'certifications' },
]

// Tech & skills, grouped
export const skills = [
  { group: 'Build', items: ['HTML', 'CSS', 'JavaScript', 'Vue', 'Vue Router', 'Nuxt', 'Tailwind CSS', 'Vite', 'Git'] },
  { group: 'Data & deploy', items: ['Node.js', 'Leaflet', 'Chart.js', 'GitHub Actions', 'Vercel', 'Cloudflare Workers'] },
  { group: 'Data', items: ['Python', 'Excel', 'Data entry', 'Gemini API'] },
  { group: 'Design & content', items: ['Figma', 'UI/UX design', 'Prototyping', 'Digital Media', 'Content Creator', 'Social Media Marketing'] },
  { group: 'Backend & DevOps', items: ['Java', 'Spring Boot', 'JUnit', 'k6', 'Docker', 'GitLab CI/CD', 'AWS EC2', 'Prometheus', 'Grafana'] },
  { group: 'Also worked with', items: ['Keycloak', 'Odoo'] },
]

// ── PROJECTS ─────────────────────────────────────────────────
export const projects = [
  {
    slug: 'rmg',
    title: 'Rizki Mitra Gemilang',
    kind: 'Company website',
    role: 'Design & development',
    year: '2026',
    url: 'rizkimitragemilang.com',
    summary: 'Container sales, rental and modification — North Jakarta.',
    description:
      'Rebuilt the company site from WordPress into a hand-coded Nuxt site. A photo slider hero, a catalog of five container types, an ISO size table with a comparison diagram, a four-step order process, a 16-photo gallery, client logos, an FAQ, and pre-filled WhatsApp quote buttons throughout.',
    highlights: ['5 product lines', '16-photo gallery', 'WhatsApp quote flow'],
    stack: ['Nuxt', 'Vue', 'Tailwind CSS', 'Cloudflare Workers'],
    variant: 'container',
    accent: '#2F5189',
    image: '/projects/rmg.webp',
    live: false,
    links: { live: 'https://rizkimitragemilang.com/', code: '' },
  },
  {
    slug: 'karhutla',
    title: 'KarhutlaTracker',
    kind: 'Web app · Top 5, Web In Action 2026',
    role: 'Team KarhutlaOps',
    year: '2026',
    url: 'karhutla-tracker.vercel.app',
    summary: "Indonesia's fire hotspots, monitored from orbit — Top 5 of 198 teams at MIA 2026.",
    description:
      'A public dashboard that turns satellite heat detections into maps, trends and warnings anyone can read — with a weekly report card for 38 provinces and hotspot density per 1,000 km² so big and small provinces compare fairly. A Node.js pipeline on GitHub Actions pulls NASA FIRMS data every 3 hours. Google Gemini writes the daily national and per-province summaries, but every number is computed by the system: each summary is auto-checked for the correct hotspot count and falls back to a template if it fails.',
    highlights: ['Top 5 of 198 teams', '38 provinces', 'Fact-checked AI summaries'],
    stack: ['Vue 3', 'Vite', 'Vue Router', 'Tailwind CSS v4', 'Leaflet', 'Chart.js', 'Node.js', 'GitHub Actions', 'Gemini', 'Vercel'],
    variant: 'map',
    accent: '#E2541C',
    image: '/projects/karhutla.webp',
    live: false,
    links: { live: 'https://karhutla-tracker.vercel.app/', code: '' },
  },
  {
    slug: 'simbg',
    title: 'SIMBG Kitchen & Menu',
    kind: 'Full-stack · Group project, Universitas Indonesia',
    role: 'Full-stack developer, group A07',
    year: '2026',
    url: 'https://frontend-one-ebon-bg9u93422j.vercel.app/login?redirect=%2F',
    summary: 'Kitchen and menu management for a free nutritious meals program — built end to end.',
    description:
      'The Kitchen and Menu module of SIMBG, an information system for a free nutritious meals program, built for the Enterprise Application Architecture and Programming (APAP) course. I built both the frontend (dashboard, ingredient catalogue, recipes, cycle menus and monthly cost statistics) and the REST APIs in Spring Boot for ingredients, recipes and per-school cycle menus, secured with JWT and integrated with the school, inventory and auth services. Load tests with k6 and JVM thread dumps traced a latency bottleneck to database connection-pool contention. The platform is monitored with Prometheus and Grafana on AWS EC2 and deployed with Docker and GitLab CI/CD.',
    highlights: ['99% test coverage', 'Load-tested to 60 VUs', 'CI/CD to AWS EC2'],
    stack: ['Java', 'Spring Boot', 'JUnit', 'k6', 'Docker', 'GitLab CI/CD', 'AWS EC2', 'Prometheus', 'Grafana'],
    variant: 'api',
    accent: '#2E7D5B',
    image: '/projects/simbg.webp',
    live: false,
    links: { live: 'https://frontend-one-ebon-bg9u93422j.vercel.app/login?redirect=%2F', code: '' },
  },
  {
    slug: 'portfolio',
    title: 'This portfolio',
    kind: 'Personal site',
    role: 'Design & development',
    year: '2026',
    url: 'rizkifaiq.dev',
    summary: 'An editorial portfolio, built from one data file.',
    description:
      'Designed and built from scratch in Vue 3 and Vite: an editorial type system, stacking project cards, scroll-triggered motion, a live Jakarta clock, and light and dark themes. Every word on the page comes from a single data file.',
    highlights: ['Vue 3 components', 'Light & dark', 'Data-driven'],
    stack: ['Vue 3', 'Vite', 'CSS'],
    variant: 'paper',
    accent: '#141414',
    image: '',
    live: false,
    links: { live: '', code: 'https://github.com/rizkifaiq161' },
  },
]

// ── EXPERIENCE ───────────────────────────────────────────────
export const experience = [
  { role: 'Web Developer', org: 'PT Rizki Mitra Gemilang', type: 'Internship', mode: 'On-site', place: 'Jakarta', s: [2026, 1], e: null, note: 'Rebuilt the company website from WordPress into a hand-coded Nuxt site, now live at rizkimitragemilang.com.' },
  { role: 'Data Entry Specialist', org: 'PT Rizki Mitra Gemilang', type: 'Full-time', s: [2024, 1], e: null },
  { role: 'Coordinator, Brand Ambassador', org: 'Center Hub of Aspiring Individuals (CHAI Indonesia)', type: 'Full-time', mode: 'Remote', place: 'Indonesia', s: [2024, 9], e: null },
  { role: 'Designer', org: 'PT Cahaya Bumi Mentari', type: 'Internship', mode: 'Remote', place: 'Depok, Jawa Barat', s: [2024, 7], e: [2024, 11] },
  { role: 'Documentation Staff — Journey of Asean', org: 'Universitas Indonesia, Faculty of Humanities', type: 'Seasonal', mode: 'On-site', s: [2024, 3], e: [2024, 5] },
  { role: 'Documentation Staff — Kenduri Teater Asean', org: 'Universitas Indonesia, Faculty of Humanities', type: 'Seasonal', mode: 'On-site', s: [2023, 12], e: [2024, 1], note: 'Produced the teaser video.' },
  { role: 'Novo Club — Digital Campaign Troops', org: 'ParagonCorp', type: 'Program', s: [2023, 1], e: [2023, 8], note: 'Won Best Group Project.' },
  { role: 'Volunteer', org: 'Jakarta Mengabdi', place: 'Jakarta Selatan', s: [2023, 3], e: [2023, 8] },
  { role: 'Volunteer', org: 'Campaign for Good', s: [2023, 2], e: [2023, 4] },
  { role: 'Dnc', org: 'Open House Fasilkom UI', place: 'Pancoran Mas, Jawa Barat', s: [2022, 11], e: [2023, 1] },
  { role: 'Member', org: 'GDSC', s: [2022, 10], e: [2022, 12] },
]

export const education = {
  degree: "Bachelor's degree, Information Systems",
  school: 'Universitas Indonesia',
}

// ── AWARDS & CERTIFICATES ───────────────────────────────────
export const awards = [
  { title: '1st Place, ICT Business Development', event: 'Gemastik XVII 2024', by: 'Ministry of Research, Technology and Higher Education', date: 'Sep 2024', featured: true },
  { title: 'Top 5 of 198 Teams, Web In Action', event: 'Multimedia In Action (MIA) 2026 — national UI/UX & web development competition', by: 'Multimedia UPN Veteran Jakarta', date: 'Nov 2026' },
  { title: 'Best Group Project', event: 'Novo Club — Digital Campaign Troops', by: 'ParagonCorp', date: 'Aug 2023' },
  { title: 'Top 30 Best Scientific Paper', event: 'Karya Tulis Terbaik', by: 'Pemuda Indonesia Center', date: 'Dec 2021' },
  { title: '1st Place, Mathematics', event: 'Jakarta Utara level', by: 'Kompetisi Sains Madrasah', date: 'Sep 2021' },
  { title: 'Gold Medal, Mathematics', event: 'National level', by: 'Insight Olimpiade', date: 'Aug 2021' },
  { title: 'Silver Medal, Mathematics', event: 'National level', by: 'Olimpiade Nasional', date: 'Aug 2021' },
  { title: 'Bronze Medal, Biology', event: 'National level', by: 'Olimpiade Nasional', date: 'Aug 2021' },
]

export const certificates = [
  { title: 'Fundamental Excel', by: 'Coding Studio', date: 'Apr 2026', id: 'QQPLI2VIUC' },
  { title: 'Fundamental Python', by: 'Coding Studio', date: 'Nov 2024' },
  { title: 'Novo Club', by: 'ParagonCorp', date: 'Aug 2023' },
  { title: 'The Fundamentals of Digital Marketing', by: 'Google Digital Garage', date: 'Jun 2023' },
  { title: 'Intro to Digital Marketing', by: 'RevoU', date: 'Jun 2023' },
  { title: 'Asean Data Science Explorers', by: 'ASEAN Foundation', date: 'May 2023' },
]

// ── DESIGN WORK (Figma) ─────────────────────────────────────
export const designs = [
  {
    slug: 'smartcare',
    title: 'SmartCare Portal',
    context: 'Customer Relationship Management — final project',
    client: 'PT PLN (Persero) UP3 Pondok Kopi',
    year: '2026',
    platform: 'Web + mobile',
    summary: 'Outage reporting and field-crew coordination, from customer to control room.',
    description:
      'A CRM concept covering seven use cases. Customers report and track outages in a mobile app, field officers receive and close work orders (SPK), and staff run a web portal with geo-clustered route scheduling, a ticket coordination board, CC 123 escalation, an SLA compliance dashboard and crew analytics.',
    stats: ['7 use cases', '16 mobile screens', '9 web screens'],
    tools: ['Figma', 'Prototyping', 'Components'],
    accent: '#0B4A7A',
    image: '/designs/smartcare.webp',
    figma: 'https://www.figma.com/design/Vh17jU5psU5jteTBcXQy9d/TK-CRM?node-id=15-60',
  },
  {
    slug: 'skinsmart',
    title: 'SkinSmart',
    context: 'Digital Product Management — final project',
    client: '',
    year: '2025',
    platform: 'Mobile app',
    summary: 'A skincare companion that reads the ingredient list for you.',
    description:
      'A high-fidelity mobile prototype refined over three iterations: a personal skin profile, face scan, product scanning with an ingredient breakdown matched to your skin concerns, personalised product recommendations, a wishlist, and chat consultations and appointments with dermatologists.',
    stats: ['3 design iterations', 'Hi-fi prototype', 'Component library'],
    tools: ['Figma', 'Prototyping', 'Iterative design'],
    accent: '#A9714F',
    image: '/designs/skinsmart.webp',
    figma: 'https://www.figma.com/design/yvjcRIRzZsh2jp0Zl5vzNP/PPD-TK2?node-id=0-1',
  },
]
