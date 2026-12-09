import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Gem,
  Headphones,
  Linkedin,
  Mail,
  Pause,
  Phone,
  Play,
  Rocket,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { DEVELOPER_PROFILE, HERO_STATS } from '../data/portfolioData';
import { HeroWeb3DCanvas } from './HeroWeb3DCanvas';
import { SafeImage } from './SafeImage';

export type SectionBoxId =
  | 'about'
  | 'services'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'woocommerce'
  | 'speed-lab'
  | 'process'
  | 'credentials'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'contact';

interface HeroSectionProps {
  onOpenSection: (id: SectionBoxId, scope?: string) => void;
  onOpenCv: () => void;
}

const RIBBON_CREDENTIALS = [
  'Custom Gutenberg & FSE Themes',
  'WooCommerce HPOS Flagships',
  'Sub-Second Core Web Vitals',
  'ACF Pro Editorial Architecture',
  'Multi-Currency Global Stores',
  'HubSpot & CRM Integrations',
];

interface AboutPillar {
  id: string;
  icon: typeof Gem;
  title: string;
  subtitle: string;
  targetBox: SectionBoxId;
  actionLabel: string;
  headline: string;
  summary: string;
  highlights: string[];
}

const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'experience',
    icon: Gem,
    title: '4+ Years',
    subtitle: 'Experience',
    targetBox: 'experience',
    actionLabel: 'Open Experience Box',
    headline: 'Senior WordPress & PHP 8 Engineering Depth',
    summary:
      'Four+ years architecting custom Gutenberg FSE themes, ACF Pro editorial frameworks, and high-traffic agency portals without bloated multipurpose page-builder debt.',
    highlights: [
      'Custom theme.json design tokens & reusable block libraries',
      'Clean OOP PHP plugins, custom post types & REST integrations',
      'International delivery for UK, US, EU & UAE digital teams',
    ],
  },
  {
    id: 'projects',
    icon: Briefcase,
    title: '100+ Projects',
    subtitle: 'Completed',
    targetBox: 'projects',
    actionLabel: 'Open Projects Box',
    headline: '100+ Production Launches Across Global Sectors',
    summary:
      'From bespoke fine-jewellery flagships and multi-currency WooCommerce skincare stores to B2B SaaS hubs with HubSpot CRM pipelines.',
    highlights: [
      '96 / 100 average Lighthouse mobile performance score',
      'Zero-downtime launches across Kinsta, WP Engine & Cloudways',
      'Proven +36% to +51% lift in client conversions & bookings',
    ],
  },
  {
    id: 'support',
    icon: Headphones,
    title: 'Client Focused',
    subtitle: 'Support',
    targetBox: 'testimonials',
    actionLabel: 'Open Client Proof Box',
    headline: 'Dedicated Staging Reviews & Loom Walkthroughs',
    summary:
      'Every milestone ships on a private staging domain with async Loom training videos, transparent technical notes, and direct developer communication.',
    highlights: [
      '100% client ownership of repositories, assets & licenses',
      'Marketing-friendly block controls with locked brand styles',
      '24-hour response SLA on active maintenance retainers',
    ],
  },
  {
    id: 'delivery',
    icon: Rocket,
    title: 'On-Time',
    subtitle: 'Delivery',
    targetBox: 'process',
    actionLabel: 'Open Process Box',
    headline: 'Structured Five-Stage Sprint Cadence',
    summary:
      'Clear technical discovery, locked architectural schemas before coding begins, and rigorous QA testing for Core Web Vitals and WCAG AA accessibility.',
    highlights: [
      'Fixed milestone dates agreed before engineering starts',
      'Cross-browser & responsive device verification checklist',
      '30–45 day complimentary post-launch warranty included',
    ],
  },
];

export function HeroSection({ onOpenSection, onOpenCv }: HeroSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  const heroPointerRef = useRef({ x: 0, y: 0 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const imgParallaxX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const imgParallaxY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const badgeParallaxX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const badgeParallaxY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(246, 232, 206, 0.22), transparent 65%)`;

  const handleHeroMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    heroPointerRef.current.x = nx * 2;
    heroPointerRef.current.y = ny * 2;
    if (!motionPaused) {
      pointerX.set(nx * 0.45);
      pointerY.set(ny * 0.45);
    }
  };

  const handleHeroLeave = () => {
    heroPointerRef.current.x = 0;
    heroPointerRef.current.y = 0;
    pointerX.set(0);
    pointerY.set(0);
  };

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (motionPaused) return;
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroPointerRef.current.x = x * 2;
    heroPointerRef.current.y = y * 2;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePortraitLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <>
      <section
        id="top"
        onMouseMove={handleHeroMove}
        onMouseLeave={handleHeroLeave}
        className="couture-hero-canvas relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-18"
      >
        <HeroWeb3DCanvas pointerRef={heroPointerRef} paused={motionPaused} />

        {/* Subtle Left Typography Readability Cushion over 3D Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_56%_72%_at_24%_46%,rgba(20,6,30,0.78),transparent_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          {/* Editorial Couture Split: Left Typography + Right Arch-Framed Portrait */}
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-7 py-2"
            >
              <div>
                <p className="font-mono text-xs tracking-wider text-[#DFBD80]">
                  WordPress &amp; WooCommerce Atelier · Est. 2019 · Remote Worldwide
                </p>

                <h1 className="mt-5 font-display text-[clamp(3.1rem,5.8vw,5.1rem)] font-semibold leading-[0.95] tracking-tight text-[#FAF7F2]">
                  Digital craft with{' '}
                  <em className="font-normal italic text-[#DFBD80]">couture</em>{' '}
                  precision.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F2]/85">
                  I’m <span className="font-semibold text-[#F6E8CE]">Ayesha Tariq</span> — a
                  Senior WordPress &amp; WooCommerce Developer building bespoke Gutenberg themes,
                  high-converting storefronts, and sub-second Core Web Vitals for global brands.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenSection('projects')}
                    className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Flagship Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenSection('pricing')}
                    className="btn-champagne-outline inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calculator className="h-4 w-4 text-[#DFBD80]" aria-hidden="true" />
                    <span>Live Quote Estimator</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-[#F6E8CE]/90 hover:text-[#DFBD80] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[#DFBD80]" aria-hidden="true" />
                    <span>View CV</span>
                  </button>
                </div>
              </div>

              {/* Clean Typographic Direct Contact Row */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#DFBD80]/20 pt-6 text-xs font-medium text-[#FAF7F2]/82">
                <div className="inline-flex items-center gap-1.5">
                  <a
                    href={`tel:${DEVELOPER_PROFILE.phone}`}
                    className="inline-flex items-center gap-2 hover:text-[#DFBD80] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                    <span>{DEVELOPER_PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', DEVELOPER_PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="rounded p-1 text-[#FAF7F2]/50 hover:text-[#DFBD80] transition-colors cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3 w-3 text-[#DFBD80]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>

                <div className="inline-flex items-center gap-1.5">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#DFBD80] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                    <span>{DEVELOPER_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', DEVELOPER_PROFILE.email)}
                    aria-label="Copy email address"
                    className="rounded p-1 text-[#FAF7F2]/50 hover:text-[#DFBD80] transition-colors cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3 w-3 text-[#DFBD80]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>

                <a
                  href={`https://${DEVELOPER_PROFILE.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#DFBD80] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                  <span>{DEVELOPER_PROFILE.linkedinHandle}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setMotionPaused((prev) => !prev)}
                  aria-pressed={motionPaused}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBD80]/30 bg-[#1B0928]/90 px-3 py-1 text-[11px] font-medium text-[#F6E8CE] hover:border-[#DFBD80] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {motionPaused ? (
                    <>
                      <Play className="h-3 w-3 text-[#DFBD80]" aria-hidden="true" />
                      <span>Play 3D</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3 text-[#DFBD80]" aria-hidden="true" />
                      <span>Pause 3D</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Right Column: Multi-Layer 3D Architectural Arch Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-center justify-center"
              style={{ perspective: 1100 }}
            >
              <motion.div
                animate={
                  motionPaused
                    ? { y: 0, rotateZ: 0 }
                    : { y: [0, -8, 0], rotateZ: [-0.4, 0.4, -0.4] }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative w-full max-w-[440px]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  onMouseMove={handlePortraitMove}
                  onMouseLeave={handlePortraitLeave}
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  className="relative w-full rounded-t-[220px] rounded-b-2xl border border-[#DFBD80]/55 bg-[#1B0928] p-2.5 shadow-[0_38px_92px_-18px_rgba(0,0,0,0.95)] will-change-transform"
                >
                  {/* Back 3D Architectural Gold Rim Offset Layer */}
                  <div
                    aria-hidden="true"
                    style={{ transform: 'translateZ(-26px)' }}
                    className="pointer-events-none absolute -inset-3 rounded-t-[232px] rounded-b-3xl border border-[#DFBD80]/25 bg-gradient-to-b from-[#DFBD80]/10 via-transparent to-[#DFBD80]/5"
                  />

                  {/* Outer Recessed Arch Viewport */}
                  <div
                    style={{ transform: 'translateZ(18px)', transformStyle: 'preserve-3d' }}
                    className="relative aspect-[4/4.4] w-full overflow-hidden rounded-t-[208px] rounded-b-xl border border-[#DFBD80]/30 bg-[#14061E]"
                  >
                    {/* Inverse Parallax Portrait Plane */}
                    <motion.div
                      style={{
                        x: imgParallaxX,
                        y: imgParallaxY,
                        scale: 1.06,
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <SafeImage
                        src={DEVELOPER_PROFILE.portraitUrl}
                        alt={DEVELOPER_PROFILE.portraitAlt}
                        fallbackTitle="Ayesha Tariq — WordPress Developer"
                        className="h-full w-full object-cover object-top"
                      />
                    </motion.div>

                    {/* Editorial Bottom Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14061E]/88 via-[#14061E]/15 to-transparent"
                    />

                    {/* Dynamic Champagne Glass Light Sheen */}
                    <motion.div
                      aria-hidden="true"
                      style={{ background: glareBackground }}
                      className="pointer-events-none absolute inset-0 mix-blend-screen"
                    />
                  </div>

                  {/* Foreground Floating 3D Nameplate Layer */}
                  <motion.div
                    style={{
                      x: badgeParallaxX,
                      y: badgeParallaxY,
                      transform: 'translateZ(46px)',
                    }}
                    className="absolute inset-x-7 bottom-6 flex items-end justify-between gap-3 will-change-transform"
                  >
                    <div>
                      <p className="font-display text-2xl font-semibold text-[#FAF7F2] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                        Ayesha Tariq
                      </p>
                      <p className="text-xs font-medium text-[#DFBD80] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                        WordPress &amp; WooCommerce Specialist
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSection('about')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBD80]/60 bg-[#14061E]/95 px-4 py-2 text-[11px] font-semibold text-[#F6E8CE] shadow-[0_12px_26px_-8px_rgba(0,0,0,0.85)] hover:bg-[#DFBD80] hover:text-[#14061E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Profile</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Full-Width Verified KPI Bar Below Split */}
          <div className="mt-12 grid grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#DFBD80]/20 overflow-hidden rounded-2xl border border-[#DFBD80]/25 bg-[#190826]/95 lg:grid-cols-4">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.16 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3, backgroundColor: 'rgba(38, 16, 56, 0.95)' }}
                className="px-6 py-5 transition-colors"
              >
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#DFBD80]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#FAF7F2]">{stat.label}</p>
                <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">{stat.context}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seamless Silk Ticker Transition into Sunlit Pearl-Silk Canvas */}
      <div className="kinetic-track overflow-hidden border-y border-[#DFBD80]/25 bg-[#100519] py-3.5">
        <div className="flex w-max animate-marquee-left items-center whitespace-nowrap text-xs font-medium tracking-wide text-[#F6E8CE]/90">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {RIBBON_CREDENTIALS.map((item) => (
                <button
                  key={`${dup}-${item}`}
                  type="button"
                  onClick={() => onOpenSection('skills')}
                  className="inline-flex items-center hover:text-[#DFBD80] transition-colors cursor-pointer"
                >
                  <span className="px-6">{item}</span>
                  <span aria-hidden="true" className="text-[#DFBD80]/60">
                    ·
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

interface AboutMeSectionProps {
  onOpenSection: (id: SectionBoxId, scope?: string) => void;
}

export function AboutMeSection({ onOpenSection }: AboutMeSectionProps) {
  const [activePillarId, setActivePillarId] = useState<string>(ABOUT_PILLARS[0].id);

  const activePillar =
    ABOUT_PILLARS.find((pillar) => pillar.id === activePillarId) ?? ABOUT_PILLARS[0];

  return (
    <div className="text-[#191022]">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl border border-[#8A6220]/25 bg-[#14061E] shadow-[0_20px_44px_-16px_rgba(25,16,34,0.22)]">
            <SafeImage
              src="/src/assets/images/project_luxury_atelier_1796702445929.jpg"
              alt="Ayesha Tariq bespoke WordPress digital atelier workstation"
              fallbackTitle="WordPress Digital Atelier"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#8A6220]">
            01. About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#191022]">
            Professional WordPress{' '}
            <em className="font-normal italic text-[#8A6220]">Developer</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#463B52]">
            WordPress &amp; Web Developer with 4+ years of experience building, customizing, and
            maintaining responsive websites. Skilled in WordPress, Elementor Pro, WooCommerce,
            HTML, CSS, and JavaScript.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenSection('contact', 'Custom Website Build')}
              className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = activePillar.id === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActivePillarId(pillar.id)}
                className={`ivory-card group flex items-center justify-between gap-2.5 rounded-xl p-3.5 text-left cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-[#8A6220] border-[#8A6220]/60 bg-[#FAF4E8]'
                    : ''
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-[#14061E] text-[#DFBD80]'
                        : 'bg-[#F4ECDC] text-[#8A6220]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold tabular-nums text-[#191022] truncate">
                      {pillar.title}
                    </p>
                    <p className="text-[11px] text-[#5D4F69] truncate">{pillar.subtitle}</p>
                  </div>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isSelected
                      ? 'text-[#8A6220] translate-x-0.5'
                      : 'text-[#8A6220]/70 group-hover:translate-x-0.5'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-[#8A6220]/20 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(25,16,34,0.14)]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#8A6220]">
              Selected Highlight · {activePillar.title} {activePillar.subtitle}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#191022]">
              {activePillar.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#463B52]">
              {activePillar.summary}
            </p>
          </div>

          <div className="lg:col-span-4">
            <ul className="space-y-2 text-xs font-medium text-[#2E2438]">
              {activePillar.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A6220]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenSection(activePillar.targetBox)}
              className="inline-flex items-center gap-2 rounded-full border border-[#8A6220]/35 bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#14061E] transition-colors hover:bg-[#14061E] hover:text-[#DFBD80] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{activePillar.actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
