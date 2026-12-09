import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenRsvp: () => void;
  onOpenFeature?: (featureKey: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRsvp }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent ${
        scrolled ? 'py-4 bg-[#0e100f]/90' : 'py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-8">
        {/* Zone 1: Original Geometric Prism Logo + Wordmark */}
        <a
          href="#"
          className="flex items-center gap-3 text-white hover:text-[#e5c158] transition-colors whitespace-nowrap shrink-0"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M24 4L42 38H6L24 4Z"
              stroke="#e5c158"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M24 15L32.5 32.5H15.5L24 15Z"
              fill="#fffce1"
            />
          </svg>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
            Apex ’26
          </span>
        </a>

        {/* Zone 2: 4 Simple Single-Line Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#e5e2d5] font-medium">
          <a
            href="#featured-systems"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Systems
          </a>
          <a
            href="#scroll-demo"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Workflow
          </a>
          <a
            href="#projects"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#achievements"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Honors
          </a>
        </nav>

        {/* Zone 3: 1 Clean Primary CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenRsvp}
            className="px-5 py-2.5 rounded-sm bg-[#fffce1] text-[#0e100f] hover:bg-[#e5c158] font-semibold text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            RSVP Pass
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 bg-transparent text-[#fffce1] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0e100f]/95 px-6 py-6 flex flex-col gap-5">
          <a
            href="#featured-systems"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#fffce1] hover:text-[#e5c158]"
          >
            Systems
          </a>
          <a
            href="#scroll-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#fffce1] hover:text-[#e5c158]"
          >
            Workflow
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#fffce1] hover:text-[#e5c158]"
          >
            Projects
          </a>
          <a
            href="#achievements"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#fffce1] hover:text-[#e5c158]"
          >
            Honors
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenRsvp();
            }}
            className="w-full py-3 rounded-sm bg-[#e5c158] text-[#0e100f] font-semibold text-xs uppercase tracking-widest text-center cursor-pointer"
          >
            RSVP Pass
          </button>
        </div>
      )}
    </header>
  );
};
