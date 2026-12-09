import { useRef, useState } from 'react';
import { ArrowUpRight, Code2, Lock, Pause, Play } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import type { SectionBoxId } from './HeroAndAbout';
import { AnimatedCodeLaptop, type CodeLine } from './AnimatedCodeLaptop';
import { SafeImage } from './SafeImage';

interface LuxuryShowcaseStripProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenProjectsBox: (id: SectionBoxId) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Custom Theme',
  'WooCommerce',
  'Corporate & SaaS',
  'Speed Optimization',
];

const SHOWCASE_LAPTOP_CODE: CodeLine[] = [
  { text: '<?php // Register Custom Flagship Blocks', tone: 'muted' },
  { text: "register_block_type( 'atelier/lookbook', [", tone: 'gold' },
  { text: "  'render_callback' => 'render_luxury_grid',", tone: 'pearl' },
  { text: "  'supports' => [ 'align' => ['wide', 'full'] ]", tone: 'gold' },
  { text: '] );', tone: 'pearl' },
  { text: '// Output: 0.9s LCP · 99 Mobile Score', tone: 'mint' },
];

export function LuxuryShowcaseStrip({
  onSelectProject,
  onOpenProjectsBox,
}: LuxuryShowcaseStripProps) {
  const [isAutoMoving, setIsAutoMoving] = useState(true);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  // Bidirectional scroll-linked 3D depth & up/down motion
  const headerY = useTransform(smoothScroll, [0, 0.5, 1], [28, 0, -22]);
  const laptopY = useTransform(smoothScroll, [0, 0.5, 1], [40, 0, -30]);
  const trackY = useTransform(smoothScroll, [0, 0.5, 1], [44, 0, -28]);
  const trackRotateX = useTransform(smoothScroll, [0, 0.5, 1], [5, 0, -4]);
  const trackScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1, 0.985]);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const shouldMarquee = filteredProjects.length > 1;

  return (
    <section
      ref={sectionRef}
      aria-label="Flagship WordPress Showcase"
      className="pearl-canvas relative overflow-hidden border-b border-[#8A6220]/15 py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            style={{ y: headerY }}
            className="lg:col-span-7 will-change-transform"
          >
            <p className="font-mono text-xs tracking-wider text-[#8A6220]">
              Selected Works · Editorial Lookbook
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#191022] md:text-5xl">
              Crafted flagships across luxury retail &amp; enterprise SaaS.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {shouldMarquee && (
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setIsAutoMoving((prev) => !prev)}
                  aria-pressed={!isAutoMoving}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8A6220]/30 bg-white px-4 py-2 text-xs font-semibold text-[#191022] shadow-sm hover:border-[#8A6220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isAutoMoving ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#8A6220]" aria-hidden="true" />
                      <span>Pause Gallery</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#8A6220]" aria-hidden="true" />
                      <span>Play Gallery</span>
                    </>
                  )}
                </motion.button>
              )}

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onOpenProjectsBox('projects')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#14061E] px-5 py-2 text-xs font-semibold text-[#DFBD80] hover:bg-[#230B35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full Case Box</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>

          {/* Foreground Live-Coding Developer Laptop */}
          <motion.div
            style={{ y: laptopY }}
            className="lg:col-span-5 will-change-transform"
          >
            <AnimatedCodeLaptop
              filename="blocks/lookbook-grid.php"
              previewUrl="https://aurelia-flagship.co.uk"
              previewTitle="Custom FSE Lookbook"
              previewMetric="99 CWV · 0.9s"
              codeLines={SHOWCASE_LAPTOP_CODE}
              tiltAngle="right"
              compact
            />
          </motion.div>
        </div>

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter flagship builds by specialty"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#8A6220]/18 bg-white p-1.5 shadow-sm"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#DFBD80] font-semibold' : 'text-[#5D4F69] hover:text-[#191022]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="showcase-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#14061E]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sunlit Pearl-Silk Moving Laptop/Browser Lookbook Track with Scroll 3D Depth */}
      <div style={{ perspective: 1300 }}>
        {shouldMarquee ? (
          <motion.div
            style={{ y: trackY, rotateX: trackRotateX, scale: trackScale }}
            className="projects-track relative mt-8 overflow-hidden py-4 will-change-transform"
          >
            <div
              style={{ animationPlayState: isAutoMoving ? 'running' : 'paused' }}
              className="flex w-max animate-projects-marquee will-change-transform"
            >
              {[0, 1].map((loopIdx) => (
                <div key={loopIdx} className="flex gap-6 pr-6">
                  {filteredProjects.map((project) => (
                    <motion.article
                      key={`${loopIdx}-${project.id}`}
                      whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="ivory-card group w-[310px] sm:w-[390px] shrink-0 overflow-hidden rounded-2xl will-change-transform"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="flex h-full w-full flex-col text-left cursor-pointer"
                      >
                        {/* Browser / Laptop Frame Chrome Top Bar */}
                        <div className="flex items-center justify-between gap-2 border-b border-[#DFBD80]/20 bg-[#14061E] px-3.5 py-2">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-[#DFBD80]" />
                            <span className="h-2 w-2 rounded-full bg-[#FAF7F2]/40" />
                            <span className="h-2 w-2 rounded-full bg-[#FAF7F2]/25" />
                          </div>
                          <div className="flex items-center gap-1.5 rounded bg-[#210C31] px-2.5 py-0.5 font-mono text-[10px] text-[#FAF7F2]/80 truncate max-w-[65%]">
                            <Lock className="h-2.5 w-2.5 shrink-0 text-[#6EE7B7]" aria-hidden="true" />
                            <span className="truncate">
                              {project.id}.ayeshatariq.dev
                            </span>
                          </div>
                          <Code2 className="h-3.5 w-3.5 shrink-0 text-[#DFBD80]" aria-hidden="true" />
                        </div>

                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14061E]">
                          <SafeImage
                            src={project.image}
                            alt={project.imageAlt}
                            fallbackTitle={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                          />
                          {/* Hover Animated Code Overlay Strip */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-[#14061E]/95 px-4 py-2.5 font-mono text-[10px] text-[#DFBD80] transition-transform duration-300 ease-out group-hover:translate-y-0">
                            <span className="text-[#6EE7B7]">BUILD:</span>{' '}
                            {project.stack.join(' · ')}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D4F69]">
                              <span>{project.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{project.region}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{project.year}</span>
                            </div>
                            <h3 className="mt-2 font-display text-2xl font-bold text-[#191022] group-hover:text-[#8A6220] transition-colors">
                              {project.title}
                            </h3>
                            <p className="mt-1.5 font-mono text-xs font-semibold tabular-nums text-[#8A6220]">
                              {project.headlineMetric}
                            </p>
                          </div>

                          <div className="mt-5 pt-3.5 border-t border-[#8A6220]/15 flex items-center justify-between gap-4">
                            <span className="text-xs text-[#5D4F69] truncate">
                              {project.stack.slice(0, 2).join(' · ')}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14061E] group-hover:text-[#8A6220] whitespace-nowrap shrink-0">
                              <span>Case Study</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.article>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            style={{ y: trackY, rotateX: trackRotateX, scale: trackScale }}
            className="mx-auto mt-8 max-w-7xl px-6 md:px-10 will-change-transform"
          >
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                whileHover={{ y: -5, rotateX: 2 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="ivory-card group overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex flex-col lg:flex-row w-full text-left cursor-pointer"
                >
                  <div className="lg:w-1/2 flex flex-col bg-[#14061E]">
                    <div className="flex items-center justify-between gap-2 border-b border-[#DFBD80]/20 px-4 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#DFBD80]" />
                        <span className="h-2 w-2 rounded-full bg-[#FAF7F2]/40" />
                        <span className="h-2 w-2 rounded-full bg-[#FAF7F2]/25" />
                      </div>
                      <span className="font-mono text-[10px] text-[#FAF7F2]/80">
                        {project.id}.ayeshatariq.dev
                      </span>
                      <Code2 className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
                    </div>
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 md:p-9">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#5D4F69]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.region}</span>
                      </div>
                      <h3 className="mt-2 font-display text-3xl font-bold text-[#191022]">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-mono text-xs font-semibold tabular-nums text-[#8A6220]">
                        {project.headlineMetric}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#463B52]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#8A6220]/15 flex items-center justify-between">
                      <span className="text-xs text-[#5D4F69]">
                        {project.stack.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14061E]">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
