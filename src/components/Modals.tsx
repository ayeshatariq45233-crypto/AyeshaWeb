import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Printer,
  X,
} from 'lucide-react';
import {
  CREDENTIALS,
  DEVELOPER_PROFILE,
  EXPERIENCES,
  SKILLS,
  type ProjectItem,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (scope: string) => void;
  onNavigateProject?: (direction: 'prev' | 'next') => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onInquire,
  onNavigateProject,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'outcomes'>(
    'overview'
  );

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigateProject?.('next');
      if (e.key === 'ArrowLeft') onNavigateProject?.('prev');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onNavigateProject]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/84 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="atelier-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-[#DFBD80]/35 p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#DFBD80]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.region}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onNavigateProject && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateProject('prev')}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFBD80]/30 bg-[#120A1C] text-[#F4E6CA] hover:border-[#DFBD80] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateProject('next')}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFBD80]/30 bg-[#120A1C] text-[#F4E6CA] hover:border-[#DFBD80] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFBD80]/30 bg-[#120A1C] text-[#FAF7F2] hover:border-[#DFBD80] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <h2
          id="project-modal-title"
          className="mt-3 font-display text-3xl font-semibold text-[#FAF7F2] md:text-4xl"
        >
          {project.title}
        </h2>

        <div className="mt-5 overflow-hidden rounded-xl border border-[#DFBD80]/25 aspect-[16/9] bg-[#07040C]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Interactive Case Study Tabs */}
        <div
          role="tablist"
          aria-label="Case study sections"
          className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DFBD80]/20 bg-[#07040C]/90 p-1.5"
        >
          {[
            { id: 'overview', label: 'Challenge & Summary' },
            { id: 'architecture', label: 'WordPress Architecture' },
            { id: 'outcomes', label: 'Verified Outcomes' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() =>
                  setActiveTab(tab.id as 'overview' | 'architecture' | 'outcomes')
                }
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#DFBD80] text-[#07040C] font-bold'
                    : 'text-[#FAF7F2]/75 hover:text-[#DFBD80]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#E8C68E]/15 bg-[#090312]/65 p-5">
                <h3 className="text-xs font-semibold tracking-wider text-[#E8C68E] uppercase">
                  Project Summary
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF5FF]/85">
                  {project.summary}
                </p>
              </div>
              <div className="rounded-xl border border-[#E8C68E]/15 bg-[#090312]/65 p-5">
                <h3 className="text-xs font-semibold tracking-wider text-[#E8C68E] uppercase">
                  Legacy Challenge
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FAF5FF]/85">
                  {project.challenge}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="rounded-xl border border-[#E8C68E]/15 bg-[#090312]/65 p-6">
              <h3 className="text-xs font-semibold tracking-wider text-[#E8C68E] uppercase">
                Custom Engineering Solution
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF5FF]/85">
                {project.architecture}
              </p>
              <div className="mt-5 pt-4 border-t border-[#E8C68E]/15 text-xs text-[#E9D5FF]">
                <span className="font-semibold text-[#E8C68E]">Production Stack: </span>
                {project.stack.join(' · ')}
              </div>
            </div>
          )}

          {activeTab === 'outcomes' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.outcomes.map((o) => (
                <div
                  key={o.label}
                  className="rounded-xl border border-[#E8C68E]/25 bg-[#090312]/80 p-5"
                >
                  <p className="font-mono text-2xl font-semibold tabular-nums text-[#E8C68E]">
                    {o.value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#FAF5FF]/80">{o.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-[#E8C68E]/15 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#FAF5FF]/70">
            <span className="font-medium text-[#E8C68E]">Stack: </span>
            {project.stack.join(' · ')}
          </div>

          <button
            type="button"
            onClick={() => {
              const scope =
                project.category === 'WooCommerce'
                  ? 'WooCommerce Flagship Store'
                  : 'Custom Website Build';
              onClose();
              onInquire(scope);
            }}
            className="btn-orchid-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Similar Build</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function InteractiveCvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="violet-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-[#E8C68E]/40 p-7 md:p-10 print:max-h-none print:border-none print:bg-white print:text-black print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8C68E]/20 pb-6 print:hidden">
          <div>
            <p className="font-mono text-xs text-[#E8C68E]">Curriculum Vitae</p>
            <h2
              id="cv-modal-title"
              className="mt-1 font-display text-3xl font-semibold text-[#FAF5FF]"
            >
              {DEVELOPER_PROFILE.name}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-orchid-gradient inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFBD80]/30 bg-[#14061E]/90 text-[#FAF7F2] hover:border-[#DFBD80] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-8 text-sm text-[#FAF7F2]/85 print:text-black">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFBD80]/15 pb-5">
            <div>
              <p className="text-base font-semibold text-[#F6E8CE] print:text-black">
                {DEVELOPER_PROFILE.title}
              </p>
              <p className="mt-1 text-xs text-[#FAF7F2]/70 print:text-neutral-700">
                {DEVELOPER_PROFILE.location}
              </p>
            </div>
            <div className="text-right font-mono text-xs text-[#FAF7F2]/80 print:text-black space-y-1">
              <p>{DEVELOPER_PROFILE.email}</p>
              <p>{DEVELOPER_PROFILE.phone} · {DEVELOPER_PROFILE.linkedinHandle}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-[#FAF7F2] print:text-black">
              Professional Experience
            </h3>
            <div className="mt-4 space-y-5">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.period}
                  className="border-b border-[#DFBD80]/15 pb-4 last:border-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#FAF5FF] print:text-black">
                      {exp.role} — {exp.company}
                    </p>
                    <span className="font-mono text-xs tabular-nums text-[#E8C68E] print:text-neutral-700">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#FAF5FF]/78 print:text-neutral-800">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#FAF5FF] print:text-black">
                Core Technical Stack
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#FAF5FF]/80 print:text-neutral-800">
                {SKILLS.slice(0, 8).map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-2">
                    <span>{s.name}</span>
                    <span className="font-mono tabular-nums text-[#E8C68E] print:text-black">
                      {s.proficiency}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-[#FAF5FF] print:text-black">
                Education &amp; Credentials
              </h3>
              <ul className="mt-3 space-y-3 text-xs text-[#FAF5FF]/80 print:text-neutral-800">
                {CREDENTIALS.map((c) => (
                  <li key={c.title}>
                    <p className="font-semibold text-[#FAF5FF] print:text-black">
                      {c.title}
                    </p>
                    <p className="text-[#FAF5FF]/65 print:text-neutral-700">
                      {c.institution} · {c.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
