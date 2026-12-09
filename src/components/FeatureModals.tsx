import React, { useState, useEffect } from 'react';
import {
  X,
  Shield,
  FileText,
  CheckCircle2,
  BarChart3,
  Globe,
  Activity,
  Lock,
  Smartphone,
  AlertTriangle,
} from 'lucide-react';

interface FeatureModalsProps {
  activeFeature: string | null;
  onClose: () => void;
  analyticsStats: {
    pageViews: number;
    projectViews: number;
    aiGenerations: number;
    rsvpCount: number;
  };
  onOpenCookieBanner: () => void;
}

export const FeatureModals: React.FC<FeatureModalsProps> = ({
  activeFeature,
  onClose,
  analyticsStats,
  onOpenCookieBanner,
}) => {
  const [highContrast, setHighContrast] = useState(false);
  const [linkCheckResults, setLinkCheckResults] = useState<
    { url: string; status: string; ok: boolean }[] | null
  >(null);
  const [checkingLinks, setCheckingLinks] = useState(false);
  const [loadMetrics, setLoadMetrics] = useState({ domMs: '—', totalMs: '—' });

  useEffect(() => {
    setHighContrast(document.documentElement.classList.contains('high-contrast'));
    const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (navEntries.length > 0) {
      const nav = navEntries[0];
      setLoadMetrics({
        domMs: `${Math.max(1, Math.round(nav.domContentLoadedEventEnd))}ms`,
        totalMs: `${Math.max(1, Math.round(nav.loadEventEnd || nav.responseEnd))}ms`,
      });
    }
  }, [activeFeature]);

  if (!activeFeature) return null;

  const toggleHighContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    document.documentElement.classList.toggle('high-contrast', next);
  };

  const runLinkCheck = async () => {
    setCheckingLinks(true);
    const routes = ['/', '/sitemap.xml', '/robots.txt', '/api/mcp'];
    const results = await Promise.all(
      routes.map(async (url) => {
        try {
          const res = await fetch(url);
          return { url, status: `${res.status} OK`, ok: res.ok };
        } catch {
          return { url, status: 'Network Error', ok: false };
        }
      })
    );
    setLinkCheckResults(results);
    setCheckingLinks(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e100f]"
    >
      <div className="relative w-full max-w-2xl liquid-glass-elevated p-6 sm:p-8 max-h-[85vh] overflow-y-auto text-white">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 p-2 rounded-xl bg-transparent hover:text-[#d4af37] text-[#fffce1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {activeFeature === 'privacy' && (
          <div>
            <div className="flex items-center gap-2 text-[#d4af37] font-semibold text-xs uppercase tracking-widest mb-2">
              <Shield className="w-4 h-4" />
              Privacy Policy
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Convocation Privacy Notice</h3>
            <div className="space-y-3 text-sm text-[#f5f3e7] leading-relaxed">
              <p>
                Apex Academy respects visitor privacy. This Convocation Showcase stores session analytics and cookie preferences strictly in your browser&apos;s local storage.
              </p>
              <p>
                RSVP details are validated on submission and never sold or distributed to third parties. All Gemini AI generation requests run exclusively on the server.
              </p>
              <p className="text-[#e5e2d5] text-xs">Contact: privacy@apex2026.edu</p>
            </div>
          </div>
        )}

        {activeFeature === 'terms' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <FileText className="w-4 h-4" />
              Terms & Conditions
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Academic Showcase Terms</h3>
            <div className="space-y-3 text-sm text-[#f5f3e7] leading-relaxed">
              <p>
                By exploring the Class of 2026 Convocation Showcase, visitors agree to respect intellectual property attributions and open-source licenses of each student team.
              </p>
              <p>
                All capstone source code and engineering documentation remain credited to their respective Class of 2026 authors under Apache 2.0 / MIT terms.
              </p>
            </div>
          </div>
        )}

        {activeFeature === 'security' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <Lock className="w-4 h-4" />
              Security & Transport
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Secrets Isolation & Force HTTPS</h3>
            <div className="space-y-4 text-sm text-[#f5f3e7] leading-relaxed">
              <div className="p-4 rounded-2xl liquid-glass-subtle flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Server-Side Secret Isolation</h4>
                  <p className="text-xs text-[#e5e2d5]">
                    Gemini API keys remain strictly on the Express backend (`server.ts`). Zero secrets are bundled into browser code.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white mb-1">HTTPS & HSTS Enforcement</h4>
                  <p className="text-xs text-[#e5e2d5]">
                    Strict-Transport-Security headers and production HTTPS redirection are enforced on every server response.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeFeature === 'cookie' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <Shield className="w-4 h-4" />
              Cookie Preferences
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Manage Cookie Consent</h3>
            <p className="text-sm text-[#f5f3e7] mb-6 leading-relaxed">
              Essential local storage is used for session analytics, contrast preference, and ceremony pass state. You can reopen the consent banner or clear preferences below.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                onClick={() => {
                  onOpenCookieBanner();
                  onClose();
                }}
                className="px-5 py-2.5 rounded-sm bg-[#d4af37] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
              >
                Reopen Cookie Banner
              </button>
              <button
                onClick={onClose}
                className="py-2.5 bg-transparent text-[#fffce1] hover:text-[#e5c158] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Keep Current Settings
              </button>
            </div>
          </div>
        )}

        {activeFeature === 'seo' && (
          <div>
            <div className="flex items-center gap-2 text-[#d4af37] font-semibold text-xs uppercase tracking-widest mb-2">
              <Globe className="w-4 h-4" />
              Metadata & Social Sharing
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Meta Tags, Social Preview & Favicon</h3>
            <div className="space-y-3 text-sm text-[#f5f3e7] leading-relaxed">
              <p>Title & Description: Synced across `index.html` and `metadata.json`.</p>
              <p>Social Preview: `og:image` and `twitter:card` (`summary_large_image`) point to the Quantum Showcase render.</p>
              <p>Favicon: Embedded vector mortarboard SVG icon active in the browser tab.</p>
            </div>
          </div>
        )}

        {activeFeature === 'sitemap' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <FileText className="w-4 h-4" />
              Crawlability & Accessibility
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Sitemap, Robots.txt & Alt Text</h3>
            <div className="p-4 rounded-2xl bg-transparent font-mono-tabular text-xs text-white mb-4">
              <p>GET /sitemap.xml — Live XML route active</p>
              <p>GET /robots.txt — Live crawler directives active</p>
            </div>
            <p className="text-xs text-[#e5e2d5]">
              Every project visual and student monogram includes descriptive `alt` / `aria-label` attributes.
            </p>
          </div>
        )}

        {activeFeature === 'performance' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <Activity className="w-4 h-4" />
              Measured Runtime Telemetry
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Load Speed & Image Optimization</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="p-4 rounded-2xl liquid-glass-subtle text-center">
                <div className="font-mono-tabular text-2xl font-bold text-[#e5c158]">{loadMetrics.domMs}</div>
                <div className="text-[11px] text-[#e5e2d5] mt-1">DOM Ready</div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle text-center">
                <div className="font-mono-tabular text-2xl font-bold text-white">{loadMetrics.totalMs}</div>
                <div className="text-[11px] text-[#e5e2d5] mt-1">Page Load</div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle text-center">
                <div className="font-mono-tabular text-2xl font-bold text-[#e5c158]">Lazy</div>
                <div className="text-[11px] text-[#e5e2d5] mt-1">Async Images</div>
              </div>
            </div>
            <p className="text-xs text-[#e5e2d5]">
              All offscreen images load lazily with asynchronous decoding and compressed local JPEG assets.
            </p>
          </div>
        )}

        {activeFeature === 'accessibility' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <Smartphone className="w-4 h-4" />
              Accessibility & Responsive Design
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Contrast Mode & Mobile Readiness</h3>
            <p className="text-sm text-[#f5f3e7] mb-6 leading-relaxed">
              Toggle High-Contrast WCAG AAA mode across the entire showcase or test responsive layouts across mobile and desktop viewports.
            </p>
            <button
              onClick={toggleHighContrast}
              className="px-6 py-3 rounded-sm bg-[#d4af37] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
            >
              {highContrast ? 'Disable High-Contrast Mode' : 'Enable High-Contrast Mode'}
            </button>
          </div>
        )}

        {activeFeature === 'links' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <Globe className="w-4 h-4" />
              Route & Link Verification
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Live Link Health Checker</h3>
            <p className="text-sm text-[#f5f3e7] mb-4">
              Run live HTTP probes against the application&apos;s routes, sitemap, robots.txt, and MCP endpoint.
            </p>
            <button
              onClick={runLinkCheck}
              disabled={checkingLinks}
              className="px-6 py-2.5 rounded-sm bg-[#d4af37] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer mb-4 disabled:opacity-50"
            >
              {checkingLinks ? 'Checking Routes...' : 'Run Live Link Scan'}
            </button>
            {linkCheckResults && (
              <div className="space-y-2">
                {linkCheckResults.map((r) => (
                  <div
                    key={r.url}
                    className="p-3 rounded-xl liquid-glass-subtle flex items-center justify-between font-mono-tabular text-xs"
                  >
                    <span>{r.url}</span>
                    <span className={r.ok ? 'text-[#e5c158]' : 'text-[#d8d5c4]'}>{r.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeFeature === 'analytics' && (
          <div>
            <div className="flex items-center gap-2 text-[#e5c158] font-semibold text-xs uppercase tracking-widest mb-2">
              <BarChart3 className="w-4 h-4" />
              Session Analytics
            </div>
            <h3 className="font-display text-2xl font-bold mb-4">Showcase Engagement Metrics</h3>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="p-4 rounded-2xl liquid-glass-subtle">
                <div className="font-mono-tabular text-2xl font-bold text-[#e5c158] mb-1">
                  {analyticsStats.pageViews}
                </div>
                <div className="text-xs text-[#e5e2d5]">Session Visits</div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle">
                <div className="font-mono-tabular text-2xl font-bold text-white mb-1">
                  {analyticsStats.projectViews}
                </div>
                <div className="text-xs text-[#e5e2d5]">Projects Inspected</div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle">
                <div className="font-mono-tabular text-2xl font-bold text-white mb-1">
                  {analyticsStats.aiGenerations}
                </div>
                <div className="text-xs text-[#e5e2d5]">Gemini AI Generations</div>
              </div>
              <div className="p-4 rounded-2xl liquid-glass-subtle">
                <div className="font-mono-tabular text-2xl font-bold text-[#e5c158] mb-1">
                  {analyticsStats.rsvpCount}
                </div>
                <div className="text-xs text-[#e5e2d5]">Confirmed RSVPs</div>
              </div>
            </div>
          </div>
        )}

        {activeFeature === '404' && (
          <div className="text-center py-6">
            <AlertTriangle className="w-10 h-10 text-[#e5c158] mx-auto mb-3" />
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#e5c158] mb-2">
              Error 404 · Page Not Found
            </p>
            <h3 className="font-display text-3xl font-bold mb-3">Off the Convocation Stage</h3>
            <p className="text-sm text-[#e5e2d5] max-w-md mx-auto mb-6">
              The showcase route you requested does not exist. Return to the main exhibition hall to explore Class of 2026 capstones.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-sm bg-[#d4af37] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
            >
              Return to Showcase
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
