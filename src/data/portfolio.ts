export type StationType = 'hq' | 'project' | 'experience' | 'contact';

export interface Station {
  id: string;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  type: StationType;
  position: [number, number, number];
  accent: string;
  year?: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  name: 'Burak Sarıbaş',
  role: 'Software Engineer',
  location: 'Istanbul, Turkey',
  email: 'buraksaribas@yahoo.com',
  github: 'https://github.com/buraksaribas',
  linkedin: 'https://linkedin.com/in/burak-saribas',
  resumeUrl: './Burak_Saribas_CV.html',
};

export const STATIONS: Station[] = [
  {
    id: 'hq',
    code: '00',
    label: 'Origin',
    title: 'Burak Sarıbaş',
    subtitle: 'Software Engineer · Istanbul, TR',
    type: 'hq',
    position: [0, 0, 0],
    accent: '#e2e8f0',
    summary:
      'Software Engineer building reliable web platforms, browser tools, and interactive systems. Explore the grid with WASD, arrow keys, or by clicking the floor.',
    highlights: [
      'B.S. in Software Engineering — Istanbul Topkapı University (GPA 3.4/4.0)',
      'Software Engineering Intern experience at ID3 (Java, Spring Boot, React, SQL)',
      'Shipped production web platform and two published Mozilla Add-ons extensions',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Java', 'Spring Boot', 'PostgreSQL', 'C++'],
  },
  {
    id: 'rossi-hotel',
    code: '01',
    label: 'Rossi Hotel',
    title: 'Rossi Hotel Platform',
    subtitle: 'Production Web Application',
    type: 'project',
    position: [7.5, 0, -5.5],
    accent: '#38bdf8',
    year: '2025',
    summary:
      'A multilingual production hotel platform featuring custom CMS management, authentication, relational database integration, and automated email workflows.',
    highlights: [
      'Multilingual routing with custom CMS content architecture',
      'Supabase relational database & authentication layer',
      'Automated transactional emails with Resend & SEO-oriented SSR',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Resend'],
    liveUrl: 'https://rossiotel.com',
  },
  {
    id: 'todo-mark',
    code: '02',
    label: 'Todo Mark',
    title: 'Todo Mark',
    subtitle: 'Published Firefox Extension',
    type: 'project',
    position: [9.5, 0, 4.5],
    accent: '#34d399',
    year: '2025',
    summary:
      'Published on Mozilla Add-ons — a lightweight browser extension for capturing and managing web URLs as structured tasks directly from active tabs.',
    highlights: [
      'Live on the official Mozilla Add-ons store',
      'Persistent browser storage and real-time tab context updates',
      'Zero-friction minimal interface built for daily workflows',
    ],
    stack: ['JavaScript', 'WebExtensions API', 'Browser Storage'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/todo-mark/',
    repoUrl: 'https://github.com/buraksaribas/todomark-firefox-extension',
  },
  {
    id: 'sticky-page-draw',
    code: '03',
    label: 'Sticky Draw',
    title: 'Sticky Page Draw',
    subtitle: 'Published Firefox Extension',
    type: 'project',
    position: [1.5, 0, 9.5],
    accent: '#a78bfa',
    year: '2026',
    summary:
      'Published on Mozilla Add-ons — an interactive overlay extension that lets users draw, highlight, and leave persistent annotations on live web pages.',
    highlights: [
      'Direct HTML5 Canvas overlay synced to page coordinates',
      'Non-intrusive annotation layer with instant toggle controls',
      'Lightweight vanilla JavaScript implementation',
    ],
    stack: ['JavaScript', 'HTML5 Canvas', 'WebExtensions API'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/sticky-page-draw/',
    repoUrl: 'https://github.com/buraksaribas/firefox-sticky-page-draw',
  },
  {
    id: 'fight-and-survive',
    code: '04',
    label: 'Fight & Survive',
    title: 'Fight & Survive',
    subtitle: 'Graduation Project · Unreal Engine 5',
    type: 'project',
    position: [-8.5, 0, 5.5],
    accent: '#fbbf24',
    year: '2024',
    summary:
      'A multiplayer survival game engineered in Unreal Engine 5 combining C++ core gameplay systems with Blueprints scripting.',
    highlights: [
      'Core combat mechanics, player interaction, and state handling',
      'AI behavior systems designed for dynamic encounters',
      'Hybrid C++ and Blueprints architecture',
    ],
    stack: ['Unreal Engine 5', 'C++', 'Blueprints'],
  },
  {
    id: 'experience',
    code: '05',
    label: 'Experience',
    title: 'Experience & Stack',
    subtitle: 'ID3 Internship · B.S. Software Engineering',
    type: 'experience',
    position: [-8.5, 0, -5.0],
    accent: '#818cf8',
    year: '2020 — 2024',
    summary:
      'Hands-on software engineering internship in Agile/Scrum product teams alongside a Bachelor of Science in Software Engineering.',
    highlights: [
      'ID3 (Jan 2024 – Jun 2024): Contributed to Java/Spring Boot services and React interfaces via assigned tasks, minor features, and bug fixes',
      'Wrote and tested SQL queries; participated in Agile sprints, code reviews, debugging, and internal technical documentation',
      'Istanbul Topkapı University — B.S. Software Engineering (2024, GPA 3.4/4.0)',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'SQL', 'Docker', 'Git', 'Linux'],
  },
  {
    id: 'contact',
    code: '06',
    label: 'Signal',
    title: 'Contact & Links',
    subtitle: 'Open to Software Engineering Roles',
    type: 'contact',
    position: [-0.5, 0, -9.5],
    accent: '#2dd4bf',
    summary:
      'Looking for software engineering opportunities where clean architecture, ownership, and continuous learning matter. Reach out directly below.',
    highlights: [
      'Email: buraksaribas@yahoo.com',
      'Location: Istanbul, Turkey (Open to on-site, hybrid, or remote)',
      'Languages: Turkish (Native), English (Intermediate B1/B2)',
    ],
  },
];

export interface DataShard {
  id: string;
  position: [number, number, number];
}

export const DATA_SHARDS: DataShard[] = [
  { id: 's1', position: [3.8, 0.55, -2.8] },
  { id: 's2', position: [5.5, 0.55, 2.2] },
  { id: 's3', position: [5.2, 0.55, 7.2] },
  { id: 's4', position: [-3.5, 0.55, 7.0] },
  { id: 's5', position: [-5.0, 0.55, 1.5] },
  { id: 's6', position: [-4.5, 0.55, -3.0] },
  { id: 's7', position: [-4.2, 0.55, -7.2] },
  { id: 's8', position: [3.5, 0.55, -7.4] },
];
