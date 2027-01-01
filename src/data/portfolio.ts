export type StationType = 'hq' | 'project' | 'experience' | 'contact';

export interface StationLink {
  label: string;
  url: string;
}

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
  liveLabel?: string;
  repoUrl?: string;
  extraLinks?: StationLink[];
}

export const PROFILE = {
  name: 'Burak Sarıbaş',
  role: 'Software Engineer',
  location: 'Istanbul, Turkey',
  email: 'buraksaribas@yahoo.com',
  github: 'https://github.com/buraksaribas',
  linkedin: 'https://linkedin.com/in/burak-saribas',
  resumeUrl: './Burak_Saribas_CV.pdf',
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
      'Software Engineer building production web platforms, cross-platform developer tools, browser extensions, and interactive systems. Explore the grid with WASD, arrow keys, or by clicking the floor.',
    highlights: [
      'B.S. in Software Engineering — Istanbul Topkapı University (GPA 3.4/4.0)',
      'Software Engineering Intern experience at ID3 (Java, Spring Boot, React, SQL)',
      'Published Fovea across VS Code Marketplace, Obsidian Themes & Mozilla Add-ons',
      'Shipped Rossi Hotel production platform and two Desktop + Android Firefox extensions',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Java', 'Spring Boot', 'PostgreSQL', 'C++'],
  },
  {
    id: 'fovea',
    code: '01',
    label: 'Fovea',
    title: 'Fovea Colorscheme',
    subtitle: 'Published Ecosystem · VS Code, Obsidian & Firefox',
    type: 'project',
    position: [7.6, 0, -6.2],
    accent: '#d8a05e',
    year: '2026 — 2027',
    summary:
      'Optically calibrated, anti-halation colorscheme ecosystem (Dusk & Paper) designed for myopia, astigmatism, and long coding sessions — generated from a single JSON palette by a zero-dependency Node.js pipeline.',
    highlights: [
      'Single-source-of-truth Node.js generator compiling 9+ ports with automated WCAG contrast verification',
      'Published officially on VS Code Marketplace, Obsidian Community Themes, and Mozilla Add-ons',
      'Includes ports for VS Code, Obsidian, Firefox, Neovim (Lua), Windows Terminal, Windows 10/11, tmux & Bash/fzf',
    ],
    stack: ['Node.js', 'JavaScript', 'CSS', 'Lua', 'WCAG Contrast', 'WebExtensions'],
    liveUrl: 'https://marketplace.visualstudio.com/items?itemName=burksribs.fovea-theme',
    liveLabel: 'VS Code Marketplace',
    repoUrl: 'https://github.com/buraksaribas/fovea',
    extraLinks: [
      { label: 'Obsidian Theme', url: 'https://community.obsidian.md/themes/fovea' },
      { label: 'Firefox Add-on', url: 'https://addons.mozilla.org/en-US/firefox/addon/fovea/' },
    ],
  },
  {
    id: 'rossi-hotel',
    code: '02',
    label: 'Rossi Hotel',
    title: 'Rossi Hotel Platform',
    subtitle: 'Production Web Application',
    type: 'project',
    position: [10.0, 0, 1.8],
    accent: '#38bdf8',
    year: '2025 — 2026',
    summary:
      'A bilingual (TR/EN) production hotel platform featuring custom CMS management, Supabase authentication and relational database integration, automated email workflows, and multi-layer API security.',
    highlights: [
      'Bilingual TR/EN routing with custom CMS content architecture and SEO-focused SSR',
      'Supabase relational database & auth layer paired with automated Resend transactional emails',
      'Hardened contact & newsletter APIs with Vercel BotID anti-spam, Web Analytics & Speed Insights',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Resend', 'Vercel BotID'],
    liveUrl: 'https://rossiotel.com',
  },
  {
    id: 'todo-mark',
    code: '03',
    label: 'Todo Mark',
    title: 'Todo Mark',
    subtitle: 'Published Firefox Extension · Desktop & Android',
    type: 'project',
    position: [5.4, 0, 8.6],
    accent: '#34d399',
    year: '2025 — 2027',
    summary:
      'Published on Mozilla Add-ons (v1.3) — a compact, offline-ready Firefox Desktop & Android popup utility for saving tabs, managing URL tasks, tagging, and syncing across devices.',
    highlights: [
      'Live on Mozilla Add-ons with full Firefox Desktop & Firefox for Android compatibility',
      'Real-time Firefox theme adaptation, pinning, #tag filtering, toolbar badge count & batch tab open',
      'Firefox Sync + local storage toggle, drag/touch reorder, inline editing & JSON backup import/export',
    ],
    stack: ['JavaScript', 'WebExtensions API', 'Manifest V3', 'Firefox Sync'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/todo-mark/',
    liveLabel: 'Firefox Add-ons',
    repoUrl: 'https://github.com/buraksaribas/todomark-firefox-extension',
  },
  {
    id: 'sticky-page-draw',
    code: '04',
    label: 'Sticky Draw',
    title: 'Sticky Page Draw',
    subtitle: 'Published Firefox Extension · Desktop & Android',
    type: 'project',
    position: [-3.8, 0, 9.4],
    accent: '#a78bfa',
    year: '2026 — 2027',
    summary:
      'Published on Mozilla Add-ons (v1.2) — a scroll-locked web page & PDF annotation canvas with a Shadow DOM floating dock, vector shapes, screenshot export, and live Firefox theme sync.',
    highlights: [
      'Built-in PDF.js annotator for direct & local PDFs alongside scroll-locked web page annotations',
      'Pen, highlighter, shapes, text notes, numbered step badges, redact boxes & PNG screenshot export',
      'HiDPI PointerEvent drawing, live Firefox theme sync, Android support & privacy-first injection',
    ],
    stack: ['JavaScript', 'HTML5 Canvas', 'PDF.js', 'Shadow DOM', 'WebExtensions API'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/sticky-page-draw/',
    liveLabel: 'Firefox Add-ons',
    repoUrl: 'https://github.com/buraksaribas/firefox-sticky-page-draw',
  },
  {
    id: 'fight-and-survive',
    code: '05',
    label: 'Fight & Survive',
    title: 'Fight & Survive',
    subtitle: 'Graduation Project · Unreal Engine 5',
    type: 'project',
    position: [-9.8, 0, 3.4],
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
    code: '06',
    label: 'Experience',
    title: 'Experience & Stack',
    subtitle: 'ID3 Internship · B.S. Software Engineering',
    type: 'experience',
    position: [-8.4, 0, -5.6],
    accent: '#818cf8',
    year: '2020 — 2024',
    summary:
      'Hands-on software engineering internship in Agile/Scrum product teams alongside a Bachelor of Science in Software Engineering.',
    highlights: [
      'ID3 (Jan 2024 – Jun 2024): Contributed to Java/Spring Boot services and React interfaces via assigned tasks, minor features, and bug fixes',
      'Wrote and tested SQL queries; participated in Agile sprints, code reviews, debugging, and internal technical documentation',
      'Istanbul Topkapı University — B.S. Software Engineering (2024, GPA 3.4/4.0)',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Node.js', 'SQL', 'Docker', 'Git', 'Linux'],
  },
  {
    id: 'contact',
    code: '07',
    label: 'Signal',
    title: 'Contact & Links',
    subtitle: 'Open to Software Engineering Roles',
    type: 'contact',
    position: [-0.6, 0, -9.8],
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
  { id: 's1', position: [3.9, 0.55, -3.1] },
  { id: 's2', position: [6.2, 0.55, -1.8] },
  { id: 's3', position: [5.6, 0.55, 4.4] },
  { id: 's4', position: [0.8, 0.55, 7.6] },
  { id: 's5', position: [-5.4, 0.55, 5.2] },
  { id: 's6', position: [-6.0, 0.55, -1.1] },
  { id: 's7', position: [-4.2, 0.55, -6.4] },
  { id: 's8', position: [3.5, 0.55, -7.4] },
];
