import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  Code2,
  Gauge,
  RotateCcw,
  Terminal,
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
import { SectionWeb3DAccent } from './SectionWeb3DAccent';

interface AtelierInteractiveStudioProps {
  onOpenSection: (id: SectionBoxId, scope?: string) => void;
  onApplyEstimate: (payload: { scope: string; budget: string; summary: string }) => void;
}

interface SpeedLayer {
  id: string;
  label: string;
  detail: string;
  scoreBoost: number;
  lcpDrop: number;
  ttfbDrop: number;
}

const SPEED_LAYERS: SpeedLayer[] = [
  {
    id: 'cart-fragments',
    label: 'Strip WooCommerce Cart Fragments JS',
    detail: 'Replaces blocking AJAX polling with lightweight conditional triggers',
    scoreBoost: 11,
    lcpDrop: 1.0,
    ttfbDrop: 140,
  },
  {
    id: 'critical-avif',
    label: 'Inline Critical CSS & Adaptive AVIF',
    detail: 'Eliminates render-blocking stylesheets and preloads above-the-fold hero media',
    scoreBoost: 13,
    lcpDrop: 1.3,
    ttfbDrop: 120,
  },
  {
    id: 'redis-hpos',
    label: 'Redis Object Cache & Woo HPOS',
    detail: 'Moves WooCommerce order queries out of wp_postmeta into dedicated tables',
    scoreBoost: 9,
    lcpDrop: 0.8,
    ttfbDrop: 290,
  },
  {
    id: 'edge-apo',
    label: 'Cloudflare APO Full-Page Edge Cache',
    detail: 'Serves cached HTML directly from nearest edge POP across UK, EU, UAE & US',
    scoreBoost: 8,
    lcpDrop: 0.7,
    ttfbDrop: 190,
  },
];

type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AED';

const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  GBP: { symbol: '£', rate: 0.79 },
  EUR: { symbol: '€', rate: 0.92 },
  AED: { symbol: 'AED ', rate: 3.67 },
};

const BUILD_TRACKS = [
  { id: 'Custom Website Build', label: 'Custom FSE Theme', usd: 1800, weeks: 3 },
  { id: 'WooCommerce Flagship Store', label: 'WooCommerce Store', usd: 3200, weeks: 5 },
  { id: 'Monthly Care & Speed Retainer', label: 'Speed & CWV Rescue', usd: 1400, weeks: 2 },
  { id: 'Headless WP + React', label: 'Headless WPGraphQL', usd: 4200, weeks: 6 },
];

const QUICK_ADDONS = [
  { id: 'multicurrency', label: 'Multi-Currency & Geo-VAT', usd: 480, weeks: 0.5 },
  { id: 'crm', label: 'HubSpot / CRM Webhook Sync', usd: 420, weeks: 0.5 },
  { id: 'wpml', label: 'WPML Bilingual / RTL Setup', usd: 590, weeks: 1 },
];

function formatMoney(usd: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const rounded = Math.round((usd * cfg.rate) / 10) * 10;
  return `${cfg.symbol}${rounded.toLocaleString('en-US')}`;
}

export function AtelierInteractiveStudio({
  onOpenSection,
  onApplyEstimate,
}: AtelierInteractiveStudioProps) {
  // Interactive Speed Lab state
  const [activeLayers, setActiveLayers] = useState<string[]>([
    'cart-fragments',
    'critical-avif',
    'redis-hpos',
  ]);

  // Interactive Quote Preview state
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [selectedTrackId, setSelectedTrackId] = useState<string>('WooCommerce Flagship Store');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['crm']);

  const toggleLayer = (id: string) => {
    setActiveLayers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetLayers = () => {
    setActiveLayers([]);
  };

  const activeLayerObjs = SPEED_LAYERS.filter((l) => activeLayers.includes(l.id));
  const lighthouseScore = Math.min(
    99,
    58 + activeLayerObjs.reduce((sum, l) => sum + l.scoreBoost, 0)
  );
  const lcpSeconds = Math.max(
    0.9,
    Number((4.7 - activeLayerObjs.reduce((sum, l) => sum + l.lcpDrop, 0)).toFixed(1))
  );
  const ttfbMs = Math.max(
    180,
    920 - activeLayerObjs.reduce((sum, l) => sum + l.ttfbDrop, 0)
  );

  // SVG gauge arc math
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (lighthouseScore / 100) * circumference;

  const track = BUILD_TRACKS.find((t) => t.id === selectedTrackId) ?? BUILD_TRACKS[0];
  const addonObjs = QUICK_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalUsd = track.usd + addonObjs.reduce((sum, a) => sum + a.usd, 0);
  const totalWeeks = Math.max(
    1.5,
    Math.round((track.weeks + addonObjs.reduce((sum, a) => sum + a.weeks, 0)) * 2) / 2
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLockQuote = () => {
    const scopeTarget =
      selectedTrackId === 'Headless WP + React' ? 'Custom Website Build' : selectedTrackId;
    const budgetBracket =
      totalUsd < 2500
        ? '$1,500 – $2,500'
        : totalUsd <= 5000
        ? '$2,500 – $5,000'
        : '$5,000 – $10,000+';
    const addonSummary =
      addonObjs.length > 0 ? addonObjs.map((a) => a.label).join(', ') : 'Core build only';

    onApplyEstimate({
      scope: scopeTarget,
      budget: budgetBracket,
      summary: `Live Studio Estimate: ${track.label}\nModules: ${addonSummary}\nEstimated Investment: ${formatMoney(
        totalUsd,
        currency
      )} (${currency}) · Target Delivery: ~${totalWeeks} weeks`,
    });
  };

  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0.5);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 105, damping: 24 });

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  // Bidirectional up & down scroll 3D parallax choreography
  const headerY = useTransform(smoothScroll, [0, 0.5, 1], [24, 0, -20]);
  const leftY = useTransform(smoothScroll, [0, 0.5, 1], [48, 0, -34]);
  const leftScrollRotateX = useTransform(smoothScroll, [0, 0.5, 1], [6, 0, -5]);
  const leftScrollRotateY = useTransform(smoothScroll, [0, 0.5, 1], [-4, 0, 3]);

  const rightY = useTransform(smoothScroll, [0, 0.5, 1], [72, 0, -52]);
  const rightScrollRotateX = useTransform(smoothScroll, [0, 0.5, 1], [7, 0, -6]);
  const rightScrollRotateY = useTransform(smoothScroll, [0, 0.5, 1], [4, 0, -3]);

  // Interactive 3D hover tilt for Left & Right workbenches
  const leftPtrX = useMotionValue(0);
  const leftPtrY = useMotionValue(0);
  const leftTiltY = useSpring(useTransform(leftPtrX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 22,
  });
  const leftTiltX = useSpring(useTransform(leftPtrY, [-0.5, 0.5], [5, -5]), {
    stiffness: 150,
    damping: 22,
  });

  const rightPtrX = useMotionValue(0);
  const rightPtrY = useMotionValue(0);
  const rightTiltY = useSpring(useTransform(rightPtrX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 22,
  });
  const rightTiltX = useSpring(useTransform(rightPtrY, [-0.5, 0.5], [5, -5]), {
    stiffness: 150,
    damping: 22,
  });

  const handleSectionMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleCardMove = (
    e: MouseEvent<HTMLDivElement>,
    setX: typeof leftPtrX,
    setY: typeof leftPtrY
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setX.set((e.clientX - rect.left) / rect.width - 0.5);
    setY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      onMouseLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      aria-label="Live WordPress Performance & Quote Studio"
      className="pearl-canvas relative overflow-hidden border-b border-[#8A6220]/15 py-16 md:py-24"
    >
      <SectionWeb3DAccent
        variant="studio"
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          style={{ y: headerY }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between will-change-transform"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#8A6220]">
              Interactive Engineering Workbench · Try Live
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#191022] md:text-5xl">
              Test speed optimization &amp; configure investment live.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#463B52]">
            Explore real WordPress engineering decisions right here, or launch the expanded studio boxes for full architectural specs.
          </p>
        </motion.div>

        <div
          style={{ perspective: 1300 }}
          className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12"
        >
          {/* Left Panel: Live Speed & Core Web Vitals Optimizer */}
          <motion.div
            style={{
              y: leftY,
              rotateX: leftScrollRotateX,
              rotateY: leftScrollRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="lg:col-span-6 flex will-change-transform"
          >
            <motion.div
              onMouseMove={(e) => handleCardMove(e, leftPtrX, leftPtrY)}
              onMouseLeave={() => {
                leftPtrX.set(0);
                leftPtrY.set(0);
              }}
              style={{
                rotateX: leftTiltX,
                rotateY: leftTiltY,
                transformStyle: 'preserve-3d',
              }}
              className="ivory-card flex w-full flex-col justify-between rounded-2xl p-6 md:p-8 will-change-transform"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#8A6220]/15 pb-5">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#8A6220]">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                    <span>Core Web Vitals Simulator</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#191022]">
                    Toggle engineering layers below
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetLayers}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8A6220]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#463B52] hover:border-[#8A6220] hover:text-[#191022] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Baseline</span>
                </button>
              </div>

                {/* Animated SVG Lighthouse Ring + Metrics in 3D Relief */}
                <div
                  style={{ transform: 'translateZ(24px)' }}
                  className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center rounded-xl border border-[#8A6220]/15 bg-[#FAF7F2] p-5 shadow-[0_14px_28px_-18px_rgba(25,16,34,0.18)]"
                >
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                  <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="rgba(138, 98, 32, 0.16)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke={lighthouseScore >= 90 ? '#1F7A4D' : '#8A6220'}
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-300 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-2xl font-bold tabular-nums text-[#191022]">
                      {lighthouseScore}
                    </span>
                    <span className="text-[10px] font-medium text-[#5D4F69]">Mobile Score</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#5D4F69]">LCP Speed</p>
                      <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-[#191022]">
                        {lcpSeconds}s
                      </p>
                      <p className="text-[11px] text-[#8A6220]">
                        {lcpSeconds <= 1.2 ? 'Optimal (<1.2s)' : 'Baseline 4.7s'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5D4F69]">Server TTFB</p>
                      <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-[#191022]">
                        {ttfbMs}ms
                      </p>
                      <p className="text-[11px] text-[#8A6220]">
                        {activeLayers.length} of {SPEED_LAYERS.length} active
                      </p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#8A6220]/15">
                    <motion.div
                      initial={false}
                      animate={{ width: `${lighthouseScore}%` }}
                      transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                      className={`h-full rounded-full ${
                        lighthouseScore >= 90
                          ? 'bg-gradient-to-r from-[#8A6220] to-[#1F7A4D]'
                          : 'bg-[#8A6220]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Layer Toggle List */}
              <div className="mt-5 space-y-2.5">
                {SPEED_LAYERS.map((layer) => {
                  const enabled = activeLayers.includes(layer.id);
                  return (
                    <motion.button
                      key={layer.id}
                      type="button"
                      aria-pressed={enabled}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.16 }}
                      onClick={() => toggleLayer(layer.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        enabled
                          ? 'border-[#14061E]/35 bg-[#FAF4E8] text-[#191022]'
                          : 'border-[#8A6220]/15 bg-white text-[#463B52] hover:border-[#8A6220]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            enabled
                              ? 'border-[#14061E] bg-[#14061E] text-[#DFBD80]'
                              : 'border-[#8A6220]/35 bg-white'
                          }`}
                        >
                          {enabled && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#191022]">{layer.label}</p>
                          <p className="mt-0.5 text-[11px] text-[#5D4F69]">{layer.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#8A6220] shrink-0">
                        +{layer.scoreBoost} pts
                      </span>
                    </motion.button>
                  );
                })}
              </div>
              {/* Live WordPress Optimization Hook Output */}
              <div className="mt-4 overflow-hidden rounded-xl border border-[#DFBD80]/30 bg-[#12051B] p-3.5 font-mono text-[11px] text-[#FAF7F2]">
                <div className="flex items-center justify-between border-b border-[#DFBD80]/15 pb-2 text-[10px] text-[#DFBD80]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    <span>mu-plugins/atelier-speed.php</span>
                  </span>
                  <span className="tabular-nums text-[#6EE7B7]">
                    {activeLayers.length} hooks active
                  </span>
                </div>
                <div className="mt-2.5 space-y-1 leading-relaxed">
                  <AnimatePresence mode="popLayout">
                    {activeLayers.length === 0 ? (
                      <motion.p
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[#9F8CB0]"
                      >
                        // Toggle optimization layers above to inject live PHP hooks
                      </motion.p>
                    ) : (
                      activeLayers.map((id) => {
                        const snippet =
                          id === 'cart-fragments'
                            ? "wp_dequeue_script( 'wc-cart-fragments' );"
                            : id === 'critical-avif'
                            ? "add_filter( 'wp_inline_critical_css', '__return_true' );"
                            : id === 'redis-hpos'
                            ? "define( 'WP_REDIS_CLIENT', 'phpredis' ); // + HPOS"
                            : "header( 'CF-Edge-Cache: cache,platform=wordpress' );";
                        return (
                          <motion.div
                            key={id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 8 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-center gap-2 text-[#F6E8CE] truncate"
                          >
                            <span className="text-[#6EE7B7]">+</span>
                            <span className="truncate">{snippet}</span>
                          </motion.div>
                        );
                      })
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#8A6220]/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#5D4F69]">
                Want interactive slider scrub &amp; PHP benchmarks?
              </span>
              <button
                type="button"
                onClick={() => onOpenSection('speed-lab')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#14061E] px-5 py-2.5 text-xs font-semibold text-[#DFBD80] hover:bg-[#230B35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full Speed Lab Box</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            </motion.div>
          </motion.div>

          {/* Right Panel: Royal Plum Velvet Live Quote Configurator */}
          <motion.div
            style={{
              y: rightY,
              rotateX: rightScrollRotateX,
              rotateY: rightScrollRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="lg:col-span-6 flex will-change-transform"
          >
            <motion.div
              onMouseMove={(e) => handleCardMove(e, rightPtrX, rightPtrY)}
              onMouseLeave={() => {
                rightPtrX.set(0);
                rightPtrY.set(0);
              }}
              style={{
                rotateX: rightTiltX,
                rotateY: rightTiltY,
                transformStyle: 'preserve-3d',
              }}
              className="atelier-card flex w-full flex-col justify-between rounded-2xl p-6 md:p-8 will-change-transform"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DFBD80]/18 pb-5">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#DFBD80]">
                    <Calculator className="h-4 w-4" aria-hidden="true" />
                    <span>Live Scope &amp; Currency Estimator</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF7F2]">
                    Estimate your investment
                  </h3>
                </div>

                {/* Currency Switcher */}
                <div
                  role="group"
                  aria-label="Select currency"
                  className="flex items-center gap-1 rounded-xl border border-[#DFBD80]/25 bg-[#0D0515] p-1"
                >
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                    const active = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCurrency(code)}
                        className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-[#14061E]'
                            : 'text-[#FAF7F2]/75 hover:text-[#DFBD80]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="studio-currency-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-[#DFBD80]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{code}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Calculated Display in 3D Relief */}
              <div
                style={{ transform: 'translateZ(26px)' }}
                className="mt-6 flex flex-wrap items-baseline justify-between gap-4 rounded-xl border border-[#DFBD80]/25 bg-[#0D0515]/92 px-5 py-4 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.85)]"
              >
                <div>
                  <p className="text-xs text-[#FAF7F2]/65">Estimated Project Investment</p>
                  <p className="mt-0.5 font-mono text-3xl font-bold tabular-nums text-[#DFBD80]">
                    {formatMoney(totalUsd, currency)}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#FAF7F2]/65">Target Delivery</p>
                  <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#FAF7F2]">
                    ~{totalWeeks} weeks
                  </p>
                </div>
              </div>

              {/* Build Track Selector */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#F6E8CE]">1. Architecture Track</p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {BUILD_TRACKS.map((item) => {
                    const selected = item.id === selectedTrackId;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.16 }}
                        onClick={() => setSelectedTrackId(item.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#DFBD80] bg-[#240D35] text-[#FAF7F2]'
                            : 'border-[#DFBD80]/18 bg-[#0D0515]/70 text-[#FAF7F2]/78 hover:border-[#DFBD80]/45'
                        }`}
                      >
                        <span className="font-semibold truncate">{item.label}</span>
                        <span className="font-mono tabular-nums text-[#DFBD80] shrink-0">
                          {formatMoney(item.usd, currency)}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#F6E8CE]">2. Optional Modules</p>
                <div className="mt-2 space-y-2">
                  {QUICK_ADDONS.map((mod) => {
                    const active = selectedAddons.includes(mod.id);
                    return (
                      <motion.button
                        key={mod.id}
                        type="button"
                        aria-pressed={active}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.16 }}
                        onClick={() => toggleAddon(mod.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#DFBD80]/70 bg-[#240D35] text-[#FAF7F2]'
                            : 'border-[#DFBD80]/18 bg-[#0D0515]/70 text-[#FAF7F2]/75 hover:border-[#DFBD80]/45'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              active
                                ? 'border-[#DFBD80] bg-[#DFBD80] text-[#14061E]'
                                : 'border-[#DFBD80]/45'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <span className="truncate">{mod.label}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#DFBD80] shrink-0">
                          +{formatMoney(mod.usd, currency)}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              {/* Live Deployment Manifest Snippet */}
              <div className="mt-4 rounded-xl border border-[#DFBD80]/20 bg-[#0D0515] px-4 py-3 font-mono text-[10px] text-[#F6E8CE]/85">
                <div className="flex items-center justify-between text-[#DFBD80] mb-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 className="h-3 w-3" aria-hidden="true" />
                    <span>build-spec.json</span>
                  </span>
                  <span className="text-[#6EE7B7] tabular-nums">{currency}</span>
                </div>
                <p className="truncate">
                  {`{ "track": "${track.label}", "addons": ${addonObjs.length}, "eta": "${totalWeeks}w" }`}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#DFBD80]/18 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOpenSection('pricing')}
                className="text-xs font-semibold text-[#F6E8CE]/85 hover:text-[#DFBD80] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Full Pricing Box
              </button>
              <button
                type="button"
                onClick={handleLockQuote}
                className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lock &amp; Start Brief</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
