import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  EXPERIENCES,
  SERVICES,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';

const SKILL_TABS: SkillCategory[] = [
  'All',
  'WordPress Core',
  'WooCommerce & PHP',
  'Frontend & UI',
  'Performance & DevOps',
];

const RIGHT_MOVING_ITEMS = [
  '01. Custom Gutenberg & FSE Themes',
  'ACF Pro Flexible Architecture',
  '02. WooCommerce Storefronts',
  'Figma to Pixel-Accurate WordPress',
  'Theme.json Design Tokens',
  'WCAG AA Semantic Markup',
];

const LEFT_MOVING_ITEMS = [
  '03. Core Web Vitals Under 1.2s',
  'Redis & Cloudflare Edge Caching',
  '04. Custom PHP 8.2 Plugins',
  'REST API & HubSpot Webhooks',
  'WooCommerce HPOS & Stripe Express',
  'Headless WPGraphQL Builds',
];

const SKILL_BLUEPRINTS: Record<string, { title: string; language: string; snippet: string }> = {
  'Custom Theme & Block Development': {
    title: 'theme.json — Design Token & Fluid Type Lock',
    language: 'json',
    snippet: `{
  "version": 3,
  "settings": {
    "appearanceTools": false,
    "typography": {
      "fluid": true,
      "fontFamilies": [{ "name": "Display", "slug": "display" }]
    },
    "layout": { "contentSize": "760px", "wideSize": "1240px" }
  }
}`,
  },
  'WooCommerce Hooks & Checkout': {
    title: 'woocommerce-bundle-discount.php — HPOS Compatible',
    language: 'php',
    snippet: `add_action( 'woocommerce_cart_calculate_fees', function( WC_Cart $cart ) {
  if ( is_admin() && ! defined( 'DOING_AJAX' ) ) return;
  if ( $cart->get_cart_contents_count() >= 3 ) {
    $discount = $cart->get_subtotal() * 0.15;
    $cart->add_fee( __( '3-Step Atelier Bundle (-15%)', 'atelier' ), -$discount );
  }
} );`,
  },
  'Core Web Vitals & Caching Stack': {
    title: 'asset-pruning.php — Strip Cart Fragments & Bloat',
    language: 'php',
    snippet: `add_action( 'wp_enqueue_scripts', function() {
  if ( ! is_cart() && ! is_checkout() ) {
    wp_dequeue_script( 'wc-cart-fragments' );
    wp_dequeue_style( 'wp-block-library' );
  }
}, 99 );`,
  },
  'WordPress REST API & WPGraphQL': {
    title: 'hubspot-sync.php — Nonce & Signature Verified Endpoint',
    language: 'php',
    snippet: `register_rest_route( 'atelier/v1', '/lead-sync', [
  'methods'             => 'POST',
  'permission_callback' => fn( $req ) => wp_verify_nonce( $req->get_header( 'X-WP-Nonce' ), 'wp_rest' ),
  'callback'            => [ Atelier_CRM_Bridge::class, 'dispatch_to_hubspot' ],
] );`,
  },
};

const DEFAULT_BLUEPRINT = {
  title: 'wp-production-standards.php — Clean Modular Enqueue',
  language: 'php',
  snippet: `add_action( 'wp_enqueue_scripts', function() {
  wp_enqueue_style(
    'atelier-core',
    get_theme_file_uri( 'assets/css/core.min.css' ),
    [],
    wp_get_theme()->get( 'Version' )
  );
} );`,
};

export function ServicesSection({
  onSelectService,
}: {
  onSelectService: (engagement: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
            02. Core Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
            Specialized WordPress engineering tailored for commercial outcomes.
          </h2>
        </div>
        <p className="max-w-md text-xs text-[#FAF5FF]/70">
          Every engagement includes staging QA, clean documentation, and full code ownership.
        </p>
      </div>

      {/* Opposing Kinetic Capability Tracks (Top moves Right, Bottom moves Left) */}
      <div className="kinetic-track mt-7 space-y-2.5 overflow-hidden rounded-xl border border-[#DFBD80]/20 bg-[#0B0612] py-3.5">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-right items-center whitespace-nowrap text-xs font-medium tracking-wide text-[#F4E6CA]/90">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {RIGHT_MOVING_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center">
                    <span className="px-5">{item}</span>
                    <span aria-hidden="true" className="text-[#DFBD80]/75">
                      →
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-left items-center whitespace-nowrap text-xs font-medium tracking-wide text-[#DFBD80]/85">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {LEFT_MOVING_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center">
                    <span aria-hidden="true" className="text-[#DFBD80]/65">
                      ←
                    </span>
                    <span className="px-5">{item}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SERVICES.map((service) => (
          <article
            key={service.index}
            className="violet-glass violet-glass-interactive flex flex-col justify-between rounded-2xl p-6 md:p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm font-semibold tabular-nums text-[#E8C68E]">
                  {service.index}.
                </span>
                <span className="text-xs text-[#E9D5FF]/80">{service.engagement}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#FAF5FF]">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF5FF]/78">
                {service.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#E8C68E]/15 pt-4 text-xs text-[#FAF5FF]/85">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8C68E]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DFBD80]/15">
              <button
                type="button"
                onClick={() => onSelectService(service.engagement)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4E6CA] transition-colors hover:text-[#DFBD80] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire about this service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [activeSkillTab, setActiveSkillTab] = useState<SkillCategory>('All');
  const [skillQuery, setSkillQuery] = useState('');
  const [selectedSkillName, setSelectedSkillName] = useState<string>(SKILLS[0].name);
  const [copiedCode, setCopiedCode] = useState(false);

  const normalizedQuery = skillQuery.trim().toLowerCase();
  const filteredSkills = SKILLS.filter((skill) => {
    const matchesTab = activeSkillTab === 'All' || skill.category === activeSkillTab;
    const matchesSearch =
      !normalizedQuery ||
      skill.name.toLowerCase().includes(normalizedQuery) ||
      skill.detail.toLowerCase().includes(normalizedQuery) ||
      skill.category.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesSearch;
  });

  const activeSkill =
    SKILLS.find((s) => s.name === selectedSkillName) ?? filteredSkills[0] ?? SKILLS[0];
  const blueprint = SKILL_BLUEPRINTS[activeSkill.name] ?? DEFAULT_BLUEPRINT;

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(blueprint.snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="text-[#191221]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs tabular-nums tracking-wider text-[#8A6220]">
            03. Technical Stack &amp; Code Inspector
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#191221] md:text-4xl">
            Production skills across the full WordPress lifecycle.
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A6220]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder="Search PHP, WooCommerce..."
              aria-label="Search technical skills"
              className="w-full sm:w-52 rounded-xl border border-[#8A6220]/25 bg-white py-2.5 pl-9 pr-8 text-xs text-[#191221] placeholder:text-[#5D4F69]/55 shadow-sm focus:border-[#8A6220] focus:outline-none"
            />
            {skillQuery && (
              <button
                type="button"
                onClick={() => setSkillQuery('')}
                aria-label="Clear skill search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5D4F69] hover:text-[#191221] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#8A6220]/20 bg-white p-1.5 shadow-sm"
          >
            {SKILL_TABS.map((tab) => {
              const active = activeSkillTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveSkillTab(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#191221] text-[#DFBD80] shadow-sm'
                      : 'text-[#5D4F69] hover:text-[#191221]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredSkills.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#8A6220]/20 bg-white p-8 text-center">
          <p className="text-sm font-medium text-[#463B52]">
            No skills matched “{skillQuery}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setSkillQuery('');
              setActiveSkillTab('All');
            }}
            className="mt-3 text-xs font-semibold text-[#8A6220] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const isInspected = activeSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkillName(skill.name)}
                className={`ivory-card rounded-xl p-5 text-left cursor-pointer ${
                  isInspected ? 'ring-2 ring-[#8A6220] border-[#8A6220]/60' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium text-[#8A6220]">
                    {skill.category}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#191221]">
                    {skill.proficiency}%
                  </span>
                </div>

                <h3 className="mt-2 text-sm font-bold text-[#191221]">{skill.name}</h3>

                <p className="mt-1 text-xs leading-relaxed text-[#463B52]">
                  {skill.detail}
                </p>

                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7D6]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.proficiency}%` }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#8A6220] via-[#C79E59] to-[#DFBD80]"
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-7 overflow-hidden rounded-2xl border border-[#E8C68E]/35 bg-[#10061D] p-6 text-[#FAF5FF] shadow-[0_24px_48px_-24px_rgba(20,8,35,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8C68E]/20 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8C68E]/30 bg-[#1B0A2E] text-[#E8C68E]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#E8C68E]">
                Production Code Sample · {activeSkill.name}
              </p>
              <p className="text-sm font-semibold text-[#FAF5FF] truncate">
                {blueprint.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopySnippet}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8C68E]/35 bg-[#1B0A2E] px-3.5 py-2 text-xs font-medium text-[#F9EAD1] hover:border-[#E8C68E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E8C68E]" />
                <span>Copied Snippet</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-[#E9D5FF]">
          <code>{blueprint.snippet}</code>
        </pre>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="font-mono text-xs tabular-nums tracking-wider text-[#E8C68E]">
          04. Experience
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF5FF] md:text-4xl">
          Four+ years shipping production WordPress platforms.
        </h2>
      </div>

      <div className="mt-8 space-y-5">
        {EXPERIENCES.map((exp) => (
          <article
            key={`${exp.period}-${exp.role}`}
            className="violet-glass violet-glass-interactive rounded-2xl p-6 md:p-7"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-sm font-medium tabular-nums text-[#E8C68E]">
                  {exp.period}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF5FF]">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#E9D5FF]/90">
                  {exp.company}
                </p>
                <p className="mt-1 text-xs text-[#FAF5FF]/60">{exp.location}</p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm leading-relaxed text-[#FAF5FF]/85">
                  {exp.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#E8C68E]/15 pt-4 text-xs text-[#FAF5FF]/78">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8C68E]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
