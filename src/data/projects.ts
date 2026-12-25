export type ProjectCategory =
  | 'Web App'
  | 'Mobile'
  | 'AI'
  | 'E-commerce'
  | '3D Web'
  | 'Web';

export type DeviceType = 'phone' | 'browser' | 'workflow';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  tagline: string;
  outcomeMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  techStack: string[];
  deviceType: DeviceType;
  previewImage: string;
  // Swap demoVideo in public/demos/ anytime
  demoVideo?: string;
  liveUrl: string;
}

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Web App',
  'Mobile',
  'AI',
  'E-commerce',
  '3D Web',
  'Web',
] as const;

export const projects: Project[] = [
  {
    id: 'nova-saas-dashboard',
    title: 'Nova SaaS Dashboard',
    category: 'Web App',
    year: '2026',
    featured: true,
    tagline:
      'Multi-view SaaS analytics workspace with revenue telemetry, customer pipelines, and live orders.',
    outcomeMetric: 'Web App · 2026',
    summary:
      'Full-featured dark-mode SaaS dashboard uniting revenue overviews, traffic sources, order tables, project boards, and customer messaging in one fast workspace.',
    challenge:
      'SaaS teams often juggle disconnected spreadsheets and slow reporting views just to inspect revenue trends, active customer accounts, and recent orders.',
    solution:
      'Engineered an interactive multi-view web application with real-time Chart.js visualizations, collapsible sidebar navigation, and instant state switching across Analytics, Projects, Customers, and Messages.',
    deliverables: [
      'Revenue Overview & Traffic Source Charts',
      'Dashboard, Analytics, Projects & Customers Views',
      'Recent Orders, Top Products & Activity Feed',
      'Responsive Dark-Mode Collapsible Workspace',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    deviceType: 'browser',
    previewImage: '/projects/project-1.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/Nova Saas Dashboard.html',
  },
  {
    id: 'fintech-mobile-app',
    title: 'Fintech Mobile App',
    category: 'Mobile',
    year: '2026',
    featured: false,
    tagline:
      'Fintex mobile banking experience with virtual card controls, spend limits, and instant transfers.',
    outcomeMetric: 'Mobile · 2026',
    summary:
      'Thumb-friendly mobile wallet and card management app with Send, Request, and Top-Up flows, weekly spend breakdowns, and instant card limit controls.',
    challenge:
      'Legacy banking apps bury everyday actions like freezing a card, adjusting spend caps, or checking weekly category outflows behind slow multi-page forms.',
    solution:
      'Built a clean mobile-first fintech interface pairing one-tap transfer actions with interactive weekly analytics, category budgets, and real-time card security toggles.',
    deliverables: [
      'Send, Request & Top-Up Quick Action Flows',
      'Weekly Spend & Category Breakdown Charts',
      'Virtual Card Controls & Limit Preferences',
      'Live Recent Activity Feed & Notifications',
    ],
    techStack: ['React Native', 'Node.js', 'TypeScript', 'REST APIs'],
    deviceType: 'phone',
    previewImage: '/projects/project-2.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/Fintech Mobile app.html',
  },
  {
    id: 'ai-business-assistant',
    title: 'AI Business Assistant',
    category: 'AI',
    year: '2026',
    featured: false,
    tagline:
      'Banger AI executive assistant surfacing churn signals, deal velocity, and automated reports.',
    outcomeMetric: 'AI · 2026',
    summary:
      'AI-powered operations assistant combining conversational command threads, churn-signal alerts, automation metrics, and on-demand executive reporting.',
    challenge:
      'Founders and ops teams lose hours mining CRM exports and support queues to spot churn risk or compile weekly performance summaries.',
    solution:
      'Architected a RAG-driven assistant workspace featuring dedicated Assistant, Reports, and Insights views that turn raw account signals into immediate operational briefs.',
    deliverables: [
      'Conversational AI Business Copilot',
      'Churn Signal & Deal Velocity Insights',
      'Automated Executive Report Generation',
      'Context-Aware RAG Knowledge Retrieval',
    ],
    techStack: ['GPT-4', 'LangChain', 'RAG', 'TypeScript'],
    deviceType: 'workflow',
    previewImage: '/projects/project-3.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/business ai.html',
  },
  {
    id: 'commerce-platform',
    title: 'Commerce Platform',
    category: 'E-commerce',
    year: '2025',
    featured: false,
    tagline:
      'ShopEase multi-category storefront with instant search, wishlist state, and slide-out cart.',
    outcomeMetric: 'E-commerce · 2025',
    summary:
      'High-conversion e-commerce storefront featuring live catalog search, deal and category tabs, wishlist tracking, and a responsive slide-over cart drawer.',
    challenge:
      'Heavy storefront templates slow down catalog filtering on mobile connections and introduce friction right before checkout.',
    solution:
      'Built a fast full-stack commerce architecture with instant All / On Sale / New Arrivals / Top Rated filtering, persistent wishlist badges, and Stripe-ready checkout routing.',
    deliverables: [
      'Instant Product Search & Category Filters',
      'Slide-Over Cart Drawer & Live Totals',
      'Wishlist & Customer Account Controls',
      'Stripe & PostgreSQL Order Pipeline',
    ],
    techStack: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    deviceType: 'browser',
    previewImage: '/projects/project-4.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/Ecommerce website.html',
  },
  {
    id: '3d-product-showcase',
    title: '3D Product Showcase',
    category: '3D Web',
    year: '2025',
    featured: false,
    tagline:
      'AURA ONE sculptural audio hardware launch page with finish selector and pre-order flow.',
    outcomeMetric: '3D Web · 2025',
    summary:
      'Immersive 3D product launch experience built for flagship hardware, featuring tactile finish switching, scroll-choreographed sections, and direct pre-order CTAs.',
    challenge:
      'Consumer hardware launches need to communicate industrial craft and material finishes interactively without hurting mobile frame rates.',
    solution:
      'Combined GPU-composited GSAP scroll transitions with an interactive five-finish hardware showcase and streamlined pre-order conversion path.',
    deliverables: [
      'Interactive 3D Product Presentation',
      'Five-Finish Hardware Colorway Selector',
      'Scroll-Choreographed Launch Storytelling',
      'Optimized Pre-Order Checkout Trigger',
    ],
    techStack: ['React Three Fiber', 'GSAP', 'Three.js', 'WebGL'],
    deviceType: 'browser',
    previewImage: '/projects/project-5.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/aura 3d portfolio.html',
  },
  {
    id: 'portfolio-platform',
    title: 'Portfolio Platform',
    category: 'Web',
    year: '2025',
    featured: false,
    tagline:
      'Editorial designer & developer portfolio showcasing curated case studies and studio capabilities.',
    outcomeMetric: 'Web · 2025',
    summary:
      'Clean, high-contrast personal studio platform pairing bold editorial typography with structured project showcases, capability breakdowns, and direct contact conversion.',
    challenge:
      'Independent creators and design engineers need a fast, memorable web presence that proves visual craft rather than hiding behind generic templates.',
    solution:
      'Crafted a responsive Next.js and Framer Motion portfolio architecture with crisp typographic rhythm, focused selected-work cards, and effortless navigation.',
    deliverables: [
      'Editorial Hero & Typographic System',
      'Curated Selected Work Index',
      'Studio Capabilities & Bio Section',
      'Mobile-First Responsive Build',
    ],
    techStack: ['Next.js', 'Framer Motion', 'TypeScript', 'Tailwind CSS'],
    deviceType: 'browser',
    previewImage: '/projects/project-6.jpg',
    // Swap demoVideo in public/demos/ anytime
    demoVideo: undefined,
    liveUrl: '/demos/portfolio arav mehta.html',
  },
];
