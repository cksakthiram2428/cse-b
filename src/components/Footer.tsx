import React from 'react';
import { LineByLineReveal } from './ScrollMotionPrimitives';

interface FooterProps {
  onOpenFeature: (featureKey: string) => void;
  onOpenRsvp: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFeature, onOpenRsvp }) => {
  return (
    <footer className="relative z-20 border-t border-[#fffce1]/12 bg-[#0a0c0b]/95 pt-16 pb-12 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 pb-10 border-b border-[#fffce1]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-medium mb-2">
              Convocation Ceremony · May 2026
            </p>
            <LineByLineReveal
              lines={['Apex Academy Class of 2026']}
              className="text-2xl sm:text-4xl font-bold text-[#fffce1]"
            />
          </div>
          <button
            onClick={onOpenRsvp}
            className="self-start lg:self-auto px-6 py-3 rounded-full bg-[#d4af37] hover:bg-[#fffce1] text-[#0e100f] font-semibold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
          >
            Reserve Ceremony Pass
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h4 className="font-display text-lg font-bold text-[#fffce1] mb-3">Apex Convocation</h4>
            <p className="text-xs text-[#9e9d8e] leading-relaxed">
              Department of Computer Science & Engineering Showcase. Celebrating capstone builds, open research, and graduating excellence.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37] mb-4">
              Exhibition
            </h4>
            <ul className="space-y-2.5 text-xs text-[#fffce1]/75">
              <li><a href="#scroll-demo" className="hover:text-[#fffce1] transition-colors">Workflow Demo</a></li>
              <li><a href="#projects" className="hover:text-[#fffce1] transition-colors">Capstone Projects</a></li>
              <li><a href="#achievements" className="hover:text-[#fffce1] transition-colors">Class Achievements</a></li>
              <li><a href="#valedictorian" className="hover:text-[#fffce1] transition-colors">Valedictorian Address</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37] mb-4">
              Governance & Privacy
            </h4>
            <ul className="space-y-2.5 text-xs text-[#fffce1]/75">
              <li><button onClick={() => onOpenFeature('privacy')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Privacy Policy</button></li>
              <li><button onClick={() => onOpenFeature('terms')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Terms & Conditions</button></li>
              <li><button onClick={() => onOpenFeature('security')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Secrets & HTTPS Security</button></li>
              <li><button onClick={() => onOpenFeature('cookie')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Cookie Preferences</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37] mb-4">
              Platform Diagnostics
            </h4>
            <ul className="space-y-2.5 text-xs text-[#fffce1]/75">
              <li><button onClick={() => onOpenFeature('seo')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Meta, Social Card & Favicon</button></li>
              <li><button onClick={() => onOpenFeature('sitemap')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Sitemap, Robots & Alt Text</button></li>
              <li><button onClick={() => onOpenFeature('performance')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Load Speed & Image Optimization</button></li>
              <li><button onClick={() => onOpenFeature('accessibility')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Contrast & Mobile Check</button></li>
              <li><button onClick={() => onOpenFeature('links')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Link Health & Custom 404</button></li>
              <li><button onClick={() => onOpenFeature('analytics')} className="hover:text-[#fffce1] transition-colors text-left cursor-pointer">Analytics & MCP Inspector</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#fffce1]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9e9d8e]">
          <p>© 2026 Apex Academy Department of Computer Science & Engineering.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onOpenFeature('mcp')}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              MotionSites MCP
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onOpenFeature('404')}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              Preview 404 Page
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
