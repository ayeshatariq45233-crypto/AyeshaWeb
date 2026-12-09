import { useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Check, Copy, FileText, Mail, Quote } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { DEVELOPER_PROFILE, TESTIMONIALS } from '../data/portfolioData';
import type { SectionBoxId } from './HeroAndAbout';
import { AnimatedCodeLaptop, type CodeLine } from './AnimatedCodeLaptop';

interface LuxuryConciergeSectionProps {
  onOpenSection: (id: SectionBoxId, scope?: string) => void;
  onOpenCv: () => void;
}

const CONCIERGE_LAPTOP_CODE: CodeLine[] = [
  { text: '<?php // Flagship Release Blueprint', tone: 'muted' },
  { text: "$build = new Atelier_WordPress( '2026' );", tone: 'gold' },
  { text: '$build->enable_fse_tokens( true );', tone: 'pearl' },
  { text: '$build->optimize_woo_hpos( 0.9 );', tone: 'gold' },
  { text: "return $build->launch( 'Staging QA' );", tone: 'mint' },
];

export function LuxuryConciergeSection({
  onOpenSection,
  onOpenCv,
}: LuxuryConciergeSectionProps) {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeTestimonial = TESTIMONIALS[activeReviewIdx] ?? TESTIMONIALS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 105, damping: 24 });

  // Bidirectional 3D scroll motion
  const spotlightY = useTransform(smoothScroll, [0, 0.5, 1], [46, 0, -32]);
  const spotlightRotateX = useTransform(smoothScroll, [0, 0.5, 1], [5, 0, -4]);
  const spotlightRotateY = useTransform(smoothScroll, [0, 0.5, 1], [-3, 0, 2]);

  const bannerY = useTransform(smoothScroll, [0, 0.5, 1], [60, 0, -40]);
  const bannerRotateX = useTransform(smoothScroll, [0, 0.5, 1], [6, 0, -5]);
  const bannerScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1, 0.98]);

  // Pointer 3D tilt for Client Outcomes Spotlight
  const spotPtrX = useMotionValue(0);
  const spotPtrY = useMotionValue(0);
  const spotTiltY = useSpring(useTransform(spotPtrX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 150,
    damping: 22,
  });
  const spotTiltX = useSpring(useTransform(spotPtrY, [-0.5, 0.5], [4, -4]), {
    stiffness: 150,
    damping: 22,
  });

  // Pointer 3D tilt for Concierge Banner
  const banPtrX = useMotionValue(0);
  const banPtrY = useMotionValue(0);
  const banTiltY = useSpring(useTransform(banPtrX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 150,
    damping: 22,
  });
  const banTiltX = useSpring(useTransform(banPtrY, [-0.5, 0.5], [3, -3]), {
    stiffness: 150,
    damping: 22,
  });

  const handleCardMove = (
    e: MouseEvent<HTMLDivElement>,
    setX: typeof spotPtrX,
    setY: typeof spotPtrY
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setX.set((e.clientX - rect.left) / rect.width - 0.5);
    setY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Client Outcomes & Private Concierge Consultation"
      className="pearl-canvas relative overflow-hidden py-16 md:py-22"
    >
      <div
        style={{ perspective: 1300 }}
        className="mx-auto max-w-7xl px-6 md:px-10 space-y-12"
      >
        {/* Editorial Client Outcomes Spotlight */}
        <motion.div
          style={{
            y: spotlightY,
            rotateX: spotlightRotateX,
            rotateY: spotlightRotateY,
            transformStyle: 'preserve-3d',
          }}
          className="will-change-transform"
        >
          <motion.div
            onMouseMove={(e) => handleCardMove(e, spotPtrX, spotPtrY)}
            onMouseLeave={() => {
              spotPtrX.set(0);
              spotPtrY.set(0);
            }}
            style={{
              rotateX: spotTiltX,
              rotateY: spotTiltY,
              transformStyle: 'preserve-3d',
            }}
            className="ivory-card rounded-2xl p-7 md:p-11 will-change-transform"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-wider text-[#8A6220]">
                  Client Outcomes · Verified Impact
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#191022] md:text-4xl">
                  Trusted by founders across London, Manchester &amp; Dubai.
                </h2>

                <div className="mt-6 space-y-2">
                  {TESTIMONIALS.map((item, idx) => {
                    const selected = idx === activeReviewIdx;
                    return (
                      <motion.button
                        key={item.name}
                        type="button"
                        aria-pressed={selected}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.16 }}
                        onClick={() => setActiveReviewIdx(idx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#14061E] bg-[#14061E] text-[#FAF7F2]'
                            : 'border-[#8A6220]/18 bg-white text-[#191022] hover:border-[#8A6220]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{item.name}</p>
                          <p
                            className={`text-[11px] truncate ${
                              selected ? 'text-[#DFBD80]' : 'text-[#5D4F69]'
                            }`}
                          >
                            {item.organization} · {item.region}
                          </p>
                        </div>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                            selected ? 'translate-x-0.5 text-[#DFBD80]' : 'text-[#8A6220]'
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{ transform: 'translateZ(26px)' }}
                className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#8A6220]/18 bg-[#FAF7F2] p-6 md:p-9 shadow-[0_16px_32px_-20px_rgba(25,16,34,0.2)]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <Quote className="h-7 w-7 text-[#8A6220]" aria-hidden="true" />
                      <blockquote className="mt-4 font-display text-xl italic leading-relaxed text-[#191022] md:text-2xl">
                        “{activeTestimonial.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#8A6220]/15 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-[#191022]">
                          {activeTestimonial.name}
                        </p>
                        <p className="text-xs text-[#5D4F69]">
                          {activeTestimonial.role} · {activeTestimonial.organization}
                        </p>
                      </div>
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#8A6220]">
                        {activeTestimonial.outcome}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Royal Plum Velvet Concierge Consultation Banner with Foreground Animated Laptop */}
        <motion.div
          style={{
            y: bannerY,
            rotateX: bannerRotateX,
            scale: bannerScale,
            transformStyle: 'preserve-3d',
          }}
          className="will-change-transform"
        >
          <motion.div
            onMouseMove={(e) => handleCardMove(e, banPtrX, banPtrY)}
            onMouseLeave={() => {
              banPtrX.set(0);
              banPtrY.set(0);
            }}
            style={{
              rotateX: banTiltX,
              rotateY: banTiltY,
              transformStyle: 'preserve-3d',
            }}
            className="couture-hero-canvas relative overflow-hidden rounded-3xl border border-[#DFBD80]/30 p-7 md:p-11 shadow-[0_32px_72px_-24px_rgba(20,6,30,0.45)] will-change-transform"
          >
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs tracking-wider text-[#DFBD80]">
                  Private Atelier Concierge · Limited Monthly Slots
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-semibold text-[#FAF7F2] md:text-5xl">
                  Ready to craft your bespoke WordPress flagship?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FAF7F2]/80 md:text-base">
                  Share your Figma files, store goals, or performance challenges. Every brief receives a thoughtful architectural roadmap within 24 business hours.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenSection('contact', 'Custom Website Build')}
                    className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Project Brief Box</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenCv}
                    className="btn-champagne-outline inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[#DFBD80]" aria-hidden="true" />
                    <span>Interactive CV</span>
                  </motion.button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#F6E8CE]/85 hover:text-[#DFBD80] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                      <span>Copied {DEVELOPER_PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                      <span>Copy direct email: {DEVELOPER_PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Foreground 3D Developer Laptop Running Live WordPress Deployment Animation */}
              <div
                style={{ transform: 'translateZ(30px)' }}
                className="lg:col-span-6"
              >
                <AnimatedCodeLaptop
                  filename="concierge-deploy.php"
                  previewUrl="https://staging.ayeshatariq.dev"
                  previewTitle="Flagship Staging"
                  previewMetric="0.9s LCP · 24h SLA"
                  codeLines={CONCIERGE_LAPTOP_CODE}
                  tiltAngle="left"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
