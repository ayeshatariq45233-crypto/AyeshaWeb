export interface HeroStat {
  value: string;
  label: string;
  context: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  engagement: string;
}

export type SkillCategory =
  | 'All'
  | 'WordPress Core'
  | 'WooCommerce & PHP'
  | 'Frontend & UI'
  | 'Performance & DevOps';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  proficiency: number;
  detail: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Custom Theme'
  | 'WooCommerce'
  | 'Corporate & SaaS'
  | 'Speed Optimization';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  region: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  outcomes: { label: string; value: string }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface CredentialItem {
  type: 'Education' | 'Certification';
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
  region: string;
  outcome: string;
}

export interface PricingTier {
  id: string;
  name: string;
  idealFor: string;
  startingAt: string;
  timeline: string;
  features: string[];
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const DEVELOPER_PROFILE = {
  name: 'Ayesha Tariq',
  title: 'WordPress & Web Developer',
  email: 'ayeshatariq45233@gmail.com',
  phone: '+923045208762',
  linkedin: 'linkedin.com/in/ayeshatariq233',
  linkedinHandle: '/ayeshatariq233',
  location: 'Remote Worldwide · Overlap with UK, EU, UAE & US EST',
  portraitUrl: '/src/assets/images/hero_ayesha_natural_dslr_1796705242486.jpg',
  portraitAlt:
    'Ayesha Tariq in a natural DSLR studio portrait wearing a royal plum layered hijab, seated at her silver WordPress laptop',
  headline: 'WordPress & Web Developer',
  subheadline:
    'Building Modern Websites · Turning Ideas Into Reality. WordPress & Web Developer with 4+ years of experience building, customizing, and maintaining responsive websites.',
};

export const HERO_STATS: HeroStat[] = [
  {
    value: '4+ Years',
    label: 'WordPress Experience',
    context: 'Custom themes, Elementor Pro & PHP',
  },
  {
    value: '100+ Projects',
    label: 'Completed Launches',
    context: 'International & boutique client builds',
  },
  {
    value: '96 / 100',
    label: 'Avg. PageSpeed Score',
    context: 'Mobile & desktop Core Web Vitals',
  },
  {
    value: 'On-Time',
    label: 'Client-Focused Delivery',
    context: 'Dedicated staging & support SLA',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Custom WordPress Themes & FSE',
    summary:
      'Clean, pixel-accurate themes built from scratch using native Gutenberg blocks, Full Site Editing, or ACF Pro flexible content — never heavy multipurpose templates.',
    deliverables: [
      'Figma-to-WordPress custom theme architecture',
      'Reusable ACF Pro & native React block libraries',
      'WCAG AA accessible semantic markup',
    ],
    engagement: 'Custom Website Build',
  },
  {
    index: '02',
    title: 'WooCommerce Store Architecture',
    summary:
      'High-converting e-commerce storefronts engineered for clean checkout flows, multi-currency pricing, custom subscriptions, and reliable ERP/CRM sync.',
    deliverables: [
      'Bespoke product, cart & friction-free checkout flows',
      'Stripe, PayPal & regional payment gateway hooks',
      'High-Performance Order Storage (HPOS) optimization',
    ],
    engagement: 'WooCommerce Flagship Store',
  },
  {
    index: '03',
    title: 'Core Web Vitals & Speed Audits',
    summary:
      'Deep surgical optimization eliminating render-blocking scripts, bloated page builders, and slow database queries to achieve consistent green Core Web Vitals.',
    deliverables: [
      'LCP, INP & CLS remediation under 1.2s',
      'Redis object caching, Cloudflare & asset pruning',
      'Clean query profiling & autoload table cleanup',
    ],
    engagement: 'Monthly Care & Speed Retainer',
  },
  {
    index: '04',
    title: 'Custom Plugins, APIs & Headless WP',
    summary:
      'Modular WordPress plugins, custom post types, and REST/WPGraphQL integrations connecting WordPress to HubSpot, booking engines, or Next.js frontends.',
    deliverables: [
      'Object-oriented PHP 8.2+ custom plugin builds',
      'REST API & webhook synchronization',
      'Headless WordPress + React / Next.js decoupling',
    ],
    engagement: 'Custom Website Build',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Custom Theme & Block Development',
    category: 'WordPress Core',
    proficiency: 98,
    detail: 'Underscores, theme.json, FSE & custom Gutenberg blocks',
  },
  {
    name: 'ACF Pro & Custom Post Types',
    category: 'WordPress Core',
    proficiency: 97,
    detail: 'Structured editorial modeling & clean client admin UX',
  },
  {
    name: 'Elementor Pro & Oxygen Architecture',
    category: 'WordPress Core',
    proficiency: 95,
    detail: 'Lean container builds, custom widgets & global design tokens',
  },
  {
    name: 'WooCommerce Hooks & Checkout',
    category: 'WooCommerce & PHP',
    proficiency: 96,
    detail: 'HPOS, Subscriptions, custom shipping & tax rules',
  },
  {
    name: 'PHP 8.2+ & MySQL Optimization',
    category: 'WooCommerce & PHP',
    proficiency: 92,
    detail: 'OOP plugins, WP_Query tuning, nonces & sanitization',
  },
  {
    name: 'WordPress REST API & WPGraphQL',
    category: 'WooCommerce & PHP',
    proficiency: 90,
    detail: 'Third-party CRM/ERP sync & headless endpoints',
  },
  {
    name: 'HTML5, CSS3 & Tailwind CSS',
    category: 'Frontend & UI',
    proficiency: 97,
    detail: 'Responsive grid systems, fluid typography & micro-motion',
  },
  {
    name: 'JavaScript (ES6+), React & TypeScript',
    category: 'Frontend & UI',
    proficiency: 91,
    detail: 'Custom block editor UI, AJAX filtering & interactive UX',
  },
  {
    name: 'Figma to Pixel-Accurate Code',
    category: 'Frontend & UI',
    proficiency: 96,
    detail: 'Design system translation with WCAG AA contrast compliance',
  },
  {
    name: 'Core Web Vitals & Caching Stack',
    category: 'Performance & DevOps',
    proficiency: 95,
    detail: 'WP Rocket, LiteSpeed, Redis, Cloudflare APO & WebP/AVIF',
  },
  {
    name: 'Security Hardening & Malware Recovery',
    category: 'Performance & DevOps',
    proficiency: 93,
    detail: 'CSP headers, least-privilege roles, Wordfence & staging QA',
  },
  {
    name: 'Git, WP-CLI & CI/CD Staging',
    category: 'Performance & DevOps',
    proficiency: 90,
    detail: 'Zero-downtime deployments across Kinsta, WP Engine & Cloudways',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2023 — Present',
    role: 'Senior WordPress & WooCommerce Developer',
    company: 'Independent International Consultancy',
    location: 'Remote (UK, US, EU & UAE Clients)',
    summary:
      'Lead full-lifecycle WordPress engineering for boutique luxury brands, B2B SaaS firms, and multi-currency WooCommerce stores.',
    highlights: [
      'Delivered 20+ custom WordPress and WooCommerce builds averaging 95+ mobile PageSpeed scores.',
      'Re-architected legacy Elementor sites into lean Gutenberg/ACF systems, cutting page weight by 58%.',
      'Built custom WooCommerce checkout workflows and HubSpot REST API integrations for recurring-revenue clients.',
    ],
  },
  {
    period: '2021 — 2023',
    role: 'WordPress Developer',
    company: 'Digital Craft Studio',
    location: 'Hybrid / International Agency Team',
    summary:
      'Partnered with UI/UX designers and SEO strategists to ship custom WordPress themes, multilingual sites, and high-traffic editorial portals.',
    highlights: [
      'Translated 25+ Figma design systems into modular ACF Pro & custom theme architectures with zero template bloat.',
      'Implemented WPML and Polylang multi-region setups with automated hreflang and schema.org structured data.',
      'Maintained 99.98% uptime across managed client hosting environments using staging pipelines and automated backups.',
    ],
  },
  {
    period: '2019 — 2021',
    role: 'Junior Web & WordPress Developer',
    company: 'WebPulse Solutions',
    location: 'Full-Time',
    summary:
      'Developed responsive corporate websites, WooCommerce storefronts, and custom CSS/JavaScript enhancements for SMB clients.',
    highlights: [
      'Built child themes, custom post types, and dynamic archive filters using PHP, jQuery/Vanilla JS, and Sass.',
      'Conducted technical SEO audits, image compression workflows, and database cleanups to improve organic rankings.',
      'Trained non-technical client marketing teams to publish confidently via custom WordPress editorial dashboards.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurelia-atelier',
    title: 'Aurelia Fine Jewellery Flagship',
    client: 'Aurelia Bespoke Atelier',
    region: 'London, United Kingdom',
    year: '2025',
    category: 'Custom Theme',
    image: '/src/assets/images/project_luxury_atelier_1796702445929.jpg',
    imageAlt: 'Aurelia Fine Jewellery custom WordPress website displayed on a minimalist studio monitor',
    headlineMetric: '0.9s LCP · +42% Consultation Bookings',
    summary:
      'Bespoke WordPress FSE and ACF Pro editorial storefront showcasing handcrafted fine jewellery with private consultation booking.',
    challenge:
      'The brand’s previous page-builder site suffered from 4.8-second mobile load times and rigid gallery templates that muted high-resolution product photography.',
    architecture:
      'Engineered a custom theme.json design system with native Gutenberg lookbook blocks, adaptive AVIF imagery, and a custom Calendly/CRM consultation endpoint.',
    stack: ['Custom Theme', 'ACF Pro', 'Gutenberg FSE', 'PHP 8.2', 'Cloudflare APO'],
    outcomes: [
      { label: 'Mobile PageSpeed', value: '98 / 100' },
      { label: 'Largest Contentful Paint', value: '0.9s' },
      { label: 'Consultation Conversion', value: '+42%' },
    ],
  },
  {
    id: 'botanica-lumina',
    title: 'Botanica Lumina Skincare Store',
    client: 'Botanica Lumina Ltd.',
    region: 'Manchester & Dublin',
    year: '2025',
    category: 'WooCommerce',
    image: '/src/assets/images/project_woocommerce_beauty_1796702445949.jpg',
    imageAlt: 'Botanica Lumina WooCommerce botanical skincare storefront shown on a dark laptop',
    headlineMetric: '+36% Checkout Completion · Multi-Currency',
    summary:
      'High-converting WooCommerce flagship featuring skin-regime bundle builders, subscription refills, and GBP/EUR multi-currency checkout.',
    challenge:
      'High cart abandonment on mobile caused by a multi-page checkout, heavy cart fragments AJAX calls, and slow variation switching.',
    architecture:
      'Implemented WooCommerce HPOS, custom single-page drawer checkout with Apple Pay / Stripe Express, and bespoke PHP discount logic for 3-step skincare bundles.',
    stack: ['WooCommerce HPOS', 'Stripe Express', 'Custom PHP', 'Redis Cache', 'Tailwind CSS'],
    outcomes: [
      { label: 'Checkout Completion', value: '+36%' },
      { label: 'Average Order Value', value: '+24%' },
      { label: 'Cart Load Latency', value: '320ms' },
    ],
  },
  {
    id: 'stratix-analytics',
    title: 'Stratix B2B SaaS Platform',
    client: 'Stratix Enterprise Analytics',
    region: 'New York & Toronto',
    year: '2024',
    category: 'Corporate & SaaS',
    image: '/src/assets/images/project_fintech_saas_1796702447649.jpg',
    imageAlt: 'Stratix B2B SaaS corporate WordPress platform displayed on an ultrawide monitor',
    headlineMetric: '99 / 100 SEO · HubSpot Bi-Directional Sync',
    summary:
      'Enterprise WordPress marketing architecture featuring interactive ROI calculators, gated whitepapers, and real-time HubSpot lead routing.',
    challenge:
      'Marketing teams needed to launch regional landing pages rapidly without developer bottlenecks while keeping strict brand consistency and SOC2-friendly security.',
    architecture:
      'Created a locked-token custom block library of 18 editorial components, strict CSP security headers, and a custom REST webhook bridge to HubSpot CRM.',
    stack: ['WordPress Multisite', 'Custom Blocks', 'HubSpot REST API', 'TypeScript', 'Kinsta'],
    outcomes: [
      { label: 'Inbound Demo Leads', value: '+64%' },
      { label: 'Lighthouse Performance', value: '97 / 100' },
      { label: 'Page Launch Time', value: '-75%' },
    ],
  },
  {
    id: 'elara-reserves',
    title: 'Elara Luxury Wellness Retreats',
    client: 'Elara Hospitality Group',
    region: 'Dubai & Mediterranean',
    year: '2024',
    category: 'Custom Theme',
    image: '/src/assets/images/project_wellness_retreat_1796702447177.jpg',
    imageAlt: 'Elara Luxury Wellness Retreats booking website displayed on laptop and tablet',
    headlineMetric: 'WPML Bilingual · Direct PMS Booking Sync',
    summary:
      'Bilingual English/Arabic luxury hospitality portal with live suite availability queries and direct zero-commission retreat reservations.',
    challenge:
      'Third-party OTA portals eroded margins; the client needed an editorial web presence that inspired direct bookings across desktop and tablet.',
    architecture:
      'Built an RTL-ready custom WordPress theme with WPML, custom booking availability caching via WordPress Transients, and dynamic itinerary PDF generation.',
    stack: ['Custom Theme', 'WPML RTL', 'PMS REST API', 'ACF Pro', 'LiteSpeed Enterprise'],
    outcomes: [
      { label: 'Direct Bookings Share', value: '+51%' },
      { label: 'Mobile CLS Score', value: '0.00' },
      { label: 'Organic Traffic (6 mo)', value: '+88%' },
    ],
  },
  {
    id: 'astraea-headless',
    title: 'Astraea Digital — Headless Editorial',
    client: 'Astraea Creative Collective',
    region: 'Berlin & Amsterdam',
    year: '2024',
    category: 'Speed Optimization',
    image: '/src/assets/images/project_creative_agency_1796702447059.jpg',
    imageAlt: 'Astraea Digital headless WordPress agency showcase displayed on a studio monitor',
    headlineMetric: '0.6s TTFB · Decoupled WPGraphQL Stack',
    summary:
      'Headless WordPress CMS paired with an edge-cached React frontend for an international design collective publishing rich case studies.',
    challenge:
      'The agency’s existing portfolio lagged under heavy video case studies and needed instant page transitions with familiar WordPress editorial workflows.',
    architecture:
      'Configured WordPress as a structured headless CMS using WPGraphQL, ACF Flexible Content, and on-demand ISR webhooks for instant editorial publishing.',
    stack: ['Headless WordPress', 'WPGraphQL', 'React', 'Edge CDN', 'ACF Pro'],
    outcomes: [
      { label: 'Time to First Byte', value: '180ms' },
      { label: 'PageSpeed Desktop', value: '100 / 100' },
      { label: 'Bundle Reduction', value: '-68%' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Technical Audit',
    duration: 'Days 1–3',
    description:
      'Review brand goals, existing site bottlenecks, SEO equity, and third-party integrations to finalize a zero-surprise technical specification.',
  },
  {
    step: '02',
    title: 'System & Content Architecture',
    duration: 'Days 4–7',
    description:
      'Map custom post types, ACF field schemas, block patterns, and WooCommerce tax/shipping logic before writing a single line of theme code.',
  },
  {
    step: '03',
    title: 'Custom Build on Private Staging',
    duration: 'Weeks 2–4',
    description:
      'Develop clean, modular PHP 8 and responsive frontend code on a live private staging URL where you can review progress asynchronously.',
  },
  {
    step: '04',
    title: 'QA, Core Web Vitals & Hardening',
    duration: 'Week 5',
    description:
      'Cross-browser testing, WCAG AA accessibility checks, PageSpeed optimization, security headers, and automated backup verification.',
  },
  {
    step: '05',
    title: 'Zero-Downtime Launch & Handover',
    duration: 'Launch & Beyond',
    description:
      'DNS cutover, 301 redirect verification, recorded Loom training videos for your team, plus optional ongoing maintenance retainers.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    type: 'Education',
    title: 'B.S. in Software Engineering / Computer Science',
    institution: 'Accredited University Computer Science Program',
    period: '2015 — 2019',
    detail:
      'Core coursework in web engineering, relational database design, algorithms, human-computer interaction, and software security.',
  },
  {
    type: 'Certification',
    title: 'WordPress Block & Full Site Editing Architecture',
    institution: 'Learn WordPress / Automattic Developer Track',
    period: '2024',
    detail:
      'Validated mastery of theme.json design tokens, custom Gutenberg blocks, and modern PHP 8+ theme patterns.',
  },
  {
    type: 'Certification',
    title: 'WooCommerce High-Performance Store Engineering',
    institution: 'WooCommerce Developer Specialist Curriculum',
    period: '2023',
    detail:
      'HPOS database schema, secure checkout extensibility, subscription lifecycle hooks, and PCI-aligned payment integrations.',
  },
  {
    type: 'Certification',
    title: 'Google Core Web Vitals & Technical SEO',
    institution: 'Google Digital Garage & Web.dev Performance Track',
    period: '2023',
    detail:
      'Critical rendering path optimization, INP responsiveness tuning, structured Schema.org JSON-LD, and crawl budget efficiency.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Our previous agency left us with an Elementor site taking nearly five seconds to load. Ayesha rebuilt our entire lookbook in custom Gutenberg blocks; our mobile PageSpeed jumped to 98 and bespoke consultation bookings rose 42% in the first quarter.',
    name: 'Claire Vance',
    role: 'Founder & Creative Director',
    organization: 'Aurelia Bespoke Atelier',
    region: 'London, UK',
    outcome: 'Before: 4.8s LCP · After: 0.9s LCP & +42% bookings',
  },
  {
    quote:
      'Ayesha understands both the engineering and commercial side of WooCommerce. She eliminated cart lag, built our custom 3-step skincare bundle logic cleanly in PHP, and helped lift checkout completion by 36% ahead of our peak holiday launch.',
    name: 'Daniel Brennan',
    role: 'Head of E-Commerce',
    organization: 'Botanica Lumina Ltd.',
    region: 'Manchester, UK',
    outcome: 'Before: High mobile drop-off · After: +36% checkout completion',
  },
  {
    quote:
      'Working across time zones felt effortless. Ayesha delivered a rock-solid WordPress block system tied directly into our HubSpot pipeline, enabling our marketing team to ship localized campaign pages in hours instead of waiting a week for dev support.',
    name: 'Nadia Al-Mansoor',
    role: 'VP of Digital Growth',
    organization: 'Elara Hospitality Group',
    region: 'Dubai, UAE',
    outcome: 'Before: Agency-dependent pages · After: +51% direct bookings',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'Custom Website Build',
    name: 'Custom WordPress Build',
    idealFor: 'Consultancies, B2B brands & luxury service businesses',
    startingAt: '$1,800',
    timeline: '3–4 Weeks',
    features: [
      'Custom Gutenberg / ACF Pro theme from your Figma or brand kit',
      'Up to 10 bespoke editorial templates & reusable block library',
      'Technical SEO schema, analytics & CRM form integration',
      '90+ PageSpeed mobile benchmark & security hardening',
      'Recorded team training & 30-day post-launch warranty',
    ],
  },
  {
    id: 'WooCommerce Flagship Store',
    name: 'WooCommerce Flagship',
    idealFor: 'Direct-to-consumer brands & multi-currency online stores',
    startingAt: '$3,200',
    timeline: '4–6 Weeks',
    featured: true,
    features: [
      'Custom WooCommerce storefront & frictionless drawer cart',
      'HPOS optimization, Stripe / PayPal Express & tax/shipping rules',
      'Bundle builders, subscriptions, or multi-currency pricing',
      'Sub-1.5s product & checkout performance tuning',
      'Staging QA, order flow verification & 45-day launch support',
    ],
  },
  {
    id: 'Monthly Care & Speed Retainer',
    name: 'Care, Speed & Growth Retainer',
    idealFor: 'Established teams needing proactive engineering & speed care',
    startingAt: '$450 / mo',
    timeline: 'Ongoing Monthly',
    features: [
      'Weekly staging-tested WordPress core, theme & plugin updates',
      'Daily encrypted off-site backups & 24/7 uptime monitoring',
      'Monthly Core Web Vitals & database health optimization',
      'Up to 6 hours of priority feature updates & landing pages',
      'Direct Slack / email access with 24-hour SLA',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do you use pre-made multipurpose themes or build custom?',
    answer:
      'I build clean custom themes using native WordPress Full Site Editing (FSE), custom Gutenberg blocks, or ACF Pro. When a client specifically requires Elementor Pro for internal marketing edits, I engineer lean container layouts without third-party widget bloat.',
  },
  {
    question: 'How do you handle international time zones and communication?',
    answer:
      'I work remotely with clients across the UK, Europe, the Middle East, and North America. You receive a dedicated private staging link, crisp async Loom walkthroughs twice a week, and scheduled overlap hours for live sprint reviews.',
  },
  {
    question: 'Will my marketing team be able to edit text and pages without a developer?',
    answer:
      'Yes. Every custom WordPress build includes an intuitive block-based editorial dashboard with locked brand typography and spacing tokens, plus tailored Loom video guides so your team can publish safely in minutes.',
  },
  {
    question: 'Can you rescue and speed up an existing slow WooCommerce store?',
    answer:
      'Yes. A large portion of my work involves auditing existing WooCommerce sites, removing conflicting plugins, enabling HPOS and Redis object caching, and refactoring heavy checkout scripts without disrupting live orders.',
  },
  {
    question: 'Do I own 100% of the code, domain, and licenses at launch?',
    answer:
      'Completely. Upon final milestone sign-off, all custom theme/plugin repositories, staging migrations, and site credentials belong 100% to your company with zero vendor lock-in.',
  },
];
