import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Gauge,
  HelpCircle,
  Layers,
  Mail,
  Quote,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import type { SectionBoxId } from './HeroAndAbout';
import { AnimatedCodeLaptop, type CodeLine } from './AnimatedCodeLaptop';
import { SafeImage } from './SafeImage';
import { SectionWeb3DAccent } from './SectionWeb3DAccent';
import { PROJECTS } from '../data/portfolioData';

const BOX_LAPTOP_CODE: Record<string, { filename: string; url: string; lines: CodeLine[] }> = {
  about: {
    filename: 'atelier/philosophy.php',
    url: 'https://ayeshatariq.dev/about',
    lines: [
      { text: '<?php // Clean OOP WordPress Core', tone: 'muted' },
      { text: "add_theme_support( 'editor-styles' );", tone: 'gold' },
      { text: "add_theme_support( 'responsive-embeds' );", tone: 'pearl' },
      { text: '// Zero page-builder bloat · 4+ yrs exp', tone: 'mint' },
    ],
  },
  services: {
    filename: 'theme.json · FSE Tokens',
    url: 'https://ayeshatariq.dev/services',
    lines: [
      { text: '{ "version": 3, "settings": {', tone: 'gold' },
      { text: '  "layout": { "contentSize": "1240px" },', tone: 'pearl' },
      { text: '  "typography": { "fluid": true }', tone: 'gold' },
      { text: '} } // Custom Gutenberg + WooCommerce', tone: 'mint' },
    ],
  },
  skills: {
    filename: 'wp-rest-endpoint.php',
    url: 'https://ayeshatariq.dev/stack',
    lines: [
      { text: "register_rest_route( 'atelier/v1', '/audit', [", tone: 'gold' },
      { text: "  'methods' => 'GET',", tone: 'pearl' },
      { text: "  'permission_callback' => '__return_true'", tone: 'gold' },
      { text: '] ); // PHP 8.2 · React · ACF Pro', tone: 'mint' },
    ],
  },
  woocommerce: {
    filename: 'woo-hpos-checkout.php',
    url: 'https://botanicalumina.com/cart',
    lines: [
      { text: "add_filter( 'woocommerce_hpos', '__return_true' );", tone: 'gold' },
      { text: "add_action( 'wc_ajax_drawer_qty', 'sync_cart' );", tone: 'pearl' },
      { text: '$lift = "+36% Checkout Completion";', tone: 'mint' },
    ],
  },
  'speed-lab': {
    filename: 'edge-cwv-rescue.php',
    url: 'https://pagespeed.web.dev',
    lines: [
      { text: "wp_dequeue_script( 'wc-cart-fragments' );", tone: 'gold' },
      { text: "add_filter( 'wp_lazy_loading', 'hero_eager' );", tone: 'pearl' },
      { text: '// Result: 0.9s LCP · 99 Mobile Score', tone: 'mint' },
    ],
  },
  default: {
    filename: 'deploy-staging.yml',
    url: 'https://staging.ayeshatariq.dev',
    lines: [
      { text: 'name: Zero-Downtime WordPress Release', tone: 'gold' },
      { text: 'run: composer install --no-dev && npm run build', tone: 'pearl' },
      { text: '# Verified CWV & WCAG AA · 99.98% Uptime', tone: 'mint' },
    ],
  },
};

type BoxFilter = 'All' | 'Work & Commerce' | 'Interactive Labs' | 'Hire & Connect';

export interface SectionBoxMeta {
  id: SectionBoxId;
  index: string;
  title: string;
  group: Exclude<BoxFilter, 'All'>;
  subtitle: string;
  metric: string;
  highlights: string[];
  icon: typeof Sparkles;
  theme: 'light' | 'dark';
}

export const SECTION_BOXES: SectionBoxMeta[] = [
  {
    id: 'about',
    index: '01',
    title: 'About Me & Atelier Pillars',
    group: 'Hire & Connect',
    subtitle: 'WordPress engineering philosophy, workspace & interactive 4-pillar career breakdown.',
    metric: '4+ Years · 100+ Projects',
    highlights: [
      'Custom Gutenberg FSE & ACF Pro editorial architecture',
      'Clean PHP 8.2+ modular builds without page-builder bloat',
      'Direct collaboration across UK, US, EU & UAE timezones',
    ],
    icon: UserCheck,
    theme: 'light',
  },
  {
    id: 'services',
    index: '02',
    title: 'Core WordPress Services',
    group: 'Work & Commerce',
    subtitle: 'Custom Gutenberg themes, WooCommerce storefronts, speed audits & PHP plugins.',
    metric: '4 Specialized Tracks',
    highlights: [
      'Figma-to-WordPress pixel-accurate custom theme builds',
      'WooCommerce HPOS & conversion-tuned drawer checkouts',
      'Core Web Vitals remediation under 1.2s mobile LCP',
    ],
    icon: Layers,
    theme: 'dark',
  },
  {
    id: 'skills',
    index: '03',
    title: 'Technical Stack & Code Inspector',
    group: 'Interactive Labs',
    subtitle: 'Searchable stack matrix with live theme.json, HPOS & REST code samples.',
    metric: '12 Core Skills · Live Snippets',
    highlights: [
      'Interactive theme.json, PHP 8.2 HPOS & REST API snippets',
      'Search & filter across WordPress Core, WooCommerce & DevOps',
      'One-click code copy for technical stakeholder review',
    ],
    icon: Code2,
    theme: 'light',
  },
  {
    id: 'experience',
    index: '04',
    title: 'Experience Timeline',
    group: 'Work & Commerce',
    subtitle: '4+ years building international flagships across UK, US, EU & UAE.',
    metric: '2019 — Present',
    highlights: [
      'Senior WordPress & WooCommerce Consultant (2023–Present)',
      'Digital Craft Studio agency lead for 25+ Figma systems',
      '99.98% uptime across managed Kinsta & WP Engine stacks',
    ],
    icon: Briefcase,
    theme: 'dark',
  },
  {
    id: 'projects',
    index: '05',
    title: 'Selected Work & Case Studies',
    group: 'Work & Commerce',
    subtitle: 'Bento grid & editorial gallery showcase with interactive case study lightboxes.',
    metric: '5 Flagship Builds · 98+ Score',
    highlights: [
      'Aurelia Fine Jewellery — 0.9s LCP & +42% bookings',
      'Botanica Lumina WooCommerce — +36% checkout completion',
      'Stratix B2B SaaS & Elara Bilingual Hospitality portals',
    ],
    icon: Sparkles,
    theme: 'light',
  },
  {
    id: 'woocommerce',
    index: '06',
    title: 'WooCommerce Engineering',
    group: 'Work & Commerce',
    subtitle: 'HPOS tables, drawer checkout flows, multi-currency & bundle builders.',
    metric: '+36% Checkout Lift',
    highlights: [
      'High-Performance Order Storage (HPOS) database tuning',
      'Apple Pay / Stripe Express drawer checkout optimization',
      'Custom PHP skincare & product bundle discount engines',
    ],
    icon: ShoppingBag,
    theme: 'dark',
  },
  {
    id: 'speed-lab',
    index: '07',
    title: 'Interactive Speed & CWV Lab',
    group: 'Interactive Labs',
    subtitle: 'Toggle real optimization layers & scrub before/after Core Web Vitals live.',
    metric: '0.9s LCP · Interactive Tool',
    highlights: [
      'Interactive before/after Core Web Vitals slider',
      'Strip WooCommerce cart fragments & inline critical CSS',
      'Live Lighthouse score projection from 58 to 99/100',
    ],
    icon: Gauge,
    theme: 'dark',
  },
  {
    id: 'process',
    index: '08',
    title: '5-Stage Delivery Process',
    group: 'Interactive Labs',
    subtitle: 'Step-by-step workflow inspector with interactive client readiness checklists.',
    metric: '5 Stages · Staging QA',
    highlights: [
      'Days 1–7 discovery & locked ACF/CPT schema design',
      'Weeks 2–4 private staging sprint with Loom walkthroughs',
      'Zero-downtime DNS cutover & 30–45 day launch warranty',
    ],
    icon: Compass,
    theme: 'dark',
  },
  {
    id: 'credentials',
    index: '09',
    title: 'Education & Certifications',
    group: 'Hire & Connect',
    subtitle: 'Software Engineering degree paired with Automattic, Woo & Web.dev tracks.',
    metric: '4 Verified Credentials',
    highlights: [
      'B.S. in Software Engineering / Computer Science',
      'Automattic Block & Full Site Editing Architecture',
      'WooCommerce Specialist & Google Core Web Vitals tracks',
    ],
    icon: Award,
    theme: 'light',
  },
  {
    id: 'testimonials',
    index: '10',
    title: 'Client Outcomes & Reviews',
    group: 'Hire & Connect',
    subtitle: 'Verified client outcomes from founders across London, Manchester & Dubai.',
    metric: '+42% to +51% Growth',
    highlights: [
      'Claire Vance (London) — +42% consultation bookings',
      'Daniel Brennan (Manchester) — +36% checkout completion',
      'Nadia Al-Mansoor (Dubai) — +51% direct suite bookings',
    ],
    icon: Quote,
    theme: 'dark',
  },
  {
    id: 'pricing',
    index: '11',
    title: 'Pricing & Live Quote Configurator',
    group: 'Interactive Labs',
    subtitle: 'Switch USD/GBP/EUR/AED & calculate exact project investment and timeline live.',
    metric: 'Live Estimator · 4 Currencies',
    highlights: [
      'Transparent USD, GBP, EUR & AED investment tiers',
      'Interactive scope, page-count & module configurator',
      'Locks directly into your pre-filled Project Brief box',
    ],
    icon: Calculator,
    theme: 'dark',
  },
  {
    id: 'faq',
    index: '12',
    title: 'Frequently Asked Questions',
    group: 'Hire & Connect',
    subtitle: 'Clear answers on custom themes, time zones, code ownership & rescues.',
    metric: '5 Key Answers',
    highlights: [
      '100% client ownership of code, assets & repositories',
      'Weekly async Loom demos & real-time overlap hours',
      'Rescue & optimization of existing slow WooCommerce stores',
    ],
    icon: HelpCircle,
    theme: 'light',
  },
  {
    id: 'contact',
    index: '13',
    title: 'Start a Project & Timezone Checker',
    group: 'Hire & Connect',
    subtitle: 'Check live timezone overlap, book a slot, save & download your project brief.',
    metric: '24h Response · Brief Export',
    highlights: [
      'Live UK, UAE, EU, US EST & APAC timezone overlap checker',
      'Persistent project brief builder saved locally in browser',
      'One-click downloadable .txt specification export',
    ],
    icon: Mail,
    theme: 'dark',
  },
];

const BOX_FILTERS: BoxFilter[] = [
  'All',
  'Work & Commerce',
  'Interactive Labs',
  'Hire & Connect',
];

const CURRENCY_PREVIEW = [
  { code: 'USD', build: '$1,800+', store: '$3,200+', retainer: '$450/mo' },
  { code: 'GBP', build: '£1,420+', store: '£2,530+', retainer: '£360/mo' },
  { code: 'EUR', build: '€1,660+', store: '€2,940+', retainer: '€410/mo' },
  { code: 'AED', build: 'AED 6,610+', store: 'AED 11,740+', retainer: 'AED 1,650/mo' },
];

export function SectionBoxesHub({
  onOpenSection,
}: {
  onOpenSection: (id: SectionBoxId) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<BoxFilter>('All');
  const [focusedBoxId, setFocusedBoxId] = useState<SectionBoxId>('services');
  const [previewCurrency, setPreviewCurrency] = useState('USD');

  const visibleBoxes =
    activeFilter === 'All'
      ? SECTION_BOXES
      : SECTION_BOXES.filter((box) => box.group === activeFilter);

  const previewBox =
    visibleBoxes.find((b) => b.id === focusedBoxId) ?? visibleBoxes[0] ?? SECTION_BOXES[0];

  const previewIndexInVisible = visibleBoxes.findIndex((b) => b.id === previewBox.id);

  const handleCyclePreview = (dir: 'prev' | 'next') => {
    if (visibleBoxes.length === 0) return;
    const nextIdx =
      dir === 'next'
        ? (previewIndexInVisible + 1) % visibleBoxes.length
        : (previewIndexInVisible - 1 + visibleBoxes.length) % visibleBoxes.length;
    setFocusedBoxId(visibleBoxes[nextIdx].id);
  };

  const activeCurrencyData =
    CURRENCY_PREVIEW.find((c) => c.code === previewCurrency) ?? CURRENCY_PREVIEW[0];

  const PreviewIcon = previewBox.icon;

  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0.5);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  // Bidirectional up & down scroll 3D parallax
  const headerY = useTransform(smoothScroll, [0, 0.5, 1], [26, 0, -20]);
  const listY = useTransform(smoothScroll, [0, 0.5, 1], [34, 0, -24]);
  const stageY = useTransform(smoothScroll, [0, 0.5, 1], [56, 0, -34]);
  const stageScrollRotateX = useTransform(smoothScroll, [0, 0.5, 1], [6, 0, -5]);
  const stageScrollRotateY = useTransform(smoothScroll, [0, 0.5, 1], [5, 0, -3]);

  // Interactive 3D tilt on Sticky Preview Stage
  const stagePtrX = useMotionValue(0);
  const stagePtrY = useMotionValue(0);
  const stageTiltY = useSpring(useTransform(stagePtrX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 22,
  });
  const stageTiltX = useSpring(useTransform(stagePtrY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 22,
  });

  const handleSectionMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stagePtrX.set((e.clientX - rect.left) / rect.width - 0.5);
    stagePtrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="atelier-hub"
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      onMouseLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      aria-label="Atelier Monograph Directory"
      className="pearl-canvas relative overflow-x-clip border-b border-[#8A6220]/15 py-16 md:py-24"
    >
      <SectionWeb3DAccent
        variant="monograph"
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Header & Single-Line Filter Tabs */}
        <motion.div
          style={{ y: headerY }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between will-change-transform"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#8A6220]">
              Monograph Index · 13 Interactive Atelier Boxes
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#191022] md:text-5xl">
              Explore every discipline in its own curated studio box.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter monograph chapters"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#8A6220]/18 bg-white p-1.5 shadow-sm"
          >
            {BOX_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter);
                    const nextList =
                      filter === 'All'
                        ? SECTION_BOXES
                        : SECTION_BOXES.filter((b) => b.group === filter);
                    if (nextList.length > 0 && !nextList.some((b) => b.id === focusedBoxId)) {
                      setFocusedBoxId(nextList[0].id);
                    }
                  }}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#DFBD80] font-semibold'
                      : 'text-[#5D4F69] hover:text-[#191022]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="monograph-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#14061E]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {filter === 'All' ? 'All Chapters (13)' : filter}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Two-Column Editorial Monograph Layout */}
        <div
          style={{ perspective: 1300 }}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left 7 Columns: Clean Hairline Numbered Directory Rows with Scroll Progress Rail */}
          <motion.div
            style={{ y: listY }}
            className="relative lg:col-span-7 will-change-transform"
          >
            {/* Bidirectional Scroll Indicator Rail */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-0 top-0 bottom-0 w-[2px] bg-[#8A6220]/12"
            >
              <motion.div
                style={{ scaleY: smoothScroll }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#8A6220] via-[#DFBD80] to-[#14061E]"
              />
            </div>

            <div className="sm:pl-4 divide-y divide-[#8A6220]/16 border-y border-[#8A6220]/16">
            {visibleBoxes.map((box) => {
              const isSelected = previewBox.id === box.id;
              return (
                <motion.button
                  key={box.id}
                  type="button"
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.16 }}
                  onMouseEnter={() => setFocusedBoxId(box.id)}
                  onFocus={() => setFocusedBoxId(box.id)}
                  onClick={() => onOpenSection(box.id)}
                  aria-label={`Open ${box.index}. ${box.title}`}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-4.5 text-left transition-colors cursor-pointer sm:px-5 ${
                    isSelected
                      ? 'bg-[#FAF3E6]/90'
                      : 'hover:bg-[#FAF3E6]/50'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums shrink-0 transition-colors ${
                        isSelected ? 'text-[#14061E]' : 'text-[#8A6220]'
                      }`}
                    >
                      {box.index}.
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <h3
                          className={`font-display text-xl font-bold transition-colors md:text-2xl ${
                            isSelected
                              ? 'text-[#14061E]'
                              : 'text-[#191022] group-hover:text-[#8A6220]'
                          }`}
                        >
                          {box.title}
                        </h3>
                        <span className="font-mono text-[11px] tabular-nums text-[#8A6220]">
                          {box.metric}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5D4F69] line-clamp-1">
                        {box.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`hidden sm:inline-block text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'text-[#14061E]'
                          : 'text-[#5D4F69] group-hover:text-[#8A6220]'
                      }`}
                    >
                      Open Box
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? 'border-[#14061E] bg-[#14061E] text-[#DFBD80]'
                          : 'border-[#8A6220]/25 bg-white text-[#8A6220] group-hover:border-[#14061E] group-hover:bg-[#14061E] group-hover:text-[#DFBD80]'
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
            </div>
          </motion.div>

          {/* Right 5 Columns: Sticky Royal Plum Velvet Monograph Preview Stage in 3D */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              style={{
                y: stageY,
                rotateX: stageScrollRotateX,
                rotateY: stageScrollRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="will-change-transform"
            >
              <motion.div
                onMouseMove={handleStageMove}
                onMouseLeave={() => {
                  stagePtrX.set(0);
                  stagePtrY.set(0);
                }}
                style={{
                  rotateX: stageTiltX,
                  rotateY: stageTiltY,
                  transformStyle: 'preserve-3d',
                }}
                className="atelier-card overflow-hidden rounded-2xl p-6 md:p-8 will-change-transform"
              >
              <div className="flex items-center justify-between gap-3 border-b border-[#DFBD80]/18 pb-4">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="font-mono font-semibold tabular-nums text-[#DFBD80]">
                    Atelier Box {previewBox.index}
                  </span>
                  <span aria-hidden="true" className="text-[#DFBD80]/40">
                    ·
                  </span>
                  <span className="text-[#FAF7F2]/75">{previewBox.group}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCyclePreview('prev')}
                    aria-label="Preview previous box"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFBD80]/25 bg-[#12061B] text-[#F6E8CE] hover:border-[#DFBD80] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCyclePreview('next')}
                    aria-label="Preview next box"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFBD80]/25 bg-[#12061B] text-[#F6E8CE] hover:border-[#DFBD80] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={previewBox.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div
                    style={{ transform: 'translateZ(26px)' }}
                    className="mt-6 flex items-start gap-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFBD80]/30 bg-[#220D32] text-[#DFBD80]">
                      <PreviewIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] md:text-3xl">
                        {previewBox.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#DFBD80]">
                        {previewBox.metric}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/80">
                    {previewBox.subtitle}
                  </p>

                  {/* Contextual Visual Preview inside Sticky Stage */}
                  {previewBox.id === 'projects' && (
                    <div
                      style={{ transform: 'translateZ(30px)' }}
                      className="mt-5 grid grid-cols-3 gap-2.5"
                    >
                      {PROJECTS.slice(0, 3).map((proj) => (
                        <div
                          key={proj.id}
                          className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#DFBD80]/25 bg-[#0A0310]"
                        >
                          <SafeImage
                            src={proj.image}
                            alt={proj.imageAlt}
                            fallbackTitle={proj.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {previewBox.id !== 'projects' && previewBox.id !== 'pricing' && (
                    <div
                      style={{ transform: 'translateZ(30px)' }}
                      className="mt-5"
                    >
                      <AnimatedCodeLaptop
                        filename={(BOX_LAPTOP_CODE[previewBox.id] ?? BOX_LAPTOP_CODE.default).filename}
                        previewUrl={(BOX_LAPTOP_CODE[previewBox.id] ?? BOX_LAPTOP_CODE.default).url}
                        previewTitle={previewBox.title}
                        previewMetric={previewBox.metric}
                        codeLines={(BOX_LAPTOP_CODE[previewBox.id] ?? BOX_LAPTOP_CODE.default).lines}
                        splitPreview={false}
                        compact
                      />
                    </div>
                  )}

                  {previewBox.id === 'pricing' && (
                    <div className="mt-5 rounded-xl border border-[#DFBD80]/20 bg-[#0D0515] p-4">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#DFBD80]/15">
                        <span className="text-[11px] font-medium text-[#FAF7F2]/75">
                          Quick Currency Check
                        </span>
                        <div className="flex items-center gap-1">
                          {CURRENCY_PREVIEW.map((cur) => (
                            <button
                              key={cur.code}
                              type="button"
                              onClick={() => setPreviewCurrency(cur.code)}
                              className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                                previewCurrency === cur.code
                                  ? 'bg-[#DFBD80] text-[#14061E]'
                                  : 'text-[#FAF7F2]/65 hover:text-[#DFBD80]'
                              }`}
                            >
                              {cur.code}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div>
                          <p className="text-[10px] text-[#FAF7F2]/60">Custom Theme</p>
                          <p className="font-mono text-sm font-semibold tabular-nums text-[#FAF7F2]">
                            {activeCurrencyData.build}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#FAF7F2]/60">WooCommerce</p>
                          <p className="font-mono text-sm font-semibold tabular-nums text-[#DFBD80]">
                            {activeCurrencyData.store}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#FAF7F2]/60">Retainer</p>
                          <p className="font-mono text-sm font-semibold tabular-nums text-[#F6E8CE]">
                            {activeCurrencyData.retainer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5 border-t border-[#DFBD80]/15 pt-5 text-xs text-[#FAF7F2]/85">
                    {previewBox.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFBD80]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div style={{ transform: 'translateZ(24px)' }} className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenSection(previewBox.id)}
                  className="btn-champagne-gold w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open {previewBox.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              </motion.div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
