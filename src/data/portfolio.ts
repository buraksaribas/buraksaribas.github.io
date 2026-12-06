export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  accentColor: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  points: string[];
}

export interface CapabilityGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Burak Sarıbaş',
  role: 'Software Engineer',
  location: 'Istanbul, Turkey',
  email: 'buraksaribas@yahoo.com',
  github: 'https://github.com/buraksaribas',
  linkedin: 'https://linkedin.com/in/burak-saribas',
  resumeUrl: './Burak_Saribas_CV.html',
  headline: 'Building reliable software with clarity and restraint.',
  subheadline:
    'Software Engineer focused on designing clean architectures across web applications, browser tooling, and interactive systems.',
};

export const PROJECTS: Project[] = [
  {
    id: 'rossi-hotel',
    index: '01',
    title: 'Rossi Hotel Platform',
    category: 'Production Web Application',
    year: '2025',
    summary:
      'A multilingual production web platform with custom CMS management, authentication, relational database integration, and automated transactional email workflows.',
    highlights: [
      'Multilingual routing and custom content management workflow',
      'Supabase relational database & authentication architecture',
      'Transactional email pipelines with Resend & SEO-focused SSR',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Resend'],
    liveUrl: 'https://rossiotel.com',
    accentColor: '#7dd3fc',
  },
  {
    id: 'todo-mark',
    index: '02',
    title: 'Todo Mark',
    category: 'Published Firefox Extension',
    year: '2025',
    summary:
      'A lightweight productivity extension published on Mozilla Add-ons for capturing, organizing, and tracking web URLs as actionable tasks.',
    highlights: [
      'Published and maintained on Mozilla Add-ons store',
      'Persistent browser storage and real-time tab synchronization',
      'Minimal, zero-friction keyboard and popup interface',
    ],
    stack: ['JavaScript', 'WebExtensions API', 'Browser Storage'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/todo-mark/',
    repoUrl: 'https://github.com/buraksaribas/todomark-firefox-extension',
    accentColor: '#6ee7b7',
  },
  {
    id: 'sticky-page-draw',
    index: '03',
    title: 'Sticky Page Draw',
    category: 'Published Firefox Extension',
    year: '2026',
    summary:
      'An interactive browser extension published on Mozilla Add-ons that lets users sketch, highlight, and leave persistent visual annotations directly over live web pages.',
    highlights: [
      'Published on Mozilla Add-ons with direct canvas overlay rendering',
      'Non-intrusive drawing layer synced to page context',
      'Lightweight vanilla JavaScript architecture for instant response',
    ],
    stack: ['JavaScript', 'HTML5 Canvas', 'WebExtensions API'],
    liveUrl: 'https://addons.mozilla.org/en-US/firefox/addon/sticky-page-draw/',
    repoUrl: 'https://github.com/buraksaribas/firefox-sticky-page-draw',
    accentColor: '#c4b5fd',
  },
  {
    id: 'fight-and-survive',
    index: '04',
    title: 'Fight & Survive',
    category: 'Graduation Project · Interactive System',
    year: '2024',
    summary:
      'A multiplayer survival game engineered in Unreal Engine 5 combining C++ core gameplay architecture with Blueprints scripting.',
    highlights: [
      'Core combat mechanics, player interaction, and state synchronization',
      'AI behavior systems designed for dynamic survival encounters',
      'Hybrid C++ and Blueprints architecture for modular iteration',
    ],
    stack: ['Unreal Engine 5', 'C++', 'Blueprints'],
    accentColor: '#fcd34d',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software Engineering Intern',
    organization: 'ID3',
    period: 'Jan 2024 — Jun 2024',
    location: 'Istanbul, Turkey',
    points: [
      'Developed backend features using Java and Spring Boot and implemented frontend UI updates in React for production web applications.',
      'Wrote and optimized SQL queries to improve data retrieval efficiency across core workflows.',
      'Collaborated within Agile/Scrum sprints across planning, code reviews, debugging, and internal technical documentation.',
    ],
  },
  {
    role: 'B.S. in Software Engineering',
    organization: 'Istanbul Topkapı University',
    period: '2020 — 2024',
    location: 'Istanbul, Turkey',
    points: [
      'Graduated with a 3.4 / 4.0 GPA.',
      'Focused on software architecture, data structures, relational databases, and systems engineering.',
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Java', 'SQL', 'C++'],
  },
  {
    label: 'Frameworks & Platforms',
    items: ['React', 'Next.js', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  {
    label: 'Engineering & Tools',
    items: ['REST APIs', 'Git', 'Docker', 'Linux', 'Agile / Scrum', 'Code Reviews'],
  },
];
