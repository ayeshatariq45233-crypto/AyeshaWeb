import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  Check,
  ChevronDown,
  Copy,
  Download,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  FAQS,
  PRICING_TIERS,
} from '../data/portfolioData';
import type { SectionBoxId } from './HeroAndAbout';

type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AED';

const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; rate: number; label: string }
> = {
  USD: { symbol: '$', rate: 1, label: 'USD $' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP £' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR €' },
  AED: { symbol: 'AED ', rate: 3.67, label: 'AED' },
};

const BASE_ESTIMATE_OPTIONS = [
  {
    id: 'Custom Website Build',
    label: 'Custom WordPress Theme',
    baseUsd: 1800,
    baseWeeks: 3,
  },
  {
    id: 'WooCommerce Flagship Store',
    label: 'WooCommerce Store',
    baseUsd: 3200,
    baseWeeks: 5,
  },
  {
    id: 'Monthly Care & Speed Retainer',
    label: 'Speed & CWV Rescue',
    baseUsd: 1400,
    baseWeeks: 2,
  },
  {
    id: 'Headless WP + React',
    label: 'Headless WPGraphQL',
    baseUsd: 4200,
    baseWeeks: 6,
  },
];

const SCALE_TIERS = [
  { id: 'compact', label: '1–5 Pages / <25 SKUs', extraUsd: 0, extraWeeks: 0 },
  { id: 'growth', label: '6–15 Pages / <150 SKUs', extraUsd: 650, extraWeeks: 1 },
  { id: 'enterprise', label: '16+ Pages / Flagship', extraUsd: 1350, extraWeeks: 2 },
];

const ADDON_MODULES = [
  { id: 'multicurrency', label: 'Multi-Currency & Geo-VAT', usd: 480, weeks: 0.5 },
  { id: 'crm-sync', label: 'HubSpot / CRM Webhook Sync', usd: 420, weeks: 0.5 },
  { id: 'wpml-rtl', label: 'WPML Bilingual / RTL Setup', usd: 590, weeks: 1 },
  { id: 'block-pack', label: 'Custom Gutenberg Block Pack', usd: 540, weeks: 1 },
  { id: 'rush-sprint', label: 'Priority 14-Day Sprint', usd: 600, weeks: -1 },
];

const TIMEZONE_OPTIONS = [
  {
    id: 'London (GMT/BST)',
    overlap: '10:00 AM – 6:00 PM London time (Full workday overlap)',
  },
  {
    id: 'Dubai (GST)',
    overlap: '9:00 AM – 7:00 PM Dubai time (Same-day real-time overlap)',
  },
  {
    id: 'Berlin / Paris (CET)',
    overlap: '10:00 AM – 7:00 PM Central European time',
  },
  {
    id: 'New York / Toronto (EST)',
    overlap: '8:00 AM – 1:30 PM EST (Daily morning sprint window)',
  },
  {
    id: 'Sydney / Singapore (AEST/SGT)',
    overlap: '1:00 PM – 8:00 PM local time (Afternoon overlap)',
  },
];

const CALL_SLOTS = ['Morning Slot (09:30)', 'Midday Slot (13:00)', 'Afternoon Slot (16:30)'];
const STORAGE_KEY = 'ayesha_portfolio_last_inquiry_v1';

function formatCurrency(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = Math.round((usdAmount * cfg.rate) / 10) * 10;
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export function PricingEstimatorSection({
  onSelectTier,
  onApplyEstimate,
}: {
  onSelectTier: (scope: string) => void;
  onApplyEstimate: (payload: { scope: string; budget: string; summary: string }) => void;
}) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [estBaseId, setEstBaseId] = useState<string>('WooCommerce Flagship Store');
  const [estScaleId, setEstScaleId] = useState<string>('growth');
  const [estAddons, setEstAddons] = useState<string[]>(['crm-sync']);

  const selectedBase =
    BASE_ESTIMATE_OPTIONS.find((b) => b.id === estBaseId) ?? BASE_ESTIMATE_OPTIONS[0];
  const selectedScale =
    SCALE_TIERS.find((s) => s.id === estScaleId) ?? SCALE_TIERS[0];
  const selectedAddonObjs = ADDON_MODULES.filter((a) => estAddons.includes(a.id));

  const estimatedUsd =
    selectedBase.baseUsd +
    selectedScale.extraUsd +
    selectedAddonObjs.reduce((sum, a) => sum + a.usd, 0);

  const rawWeeks =
    selectedBase.baseWeeks +
    selectedScale.extraWeeks +
    selectedAddonObjs.reduce((sum, a) => sum + a.weeks, 0);
  const estimatedWeeks = Math.max(1.5, Math.round(rawWeeks * 2) / 2);

  const toggleAddon = (id: string) => {
    setEstAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyEstimate = () => {
    const scopeTarget =
      estBaseId === 'Headless WP + React' ? 'Custom Website Build' : estBaseId;
    const budgetBracket =
      estimatedUsd < 2500
        ? '$1,500 – $2,500'
        : estimatedUsd <= 5000
        ? '$2,500 – $5,000'
        : '$5,000 – $10,000+';

    const addonList =
      selectedAddonObjs.length > 0
        ? selectedAddonObjs.map((a) => a.label).join(', ')
        : 'Core architecture only';

    onApplyEstimate({
      scope: scopeTarget,
      budget: budgetBracket,
      summary: `Estimated Architecture: ${selectedBase.label} (${selectedScale.label})\nModules: ${addonList}\nEstimated Investment: ${formatCurrency(
        estimatedUsd,
        currency
      )} (${currency}) · Target Timeline: ~${estimatedWeeks} weeks`,
    });
  };

  const convertedTiers = PRICING_TIERS.map((tier) => {
    if (tier.id === 'Custom Website Build') {
      return { ...tier, displayPrice: formatCurrency(1800, currency) };
    }
    if (tier.id === 'WooCommerce Flagship Store') {
      return { ...tier, displayPrice: formatCurrency(3200, currency) };
    }
    return { ...tier, displayPrice: `${formatCurrency(450, currency)} / mo` };
  });

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#DFBD80]">
            11. Engagement Models &amp; Live Quote Configurator
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF7F2] md:text-4xl">
            Transparent international investment tiers.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Select pricing currency"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DFBD80]/25 bg-[#0D0814] p-1.5"
        >
          {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => {
            const active = currency === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => setCurrency(code)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#DFBD80] text-[#07040C] font-bold'
                    : 'text-[#FAF7F2]/75 hover:text-[#DFBD80]'
                }`}
              >
                {CURRENCY_CONFIG[code].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {convertedTiers.map((tier) => (
          <article
            key={tier.id}
            className={`atelier-card atelier-card-interactive flex flex-col justify-between rounded-2xl p-6 ${
              tier.featured ? 'border-[#DFBD80]/60' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs tabular-nums text-[#DFBD80]">
                  {tier.timeline}
                </span>
                {tier.featured && (
                  <span className="text-xs font-medium text-[#F4E6CA]">Most Popular</span>
                )}
              </div>

              <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#FAF7F2]">
                {tier.name}
              </h3>
              <p className="mt-1 text-xs text-[#FAF7F2]/70">{tier.idealFor}</p>

              <div className="mt-4 pb-4 border-b border-[#DFBD80]/15 flex items-baseline gap-2">
                <span className="text-xs text-[#FAF7F2]/65">From</span>
                <span className="font-mono text-2xl font-semibold tabular-nums text-[#FAF7F2]">
                  {tier.displayPrice}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-[#FAF7F2]/80">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFBD80]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectTier(tier.id)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  tier.featured ? 'btn-champagne-gold' : 'btn-champagne-outline'
                }`}
              >
                <span>Select {tier.name}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Live Scope & Quote Configurator */}
      <div className="mt-7 rounded-2xl border border-[#DFBD80]/30 bg-[#08040E] p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFBD80]/15 pb-5">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-[#DFBD80]">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Interactive Custom Scope Estimator</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF7F2]">
              Configure your exact build &amp; timeline in {currency}.
            </h3>
          </div>

          <div className="text-left md:text-right">
            <p className="text-xs text-[#FAF7F2]/65">Estimated Investment</p>
            <p className="font-mono text-3xl font-bold tabular-nums text-[#DFBD80]">
              {formatCurrency(estimatedUsd, currency)}
            </p>
            <p className="font-mono text-xs tabular-nums text-[#F4E6CA]">
              Est. Delivery: ~{estimatedWeeks} weeks
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#F4E6CA]">
                1. Choose Core Architecture
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BASE_ESTIMATE_OPTIONS.map((opt) => {
                  const active = opt.id === estBaseId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEstBaseId(opt.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#DFBD80] bg-[#181024] text-[#FAF7F2]'
                          : 'border-[#DFBD80]/18 bg-[#0D0814] text-[#FAF7F2]/75 hover:border-[#DFBD80]/45'
                      }`}
                    >
                      <span className="font-semibold">{opt.label}</span>
                      <span className="font-mono tabular-nums text-[#DFBD80]">
                        {formatCurrency(opt.baseUsd, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#F4E6CA]">
                2. Select Page / Product Scale
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SCALE_TIERS.map((scale) => {
                  const active = scale.id === estScaleId;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setEstScaleId(scale.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#DFBD80] bg-[#181024] text-[#FAF7F2]'
                          : 'border-[#DFBD80]/18 bg-[#0D0814] text-[#FAF7F2]/75 hover:border-[#DFBD80]/45'
                      }`}
                    >
                      <p className="font-semibold">{scale.label}</p>
                      <p className="mt-1 font-mono tabular-nums text-[#DFBD80]">
                        {scale.extraUsd === 0
                          ? 'Included'
                          : `+${formatCurrency(scale.extraUsd, currency)}`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DFBD80]/20 bg-[#0D0814] p-4">
            <div>
              <p className="text-xs font-semibold text-[#F4E6CA]">
                3. Optional Engineering Modules
              </p>
              <div className="mt-2.5 space-y-2">
                {ADDON_MODULES.map((mod) => {
                  const selected = estAddons.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleAddon(mod.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#DFBD80]/60 bg-[#181024] text-[#FAF7F2]'
                          : 'border-[#DFBD80]/15 bg-[#08040E] text-[#FAF7F2]/75 hover:border-[#DFBD80]/40'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            selected
                              ? 'border-[#DFBD80] bg-[#DFBD80] text-[#07040C]'
                              : 'border-[#DFBD80]/45'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                        <span className="truncate">{mod.label}</span>
                      </span>
                      <span className="font-mono tabular-nums text-[#DFBD80] shrink-0">
                        +{formatCurrency(mod.usd, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DFBD80]/15">
              <button
                type="button"
                onClick={handleApplyEstimate}
                className="btn-champagne-gold w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lock Estimate &amp; Open Inquiry Box</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="text-[#191221]">
      <div className="text-center">
        <p className="font-mono text-xs tabular-nums tracking-wider text-[#8A6220]">
          12. Frequently Asked Questions
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#191221] md:text-4xl">
          Clear answers before we begin.
        </h2>
      </div>

      <div className="mx-auto mt-8 max-w-4xl space-y-3.5">
        {FAQS.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={faq.question} className="ivory-card rounded-xl overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer hover:bg-[#FAF6EE]/80 transition-colors"
              >
                <span className="text-sm font-semibold text-[#191221] md:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#8A6220] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#8A6220]/15 px-6 pb-4 pt-3 text-sm leading-relaxed text-[#463B52]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface ContactSectionProps {
  selectedScope: string;
  onSelectScope: (scope: string) => void;
  prefilledBudget?: string;
  prefilledMessage?: string;
}

export function ContactSection({
  selectedScope,
  onSelectScope,
  prefilledBudget,
  prefilledMessage,
}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [timezone, setTimezone] = useState<string>(TIMEZONE_OPTIONS[0].id);
  const [preferredSlot, setPreferredSlot] = useState<string>(CALL_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState(prefilledBudget || '$2,500 – $5,000');
  const [message, setMessage] = useState(prefilledMessage || '');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledBudget) setBudget(prefilledBudget);
  }, [prefilledBudget]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmitted(false);
    }
  }, [prefilledMessage]);

  useEffect(() => {
    if (prefilledMessage) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          name?: string;
          email?: string;
          company?: string;
          budget?: string;
          message?: string;
          timezone?: string;
          preferredSlot?: string;
        };
        if (parsed.name && parsed.email && parsed.message) {
          setName(parsed.name);
          setEmail(parsed.email);
          setCompany(parsed.company ?? '');
          setBudget(parsed.budget ?? '$2,500 – $5,000');
          setMessage(parsed.message);
          if (parsed.timezone) setTimezone(parsed.timezone);
          if (parsed.preferredSlot) setPreferredSlot(parsed.preferredSlot);
        }
      }
    } catch {
      // Ignore storage error
    }
  }, [prefilledMessage]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please provide your name, email address, and brief project details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          name,
          email,
          company,
          budget,
          message,
          timezone,
          preferredSlot,
          selectedScope,
        })
      );
    } catch {
      // Ignore storage error
    }
    setSubmitted(true);
  };

  const handleDownloadBrief = () => {
    const content = [
      'PROJECT BRIEF — AYESHA TARIQ (WORDPRESS ATELIER)',
      '=================================================',
      `Client Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || 'N/A'}`,
      `Selected Scope: ${selectedScope}`,
      `Estimated Budget: ${budget}`,
      `Client Timezone & Slot: ${timezone} · ${preferredSlot}`,
      '',
      'Project Overview:',
      message,
      '',
      `Direct Contact: ${DEVELOPER_PROFILE.email} | ${DEVELOPER_PROFILE.phone}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `WordPress-Project-Brief-${(company || name || 'Client')
      .replace(/[^a-z0-9]+/gi, '-')
      .toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const activeTz =
    TIMEZONE_OPTIONS.find((tz) => tz.id === timezone) ?? TIMEZONE_OPTIONS[0];

  return (
    <div className="grid grid-cols-1 gap-9 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
            13. Start a Project
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
            Ready to build your WordPress flagship?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF5FF]/78">
            Share your project goals, URL, or Figma link. Responses ship within one business day.
          </p>
        </div>

        <div className="rounded-xl border border-[#DFBD80]/20 bg-[#08040E] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#DFBD80]">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            <span>Check Live Timezone Overlap</span>
          </div>
          <select
            aria-label="Select your city timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="mt-2.5 w-full rounded-lg border border-[#DFBD80]/25 bg-[#100918] px-3 py-2 text-xs text-[#FAF7F2] focus:border-[#DFBD80] focus:outline-none"
          >
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={tz.id} value={tz.id}>
                {tz.id}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-[#FAF7F2]/80">{activeTz.overlap}</p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {CALL_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setPreferredSlot(slot)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  preferredSlot === slot
                    ? 'bg-[#DFBD80] text-[#07040C] font-bold'
                    : 'border border-[#DFBD80]/25 text-[#FAF7F2]/80 hover:border-[#DFBD80]/60'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#DFBD80]/20 bg-[#08040E] p-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#FAF7F2]/70">Direct Email</p>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="mt-0.5 block truncate text-sm font-semibold text-[#FAF7F2] hover:text-[#DFBD80] transition-colors"
            >
              {DEVELOPER_PROFILE.email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFBD80]/30 bg-[#120A1C] px-3 py-2 text-xs font-medium text-[#F4E6CA] hover:border-[#DFBD80]/70 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#DFBD80]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-[#DFBD80]/20 bg-[#08040E] p-4 flex flex-wrap items-center justify-between gap-4">
          <a
            href={`tel:${DEVELOPER_PROFILE.phone}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF7F2] hover:text-[#DFBD80] transition-colors font-mono tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
            <span>{DEVELOPER_PROFILE.phone}</span>
          </a>
          <a
            href={`https://${DEVELOPER_PROFILE.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF7F2] hover:text-[#DFBD80] transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#DFBD80]" aria-hidden="true" />
            <span>{DEVELOPER_PROFILE.linkedinHandle}</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-[#DFBD80]/25 bg-[#08040E] p-6 md:p-7">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DFBD80]/50 bg-[#1E0B2B] text-[#DFBD80]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#FAF7F2]">
                Project Brief Ready for Ayesha Tariq
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#FAF7F2]/75">
                Thank you, {name}. Your scope ({selectedScope}) and preferred {timezone} (
                {preferredSlot}) window are saved.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
                    `WordPress Inquiry: ${selectedScope} — ${company || name}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nCompany: ${company || 'N/A'}\nScope: ${selectedScope}\nBudget: ${budget}\nTimezone & Slot: ${timezone} (${preferredSlot})\n\n${message}`
                  )}`}
                  className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  className="btn-champagne-outline inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#DFBD80]" aria-hidden="true" />
                  <span>Download Brief (.txt)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#DFBD80]/30 px-5 py-3 text-sm font-medium text-[#FAF7F2]/85 hover:border-[#DFBD80]/60 cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F6E8CE]/90"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Vance"
                    className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#DFBD80] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F6E8CE]/90"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@company.com"
                    className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#DFBD80] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-[#F6E8CE]/90"
                  >
                    Company / Brand
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#DFBD80] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-xs font-medium text-[#F6E8CE]/90"
                  >
                    Engagement Scope
                  </label>
                  <select
                    id="contact-scope"
                    value={selectedScope}
                    onChange={(e) => onSelectScope(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-3 py-2.5 text-sm text-[#FAF7F2] focus:border-[#DFBD80] focus:outline-none"
                  >
                    <option value="Custom Website Build">Custom Website Build</option>
                    <option value="WooCommerce Flagship Store">
                      WooCommerce Flagship Store
                    </option>
                    <option value="Monthly Care & Speed Retainer">
                      Monthly Care &amp; Speed Retainer
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-medium text-[#F6E8CE]/90"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-3 py-2.5 text-sm text-[#FAF7F2] focus:border-[#DFBD80] focus:outline-none"
                  >
                    <option value="$1,500 – $2,500">$1,500 – $2,500</option>
                    <option value="$2,500 – $5,000">$2,500 – $5,000</option>
                    <option value="$5,000 – $10,000+">$5,000 – $10,000+</option>
                    <option value="Monthly Retainer ($450+/mo)">
                      Monthly Retainer ($450+/mo)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F6E8CE]/90"
                >
                  Project Overview &amp; Target Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, existing URL (if redesigning), or use the Quote Estimator box to pre-fill..."
                  className="mt-1.5 w-full rounded-lg border border-[#DFBD80]/20 bg-[#14061E] px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#DFBD80] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#FDA4AF]">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[#FAF7F2]/60">
                  Protected by NDA upon request · Response within 24h
                </span>
                <button
                  type="submit"
                  className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Prepare &amp; Save Inquiry</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PortfolioFooter({
  onOpenSection,
  onOpenCv,
}: {
  onOpenSection: (id: SectionBoxId) => void;
  onOpenCv: () => void;
}) {
  return (
    <footer className="border-t border-[#DFBD80]/20 bg-[#14061E] py-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-10"
      >
        <div>
          <p className="font-display text-2xl font-semibold text-[#FAF7F2]">Ayesha Tariq</p>
          <p className="mt-1 text-xs text-[#FAF7F2]/65">
            WordPress &amp; WooCommerce Atelier · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#FAF7F2]/80">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => onOpenSection('about')}
            className="hover:text-[#DFBD80] transition-colors cursor-pointer"
          >
            About
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => onOpenSection('speed-lab')}
            className="hover:text-[#DFBD80] transition-colors cursor-pointer"
          >
            Speed Lab
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => onOpenSection('projects')}
            className="hover:text-[#DFBD80] transition-colors cursor-pointer"
          >
            Projects
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => onOpenSection('pricing')}
            className="hover:text-[#DFBD80] transition-colors cursor-pointer"
          >
            Quote Estimator
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={onOpenCv}
            className="hover:text-[#DFBD80] transition-colors cursor-pointer"
          >
            Interactive CV
          </motion.button>
        </div>
      </motion.div>
    </footer>
  );
}
