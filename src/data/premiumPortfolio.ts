export type Metric = {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  decimals?: number;
};

export type Philosophy = {
  title: string;
  desc: string;
  signal: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  impact: string;
  achievements: string[];
  stack: string[];
};

export type ProjectVisual = 'karuna' | 'makanify' | 'vista' | 'pawrpose' | 'yuktimed';

export type ProjectCaseStudy = {
  title: string;
  slug: string;
  category: string;
  theme: string;
  visual: ProjectVisual;
  link: string;
  github?: string;
  intro: string;
  problem: string;
  solution: string;
  architecture: string[];
  optimizations: string[];
  impact: string[];
  metrics: Metric[];
  stack: string[];
  accent: string;
};

export const personal = {
  name: 'Sahil Khatri',
  shortName: 'Sahil',
  role: 'Senior Flutter Developer',
  location: 'Ahmedabad, India',
  email: 'sahilkhatri312@gmail.com',
  phone: '+91 9106955993',
  github: 'https://github.com/SahilK0312',
  linkedin: 'https://www.linkedin.com/in/sahil-khatri-b545971b7/',
  resume: '/Sahil_Khatri_Flutter_Developer_Resume.txt',
};

export const loaderMarquee = [
  'Senior Flutter Developer',
  'Mobile Engineer',
  'Real-Time Systems',
  'Flutter Architect',
];

export const heroTitles = [
  'Senior Flutter Developer',
  'Mobile Engineer',
  'Real-Time Systems Specialist',
  'Flutter Architecture Lead',
];

export const heroMetrics: Metric[] = [
  { value: 3.5, suffix: '+', label: 'Years Experience', detail: 'Flutter and mobile systems', decimals: 1 },
  { value: 12, suffix: '+', label: 'Mobile Apps', detail: 'Production builds shipped' },
  { value: 50, suffix: 'k+', label: 'Users Impacted', detail: 'Across live platforms' },
  { value: 75, suffix: '%', label: 'Optimization', detail: 'Performance uplift delivered' },
  { value: 8, suffix: '+', label: 'Clients Served', detail: 'Startup and business teams' },
];

export const aboutSignals = [
  'Flutter architecture',
  'Firebase and REST integrations',
  'Realtime streaming and Socket workflows',
  'AI-assisted delivery',
];

export const philosophy: Philosophy[] = [
  {
    title: 'Performance First',
    desc: 'Every interaction is treated like a frame-budget problem: fast startup, controlled rebuilds, thoughtful caching, and measured UI responsiveness.',
    signal: '60 FPS intent',
  },
  {
    title: 'Clean Architecture',
    desc: 'Feature layers, predictable state, repository boundaries, and testable flows keep large Flutter apps readable after launch.',
    signal: 'Riverpod / GetX',
  },
  {
    title: 'Scalable Systems',
    desc: 'Mobile, API, database, and admin workflows are planned together so the app can grow without fragile rewrites.',
    signal: 'API-first delivery',
  },
  {
    title: 'Real-Time Experiences',
    desc: 'Live streaming, chat, queues, status sync, notifications, and event-driven updates designed for low-latency product moments.',
    signal: 'Sockets / Agora',
  },
  {
    title: 'Production Reliability',
    desc: 'Crash-sensitive code paths, offline fallback thinking, release checks, and post-launch fixes are part of the engineering rhythm.',
    signal: 'Release mindset',
  },
  {
    title: 'AI-Accelerated Development',
    desc: 'AI tools are used to compress research, architecture review, boilerplate, and debugging while preserving senior engineering judgment.',
    signal: 'Human-led AI',
  },
];

export const experience: ExperienceItem[] = [
  {
    company: 'CodnestX Tech Dynamics',
    role: 'Senior Flutter Developer',
    period: 'Mar 2025 - Present',
    impact: 'Leading performance-minded Flutter delivery for wellness, streaming, and business platforms.',
    achievements: [
      'Improved app performance by up to 75% through rebuild control, API flow cleanup, and responsive UI optimization.',
      'Integrated complex REST APIs, live streaming modules, and production-ready mobile workflows.',
      'Guided architecture decisions across mobile features, data models, and release readiness.',
    ],
    stack: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'Agora SDK', 'Riverpod'],
  },
  {
    company: 'Ingenious Minds Lab',
    role: 'Flutter Developer',
    period: 'Sep 2022 - Mar 2025',
    impact: 'Built mobile apps, CRM flows, dashboards, video modules, auth systems, and production integrations.',
    achievements: [
      'Delivered real-estate, entertainment, and enterprise mobile products with responsive cross-platform UX.',
      'Built social login, push notification, video feed, and API-heavy workflows for live users.',
      'Optimized screen lifecycles and data handling for smoother production behavior.',
    ],
    stack: ['Flutter', 'Riverpod', 'GetX', 'WebSockets', 'Firebase', 'REST APIs'],
  },
  {
    company: 'Technource',
    role: 'Flutter Developer Trainee',
    period: 'Jul 2022 - Sep 2022',
    impact: 'Built foundational production habits across logistics, ecommerce, Firebase, and responsive mobile UI.',
    achievements: [
      'Developed and maintained Flutter modules for WearHouse, Farm2Biz, and business mobile workflows.',
      'Gained hands-on experience with GetX, Firebase integration, API wiring, and mobile debugging.',
      'Built responsive UI systems while learning delivery discipline inside active product teams.',
    ],
    stack: ['Flutter', 'Dart', 'GetX', 'Firebase', 'REST APIs'],
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    title: 'Karuna Care',
    slug: 'karuna-care',
    category: 'Animal Welfare',
    theme: 'Live streaming donation system for real-time seva and transparent support workflows.',
    visual: 'karuna',
    link: 'https://play.google.com/store/apps/details?id=com.karuna.app',
    github: 'https://github.com/SahilK0312',
    intro: 'A live seva platform combining streaming, donation intent, and trust-building product flows.',
    problem: 'NGO and shelter experiences need credibility, realtime engagement, and frictionless contribution journeys.',
    solution: 'Built a Flutter-first mobile experience with live indicators, donation pulses, Firebase-backed event state, and streaming-ready UI patterns.',
    architecture: ['Feature-first Flutter modules', 'Firebase event sync', 'Agora-ready live session layer', 'Role-aware donation journeys'],
    optimizations: ['Reduced rebuild pressure around live widgets', 'Separated donation state from media state', 'Designed lightweight realtime feedback loops'],
    impact: ['Transparent donor experience', 'Live engagement moments', 'Mobile-first trust and contribution flow'],
    metrics: [
      { value: 1, suffix: 'x', label: 'Live Stream Core', detail: 'Realtime session UX' },
      { value: 24, suffix: '/7', label: 'Donation Ready', detail: 'Always-on contribution entry' },
      { value: 75, suffix: '%', label: 'UX Focus', detail: 'Fewer blocking actions' },
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Agora SDK', 'REST APIs'],
    accent: '#5eead4',
  },
  {
    title: 'Makanify CRM',
    slug: 'makanify-crm',
    category: 'Real Estate CRM',
    theme: 'Broker and builder workflows for leads, dashboards, analytics, and offline-first thinking.',
    visual: 'makanify',
    link: 'https://play.google.com/store/apps/details?id=com.makanify.makanifyApp',
    intro: 'A mobile CRM designed for fast lead handling, broker operations, and real-estate business visibility.',
    problem: 'Real-estate teams need structured lead movement, site visit context, follow-up discipline, and quick mobile dashboards.',
    solution: 'Created CRM flows with lead stages, operational dashboards, campaign logic, and admin-ready data patterns.',
    architecture: ['Role-aware workflow screens', 'Repository-led API access', 'Dashboard data grouping', 'Offline-first state planning'],
    optimizations: ['Cached heavy lead views', 'Reduced repeated network calls', 'Smoothed chart rendering and list virtualization'],
    impact: ['Clearer broker workflows', 'Better lead visibility', 'Faster sales follow-up rhythm'],
    metrics: [
      { value: 12, suffix: '+', label: 'CRM Modules', detail: 'Leads, tasks, reports' },
      { value: 30, suffix: '%', label: 'Faster Flow', detail: 'Reduced repeated steps' },
      { value: 4, suffix: 'x', label: 'Role Coverage', detail: 'Broker to admin views' },
    ],
    stack: ['Flutter', 'Node.js', 'MongoDB', 'REST APIs', 'SQLite'],
    accent: '#22d3ee',
  },
  {
    title: 'Vista Reels',
    slug: 'vista-reels',
    category: 'Video Social',
    theme: 'High-performance reels, video discovery, realtime chat, and social interaction loops.',
    visual: 'vista',
    link: 'https://play.google.com/store/apps/details?id=com.vistareels.app',
    intro: 'A short-video discovery product built around fluid playback, realtime chat, and social gestures.',
    problem: 'Video feeds can quickly become heavy, janky, and memory-sensitive when controllers and realtime state are not managed carefully.',
    solution: 'Implemented a reels-style Flutter feed with current, next, and previous media handling plus WebSocket-based interaction state.',
    architecture: ['Riverpod feature state', 'Video controller lifecycle control', 'WebSocket chat layer', 'Feed preloading strategy'],
    optimizations: ['Disposed inactive controllers aggressively', 'Preloaded adjacent feed items', 'Separated chat updates from video playback state'],
    impact: ['Smoother reels experience', 'Realtime social layer', 'Better media resource control'],
    metrics: [
      { value: 60, suffix: 'fps', label: 'Motion Target', detail: 'Playback interaction goal' },
      { value: 3, suffix: 'up', label: 'Preload Window', detail: 'Current, next, previous' },
      { value: 1, suffix: 's', label: 'Realtime Chat', detail: 'Socket event feedback' },
    ],
    stack: ['Flutter', 'Riverpod', 'WebSockets', 'HLS Streaming', 'Node.js'],
    accent: '#a78bfa',
  },
  {
    title: 'Pawrpose',
    slug: 'pawrpose',
    category: 'AI Pet Care',
    theme: 'AI-assisted care, emotion analysis, smart recommendations, and routine intelligence.',
    visual: 'pawrpose',
    link: 'https://play.google.com/store/apps/details?id=com.pawrpose.app',
    intro: 'An AI-powered mobile care experience for pet emotion insights, journaling, and recommendations.',
    problem: 'Care routines become fragmented without context, signals, reminders, and interpretable recommendations.',
    solution: 'Built emotion-oriented cards, routine tracking flows, Firebase sync, and AI-styled insight surfaces in Flutter.',
    architecture: ['Emotion insight modules', 'Firebase data sync', 'Recommendation cards', 'Care history timeline'],
    optimizations: ['Lightweight insight rendering', 'Cached routine summaries', 'Separated capture flow from analysis result flow'],
    impact: ['Smarter care context', 'Personalized recommendations', 'More engaging daily routine tracking'],
    metrics: [
      { value: 5, suffix: 'k+', label: 'User Intent', detail: 'Care engagement target' },
      { value: 4, suffix: 'x', label: 'Emotion States', detail: 'Insight card system' },
      { value: 2, suffix: 'min', label: 'Fast Logging', detail: 'Routine capture goal' },
    ],
    stack: ['Flutter', 'Firebase', 'AI/ML', 'Supabase', 'REST APIs'],
    accent: '#f472b6',
  },
  {
    title: 'Yuktimed',
    slug: 'yuktimed',
    category: 'Healthcare Enterprise',
    theme: 'Dynamic healthcare workflows, forms, analytics, and enterprise-grade mobile architecture.',
    visual: 'yuktimed',
    link: 'https://play.google.com/store/apps/details?id=com.app.yuktimed',
    intro: 'A healthcare platform focused on structured data capture, role-based flows, and reliable mobile productivity.',
    problem: 'Healthcare and pharma operations need dynamic forms, secure data movement, and clear role-specific workflows.',
    solution: 'Built production-ready Flutter workflows with form transitions, API-backed records, and enterprise data structure.',
    architecture: ['Clean Architecture modules', 'Dynamic form renderer', 'REST API repositories', 'Role-led workflow navigation'],
    optimizations: ['Reduced form transition friction', 'Optimized list and detail loads', 'Built predictable error and loading states'],
    impact: ['Production healthcare workflows', 'Cleaner data capture', 'Mobile-first operational clarity'],
    metrics: [
      { value: 20, suffix: '+', label: 'Form States', detail: 'Dynamic data capture' },
      { value: 99, suffix: '%', label: 'Workflow Care', detail: 'Reliability mindset' },
      { value: 1, suffix: 'x', label: 'Enterprise Core', detail: 'Role-based architecture' },
    ],
    stack: ['Flutter', 'Clean Architecture', 'REST APIs', 'MongoDB', 'React'],
    accent: '#60a5fa',
  },
];

export const techStack = [
  'Flutter',
  'Dart',
  'Firebase',
  'Riverpod',
  'GetX',
  'Supabase',
  'Node.js',
  'MongoDB',
  'REST APIs',
  'WebSockets',
  'Agora SDK',
  'HLS Streaming',
  'TypeScript',
  'React',
];

export const aiWorkflow = [
  {
    tool: 'Cursor',
    role: 'Feature scaffolding, refactors, and implementation speed with human review.',
  },
  {
    tool: 'ChatGPT',
    role: 'Architecture thinking, debugging paths, edge-case review, and planning.',
  },
  {
    tool: 'Antigravity',
    role: 'Agent-style iteration for complex engineering tasks and product flows.',
  },
  {
    tool: 'Windsurf',
    role: 'Fast codebase navigation, UI iteration, and assisted implementation.',
  },
];

export const trustIndicators = [
  'Production Flutter apps',
  'Realtime systems',
  'CRM and admin platforms',
  'Video and streaming UX',
  'Firebase and backend integration',
  'AI-assisted delivery',
];
