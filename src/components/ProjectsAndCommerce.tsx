import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Gauge,
  LayoutGrid,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Rows3,
  SearchCheck,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

const PROJECT_TABS: ProjectCategory[] = [
  'All',
  'Custom Theme',
  'WooCommerce',
  'Corporate & SaaS',
  'Speed Optimization',
];

const WOOCOMMERCE_CAPABILITIES = [
  {
    title: 'High-Performance Order Storage (HPOS)',
    detail:
      'Custom WooCommerce table indexing for stores processing 5,000+ monthly orders without database lockups.',
    impact: '-62% Checkout DB Query Time',
  },
  {
    title: 'Single-Page & Drawer Checkout Flows',
    detail:
      'Frictionless Apple Pay, Google Pay, and Stripe Express checkout engineered to lift mobile completion rates.',
    impact: '+36% Mobile Completion',
  },
  {
    title: 'Multi-Currency & Regional Tax Rules',
    detail:
      'Geo-IP currency switching (GBP, EUR, USD, AED) paired with automated VAT and international shipping zones.',
    impact: 'GBP · EUR · USD · AED Ready',
  },
  {
    title: 'Custom Subscriptions & Bundle Builders',
    detail:
      'Bespoke PHP pricing rules, recurring refill cadences, and ERP inventory webhooks without fragile plugin stacks.',
    impact: '+24% Average Order Value',
  },
];

const PERFORMANCE_METRICS = [
  {
    metric: 'Largest Contentful Paint (LCP)',
    before: '4.4s',
    target: '0.9s – 1.2s',
    method: 'Critical CSS inlining, AVIF preloading & zero-render-block fonts',
  },
  {
    metric: 'Interaction to Next Paint (INP)',
    before: '380ms',
    target: '< 95ms',
    method: 'Deferred hydration, cart-fragment removal & lightweight JS',
  },
  {
    metric: 'Cumulative Layout Shift (CLS)',
    before: '0.24',
    target: '0.00 – 0.02',
    method: 'Explicit aspect-ratio media reservations & fallback font metrics',
  },
  {
    metric: 'Time to First Byte (TTFB)',
    before: '1.1s',
    target: '140ms – 220ms',
    method: 'Cloudflare APO edge caching, Redis object cache & PHP 8.2 OPcache',
  },
];

interface SpeedPreset {
  id: string;
  label: string;
  baseScore: number;
  baseLcp: number;
  baseInp: number;
  baseTtfb: number;
  baseWeightMb: number;
}

const SPEED_PRESETS: SpeedPreset[] = [
  {
    id: 'woocommerce',
    label: 'WooCommerce Store',
    baseScore: 49,
    baseLcp: 4.7,
    baseInp: 390,
    baseTtfb: 1120,
    baseWeightMb: 4.1,
  },
  {
    id: 'elementor',
    label: 'Heavy Elementor Site',
    baseScore: 54,
    baseLcp: 4.3,
    baseInp: 340,
    baseTtfb: 960,
    baseWeightMb: 3.6,
  },
  {
    id: 'editorial',
    label: 'Editorial Portal',
    baseScore: 61,
    baseLcp: 3.8,
    baseInp: 280,
    baseTtfb: 880,
    baseWeightMb: 2.9,
  },
];

interface OptimizationFix {
  id: string;
  title: string;
  detail: string;
  scoreGain: number;
  lcpDrop: number;
  inpDrop: number;
  ttfbDrop: number;
  weightDropMb: number;
}

const OPTIMIZATION_FIXES: OptimizationFix[] = [
  {
    id: 'prune-js',
    title: 'Strip Cart Fragments & Bloat JS',
    detail: 'Dequeue unused builder scripts & defer non-critical bundles',
    scoreGain: 13,
    lcpDrop: 0.9,
    inpDrop: 155,
    ttfbDrop: 60,
    weightDropMb: 1.1,
  },
  {
    id: 'critical-css',
    title: 'Critical CSS + AVIF Hero Preload',
    detail: 'Inline above-the-fold CSS and serve next-gen responsive media',
    scoreGain: 14,
    lcpDrop: 1.8,
    inpDrop: 75,
    ttfbDrop: 40,
    weightDropMb: 1.7,
  },
  {
    id: 'redis-hpos',
    title: 'Enable Redis Object Cache & HPOS',
    detail: 'Indexed WooCommerce order tables & autoload option cleanup',
    scoreGain: 10,
    lcpDrop: 0.5,
    inpDrop: 55,
    ttfbDrop: 480,
    weightDropMb: 0.2,
  },
  {
    id: 'cloudflare-apo',
    title: 'Cloudflare APO Global Edge Cache',
    detail: 'Sub-200ms HTML delivery across UK, US, EU & UAE edge nodes',
    scoreGain: 11,
    lcpDrop: 0.6,
    inpDrop: 35,
    ttfbDrop: 370,
    weightDropMb: 0.4,
  },
];

export function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'marquee' | 'bento'>('bento');
  const [isAutoMoving, setIsAutoMoving] = useState(true);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const shouldMarquee = viewMode === 'marquee' && visibleProjects.length > 1;

  return (
    <div className="text-[#191221]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#8A6220]">
            05. Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#191221] md:text-4xl">
            International builds crafted for measurable speed and revenue.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Gallery layout view"
            className="flex items-center gap-1 rounded-xl border border-[#8A6220]/20 bg-white p-1 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setViewMode('bento')}
              aria-pressed={viewMode === 'bento'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'bento'
                  ? 'bg-[#191221] text-[#DFBD80]'
                  : 'text-[#5D4F69] hover:text-[#191221]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('marquee')}
              aria-pressed={viewMode === 'marquee'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'marquee'
                  ? 'bg-[#191221] text-[#DFBD80]'
                  : 'text-[#5D4F69] hover:text-[#191221]'
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Showcase</span>
            </button>
          </div>

          {shouldMarquee && (
            <button
              type="button"
              onClick={() => setIsAutoMoving((prev) => !prev)}
              aria-pressed={!isAutoMoving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8A6220]/25 bg-white px-3 py-2 text-xs font-semibold text-[#8A6220] shadow-sm transition-colors hover:border-[#8A6220]/55 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAutoMoving ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}

          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#8A6220]/20 bg-white p-1.5 shadow-sm"
          >
            {PROJECT_TABS.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#191221] text-[#DFBD80] shadow-sm'
                      : 'text-[#5D4F69] hover:text-[#191221]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {shouldMarquee ? (
        <div className="projects-track relative mt-8 overflow-hidden py-2">
          <div
            style={{ animationPlayState: isAutoMoving ? 'running' : 'paused' }}
            className="flex w-max animate-projects-marquee will-change-transform"
          >
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex gap-5 pr-5">
                {visibleProjects.map((project) => (
                  <article
                    key={`${loopIdx}-${project.id}`}
                    className="lavender-card group w-[300px] sm:w-[360px] shrink-0 overflow-hidden rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="flex h-full w-full flex-col text-left cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#180B28]">
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D4F69]">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.region}</span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold text-[#191221] group-hover:text-[#8A6220] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#8A6220]">
                            {project.headlineMetric}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#8A6220]/15 flex items-center justify-between gap-4">
                          <span className="text-xs text-[#5D4F69] truncate">
                            {project.stack.slice(0, 2).join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#191221] group-hover:text-[#8A6220] whitespace-nowrap shrink-0">
                            <span>Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {visibleProjects.map((project, index) => {
            const isLeadBento = index === 0 && visibleProjects.length > 1;
            return (
              <article
                key={project.id}
                className={`ivory-card group overflow-hidden rounded-2xl ${
                  isLeadBento ? 'md:col-span-2 lg:col-span-4' : 'lg:col-span-2'
                } ${visibleProjects.length === 1 ? 'md:col-span-2 lg:col-span-6' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`flex h-full w-full flex-col text-left cursor-pointer ${
                    visibleProjects.length === 1 ? 'lg:flex-row' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#100918] ${
                      visibleProjects.length === 1
                        ? 'aspect-[4/3] lg:w-1/2'
                        : isLeadBento
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D4F69]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.region}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-[#191221] group-hover:text-[#8A6220] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 font-mono text-xs font-semibold tabular-nums text-[#8A6220]">
                        {project.headlineMetric}
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-[#463B52]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#8A6220]/15 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#5D4F69] truncate">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#191221] group-hover:text-[#8A6220] whitespace-nowrap shrink-0">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function WooCommerceSection({
  onStartProject,
}: {
  onStartProject: (scope?: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8C68E]">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>06. WooCommerce Engineering</span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
          Built for international checkout conversion, not fragile plugins.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#FAF5FF]/78">
          Every extra second in checkout costs revenue. I architect custom WooCommerce stores around
          lean database schemas, clean PHP hooks, and frictionless express payments tailored to
          global D2C brands.
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => onStartProject('WooCommerce Flagship Store')}
            className="btn-orchid-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Plan a WooCommerce Build</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {WOOCOMMERCE_CAPABILITIES.map((cap) => (
          <div
            key={cap.title}
            className="rounded-xl border border-[#E8C68E]/22 bg-[#090312]/80 p-5 transition-colors hover:border-[#E8C68E]/50"
          >
            <p className="font-mono text-[11px] font-medium tabular-nums text-[#E8C68E]">
              {cap.impact}
            </p>
            <h3 className="mt-1.5 text-sm font-semibold text-[#FAF5FF]">{cap.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF5FF]/75">{cap.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SpeedLabSection({
  onStartProject,
}: {
  onStartProject: (scope?: string) => void;
}) {
  const [presetId, setPresetId] = useState<string>('woocommerce');
  const [enabledFixes, setEnabledFixes] = useState<string[]>([
    'prune-js',
    'critical-css',
    'redis-hpos',
    'cloudflare-apo',
  ]);
  const [comparePosition, setComparePosition] = useState<number>(72);

  const activePreset =
    SPEED_PRESETS.find((p) => p.id === presetId) ?? SPEED_PRESETS[0];

  const activeFixObjects = OPTIMIZATION_FIXES.filter((fix) =>
    enabledFixes.includes(fix.id)
  );

  const simulatedScore = Math.min(
    99,
    activePreset.baseScore +
      activeFixObjects.reduce((sum, f) => sum + f.scoreGain, 0)
  );
  const simulatedLcp = Math.max(
    0.8,
    Number(
      (
        activePreset.baseLcp -
        activeFixObjects.reduce((sum, f) => sum + f.lcpDrop, 0)
      ).toFixed(1)
    )
  );
  const simulatedInp = Math.max(
    55,
    activePreset.baseInp -
      activeFixObjects.reduce((sum, f) => sum + f.inpDrop, 0)
  );
  const simulatedTtfb = Math.max(
    140,
    activePreset.baseTtfb -
      activeFixObjects.reduce((sum, f) => sum + f.ttfbDrop, 0)
  );
  const simulatedWeight = Math.max(
    0.5,
    Number(
      (
        activePreset.baseWeightMb -
        activeFixObjects.reduce((sum, f) => sum + f.weightDropMb, 0)
      ).toFixed(1)
    )
  );

  const toggleFix = (fixId: string) => {
    setEnabledFixes((prev) =>
      prev.includes(fixId) ? prev.filter((id) => id !== fixId) : [...prev, fixId]
    );
  };

  const gaugeRadius = 46;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (simulatedScore / 100) * gaugeCircumference;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
            07. Interactive Speed &amp; CWV Lab
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
            Test real WordPress optimization layers live.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#FAF5FF]/75">
          <span className="inline-flex items-center gap-1.5">
            <Gauge className="h-4 w-4 text-[#E8C68E]" aria-hidden="true" />
            <span>Green CWV</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <SearchCheck className="h-4 w-4 text-[#DFBD80]" aria-hidden="true" />
            <span>JSON-LD SEO</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-[#E8C68E]" aria-hidden="true" />
            <span>CSP Hardened</span>
          </span>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-[#E8C68E]/20 bg-[#090312]/75 p-5 md:p-7">
        <div className="flex flex-col gap-4 border-b border-[#E8C68E]/15 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#F9EAD1]">
              Select Baseline Site Architecture
            </p>
            <div
              role="tablist"
              aria-label="Select WordPress baseline scenario"
              className="mt-2 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E8C68E]/20 bg-[#120620] p-1"
            >
              {SPEED_PRESETS.map((preset) => {
                const active = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPresetId(preset.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#DFBD80] text-[#07040C] font-bold shadow-sm'
                        : 'text-[#FAF7F2]/75 hover:text-[#DFBD80]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEnabledFixes(OPTIMIZATION_FIXES.map((f) => f.id))}
              className="btn-champagne-outline inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="h-3.5 w-3.5 text-[#DFBD80]" />
              <span>Enable Full Stack</span>
            </button>
            <button
              type="button"
              onClick={() => setEnabledFixes([])}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBD80]/25 px-4 py-2 text-xs font-medium text-[#FAF7F2]/80 hover:border-[#DFBD80]/60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Unoptimized</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <p className="text-xs font-medium text-[#F4E6CA]/85">
              Toggle Engineering Optimizations ({enabledFixes.length} /{' '}
              {OPTIMIZATION_FIXES.length} active)
            </p>
            {OPTIMIZATION_FIXES.map((fix) => {
              const isOn = enabledFixes.includes(fix.id);
              return (
                <button
                  key={fix.id}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => toggleFix(fix.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isOn
                      ? 'border-[#DFBD80]/55 bg-[#171022]'
                      : 'border-[#DFBD80]/15 bg-[#090510] opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#FAF7F2]">{fix.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">{fix.detail}</p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-xs tabular-nums text-[#DFBD80]">
                      +{fix.scoreGain} pts
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-10 items-center rounded-full p-0.5 transition-colors ${
                        isOn ? 'bg-[#DFBD80] justify-end' : 'bg-[#261B35] justify-start'
                      }`}
                    >
                      <span className="h-4 w-4 rounded-full bg-[#07040C] shadow-sm" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#DFBD80]/25 bg-[#100918] p-5">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112">
                  <circle
                    cx="56"
                    cy="56"
                    r={gaugeRadius}
                    stroke="rgba(223, 189, 128, 0.16)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={gaugeRadius}
                    stroke={simulatedScore >= 90 ? '#DFBD80' : '#A78BFA'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={gaugeCircumference}
                    strokeDashoffset={gaugeOffset}
                    style={{
                      transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#FAF7F2]">
                    {simulatedScore}
                  </span>
                  <span className="text-[10px] font-medium text-[#DFBD80]">
                    {simulatedScore >= 90 ? 'Optimal CWV' : 'Needs Audit'}
                  </span>
                </div>
              </div>

              <div className="grid w-full grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#DFBD80]/15 bg-[#07040C] p-3">
                  <p className="text-[11px] text-[#FAF7F2]/65">LCP Speed</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#DFBD80]">
                    {simulatedLcp}s
                  </p>
                </div>
                <div className="rounded-xl border border-[#DFBD80]/15 bg-[#07040C] p-3">
                  <p className="text-[11px] text-[#FAF7F2]/65">INP Latency</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#FAF7F2]">
                    {simulatedInp}ms
                  </p>
                </div>
                <div className="rounded-xl border border-[#DFBD80]/15 bg-[#07040C] p-3">
                  <p className="text-[11px] text-[#FAF7F2]/65">Server TTFB</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#FAF7F2]">
                    {simulatedTtfb}ms
                  </p>
                </div>
                <div className="rounded-xl border border-[#DFBD80]/15 bg-[#07040C] p-3">
                  <p className="text-[11px] text-[#FAF7F2]/65">Page Payload</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#F4E6CA]">
                    {simulatedWeight} MB
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[#DFBD80]/15 pt-4">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF7F2]/85">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#DFBD80]" />
                  <span>Before / After Payload Split</span>
                </span>
                <span className="font-mono tabular-nums text-[#DFBD80]">
                  {comparePosition}% Optimized
                </span>
              </div>

              <div className="relative mt-2.5 h-10 overflow-hidden rounded-xl border border-[#DFBD80]/25 bg-[#150E20]">
                <div className="absolute inset-0 flex items-center justify-between px-3 text-[11px]">
                  <span className="font-mono text-[#FDA4AF]">
                    Legacy: {activePreset.baseLcp}s · {activePreset.baseWeightMb} MB
                  </span>
                  <span className="font-mono text-[#DFBD80]">
                    Engineered: {simulatedLcp}s · {simulatedWeight} MB
                  </span>
                </div>
                <div
                  style={{ width: `${comparePosition}%` }}
                  className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-r from-[#8A6220]/55 to-[#DFBD80]/40 border-r-2 border-[#F4E6CA]"
                />
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={comparePosition}
                onChange={(e) => setComparePosition(Number(e.target.value))}
                aria-label="Scrub before and after performance comparison"
                className="luxury-range mt-2.5 w-full"
              />

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#FAF5FF]/70">
                  Target these metrics on your live WordPress site?
                </p>
                <button
                  type="button"
                  onClick={() => onStartProject('Monthly Care & Speed Retainer')}
                  className="btn-orchid-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Speed Audit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8C68E]/20 bg-[#090312]/70">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E8C68E]/20 text-xs font-medium text-[#F9EAD1]/90">
              <th className="px-5 py-3.5">Vital / Benchmark</th>
              <th className="px-5 py-3.5">Legacy Avg.</th>
              <th className="px-5 py-3.5">Target</th>
              <th className="px-5 py-3.5">Method</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DFBD80]/15 text-xs">
            {PERFORMANCE_METRICS.map((row) => (
              <tr key={row.metric}>
                <td className="px-5 py-3 font-medium text-[#FAF5FF]">{row.metric}</td>
                <td className="px-5 py-3 font-mono tabular-nums text-[#FAF5FF]/55">
                  {row.before}
                </td>
                <td className="px-5 py-3 font-mono font-medium tabular-nums text-[#E8C68E]">
                  {row.target}
                </td>
                <td className="px-5 py-3 text-[#FAF5FF]/75">{row.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
