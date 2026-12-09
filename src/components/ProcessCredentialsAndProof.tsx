import { useState } from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Quote,
} from 'lucide-react';
import {
  CREDENTIALS,
  PROCESS_STEPS,
  TESTIMONIALS,
} from '../data/portfolioData';

const STAGE_DETAILS: Record<
  string,
  { deliverables: string[]; clientChecklist: string[] }
> = {
  '01': {
    deliverables: [
      'Full plugin, database autoload & Core Web Vitals baseline audit',
      'Written technical architecture plan & fixed milestone calendar',
      'SEO URL preservation map & third-party API scope confirmation',
    ],
    clientChecklist: [
      'Share current WordPress admin or Figma design file link',
      'Confirm target launch window and regional currencies',
    ],
  },
  '02': {
    deliverables: [
      'theme.json typography, spacing & color token lock',
      'Custom post types & ACF Pro / Gutenberg block schema blueprint',
      'WooCommerce tax, shipping zone & payment gateway flow spec',
    ],
    clientChecklist: [
      'Approve wireframe & editorial field structure',
      'Provide brand imagery, copy decks & legal policy pages',
    ],
  },
  '03': {
    deliverables: [
      'Clean PHP 8.2 theme & modular Gutenberg block development',
      'Private password-protected staging URL updated every 48h',
      'Async Loom sprint walkthrough videos after each milestone',
    ],
    clientChecklist: [
      'Review staging link & leave consolidated milestone notes',
      'Test sample CRM form / WooCommerce sandbox checkout flow',
    ],
  },
  '04': {
    deliverables: [
      'Cross-browser QA (Chrome, Safari, iOS & Android viewports)',
      'Critical CSS inlining, AVIF media compression & Redis tuning',
      'WCAG AA contrast check & security CSP header hardening',
    ],
    clientChecklist: [
      'Verify final copy, product SKUs & pricing rules on staging',
      'Approve final Lighthouse 90+ performance test report',
    ],
  },
  '05': {
    deliverables: [
      'Zero-downtime DNS cutover & SSL / 301 redirect verification',
      'Recorded custom WordPress editorial Loom library for your team',
      '30–45 day post-launch warranty & full repository handover',
    ],
    clientChecklist: [
      'Grant temporary Cloudflare or domain registrar DNS access',
      'Complete final post-launch walkthrough with your marketing team',
    ],
  },
};

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<string>('01');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const selectedStage =
    PROCESS_STEPS.find((item) => item.step === activeStep) ?? PROCESS_STEPS[0];
  const stageMeta = STAGE_DETAILS[selectedStage.step] ?? STAGE_DETAILS['01'];

  const toggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = stageMeta.clientChecklist.filter(
    (item) => checkedItems[`${selectedStage.step}-${item}`]
  ).length;

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
            08. Delivery Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
            A structured five-stage workflow built for remote clarity.
          </h2>
        </div>
        <p className="text-xs text-[#E9D5FF]/75">
          Click any stage to inspect deliverables &amp; client readiness tasks.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-5">
        {PROCESS_STEPS.map((item) => {
          const isSelected = item.step === selectedStage.step;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(item.step)}
              aria-pressed={isSelected}
                className={`atelier-card flex flex-col justify-between rounded-2xl p-4 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#DFBD80]/80 bg-[#171022] shadow-[0_0_28px_-12px_rgba(223,189,128,0.35)]'
                  : 'hover:border-[#DFBD80]/45 opacity-85 hover:opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#DFBD80]' : 'text-[#F4E6CA]/70'
                    }`}
                  >
                    {item.step}.
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#FAF7F2]/70">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#FAF7F2]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#FAF7F2]/75">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-[#DFBD80]/20 bg-[#08040E] p-5 md:p-7">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#DFBD80]">
              Stage {selectedStage.step} Deliverables · {selectedStage.duration}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF7F2]">
              {selectedStage.title}
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#FAF7F2]/85">
              {stageMeta.deliverables.map((deliv) => (
                <li key={deliv} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DFBD80]"
                    aria-hidden="true"
                  />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[#DFBD80]/20 bg-[#100918] p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[#F4E6CA]">
                Interactive Client Readiness Checklist
              </p>
              <span className="font-mono text-xs tabular-nums text-[#DFBD80]">
                {completedCount} / {stageMeta.clientChecklist.length} ready
              </span>
            </div>

            <div className="mt-3.5 space-y-2">
              {stageMeta.clientChecklist.map((task) => {
                const key = `${selectedStage.step}-${task}`;
                const done = Boolean(checkedItems[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleChecklistItem(key)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                      done
                        ? 'border-[#DFBD80]/55 bg-[#171022] text-[#FAF7F2]'
                        : 'border-[#DFBD80]/15 bg-[#08040E] text-[#FAF7F2]/75 hover:border-[#DFBD80]/40'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        done
                          ? 'border-[#DFBD80] bg-[#DFBD80] text-[#07040C]'
                          : 'border-[#DFBD80]/45'
                      }`}
                    >
                      {done && <Check className="h-3 w-3" />}
                    </span>
                    <span className={done ? 'line-through opacity-75' : ''}>{task}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CredentialsSection() {
  return (
    <div className="text-[#191221]">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tabular-nums tracking-wider text-[#8A6220]">
          09. Education &amp; Certifications
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#191221] md:text-4xl">
          Academic foundation paired with modern ecosystem credentials.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {CREDENTIALS.map((cred) => {
          const Icon = cred.type === 'Education' ? GraduationCap : Award;
          return (
            <article key={cred.title} className="ivory-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A6220]">
                  <Icon className="h-4 w-4 text-[#8A6220]" aria-hidden="true" />
                  <span>{cred.type}</span>
                </span>
                <span className="font-mono text-xs font-medium tabular-nums text-[#5D4F69]">
                  {cred.period}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#191221]">
                {cred.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#8A6220]">
                {cred.institution}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#463B52]">
                {cred.detail}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);
  const spotlightTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
            10. Client Outcomes
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
            Trusted by founders and digital leads worldwide.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous client review"
            onClick={() =>
              setActiveTestimonialIdx((prev) =>
                prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C68E]/35 bg-[#150824] text-[#F9EAD1] hover:border-[#E8C68E] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-2 font-mono text-xs tabular-nums text-[#E8C68E]">
            0{activeTestimonialIdx + 1} / 0{TESTIMONIALS.length}
          </span>
          <button
            type="button"
            aria-label="Next client review"
            onClick={() =>
              setActiveTestimonialIdx((prev) =>
                prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C68E]/35 bg-[#150824] text-[#F9EAD1] hover:border-[#E8C68E] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <figure className="mt-7 rounded-2xl border border-[#E8C68E]/35 bg-[#090312]/75 p-6 md:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Quote className="h-6 w-6 text-[#E8C68E]" aria-hidden="true" />
            <blockquote className="mt-3 font-display text-2xl leading-snug text-[#FAF5FF] md:text-3xl">
              “{spotlightTestimonial.quote}”
            </blockquote>
          </div>
          <figcaption className="lg:col-span-4 rounded-xl border border-[#E8C68E]/20 bg-[#120620]/85 p-5">
            <p className="font-mono text-xs tabular-nums text-[#E8C68E]">
              {spotlightTestimonial.outcome}
            </p>
            <p className="mt-2.5 text-base font-semibold text-[#FAF5FF]">
              {spotlightTestimonial.name}
            </p>
            <p className="mt-1 text-xs text-[#FAF5FF]/70">
              {spotlightTestimonial.role} · {spotlightTestimonial.organization}
            </p>
            <p className="mt-1 text-xs text-[#DFBD80]">{spotlightTestimonial.region}</p>
          </figcaption>
        </div>
      </figure>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => {
          const selected = idx === activeTestimonialIdx;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveTestimonialIdx(idx)}
              className={`violet-glass rounded-xl p-5 text-left transition-all cursor-pointer ${
                selected
                  ? 'border-[#E8C68E]/70 bg-[#220F3A]/90'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <p className="font-mono text-xs tabular-nums text-[#E8C68E]">
                {item.outcome}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#FAF5FF]">{item.name}</p>
              <p className="text-xs text-[#FAF5FF]/70">
                {item.role} · {item.region}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
