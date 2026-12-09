import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { SectionBoxId } from './HeroAndAbout';

interface NavbarProps {
  onOpenSection: (id: SectionBoxId) => void;
}

const NAV_LINKS: { label: string; target: SectionBoxId }[] = [
  { label: 'About', target: 'about' },
  { label: 'Work', target: 'projects' },
  { label: 'Speed Lab', target: 'speed-lab' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'Contact', target: 'contact' },
];

export function Navbar({ onOpenSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFBD80]/20 bg-[#14061E]/96">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#FAF7F2] whitespace-nowrap shrink-0 hover:text-[#DFBD80] transition-colors"
        >
          Ayesha Tariq
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FAF7F2]/85"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => onOpenSection(link.target)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#DFBD80] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#DFBD80] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary champagne-gold action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenSection('contact')}
            className="btn-champagne-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#DFBD80]/30 bg-[#1E0B2B] p-2 text-[#FAF7F2] hover:border-[#DFBD80]/70 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#DFBD80]/15 bg-[#14061E] px-6 py-4"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSection(link.target);
                }}
                className="py-2 text-left text-base font-medium text-[#FAF7F2]/85 hover:text-[#DFBD80] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
