import { useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE, SECTION_ANCHORS, SectionId } from '../data/portfolioData';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenContact: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (section: SectionId) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#060609]/80">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 xl:px-10">
        {/* Left: Brand Name */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 sm:text-base"
        >
          {PROFILE.name}
        </button>

        {/* Right: Nav Links + Social Icons + Primary CTA */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <nav aria-label="Primary" className="flex items-center gap-4 lg:gap-5">
            {SECTION_ANCHORS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 lg:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-rose-500 transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-zinc-100 active:scale-[0.98]"
          >
            <span>Get in touch</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff4d1c] text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#08080c] px-5 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {SECTION_ANCHORS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#ff4d1c]" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
