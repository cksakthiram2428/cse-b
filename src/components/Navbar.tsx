import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenRsvp?: () => void;
  onOpenFeature?: (featureKey: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4 surface-concrete' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-8">
        {/* Zone 1: Original Geometric Prism Logo + Wordmark */}
        <a
          href="#"
          className="flex items-center gap-3 text-[#F1EDE4] hover:text-[#C4C0B6] transition-colors whitespace-nowrap shrink-0"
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
              stroke="#F1EDE4"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M24 15L32.5 32.5H15.5L24 15Z"
              fill="#F1EDE4"
            />
            <circle cx="24" cy="4" r="2.8" fill="#E05336" />
          </svg>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
            Apex ’26
          </span>
        </a>

        {/* Zone 2: 4 Simple Single-Line Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#C4C0B6] font-medium">
          <a
            href="#featured-systems"
            className="hover:text-[#F1EDE4] transition-colors whitespace-nowrap shrink-0"
          >
            Systems
          </a>
          <a
            href="#scroll-demo"
            className="hover:text-[#F1EDE4] transition-colors whitespace-nowrap shrink-0"
          >
            Workflow
          </a>
          <a
            href="#projects"
            className="hover:text-[#F1EDE4] transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#achievements"
            className="hover:text-[#F1EDE4] transition-colors whitespace-nowrap shrink-0"
          >
            Honors
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 bg-transparent text-[#F1EDE4] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 surface-concrete px-6 py-6 flex flex-col gap-5">
          <a
            href="#featured-systems"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#F1EDE4] hover:text-[#C4C0B6]"
          >
            Systems
          </a>
          <a
            href="#scroll-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#F1EDE4] hover:text-[#C4C0B6]"
          >
            Workflow
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#F1EDE4] hover:text-[#C4C0B6]"
          >
            Projects
          </a>
          <a
            href="#achievements"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-display text-[#F1EDE4] hover:text-[#C4C0B6]"
          >
            Honors
          </a>
        </div>
      )}
    </header>
  );
};
