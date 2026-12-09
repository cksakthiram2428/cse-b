import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';

interface CookieBannerProps {
  forceOpen?: boolean;
  onDismiss?: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ forceOpen = false, onDismiss }) => {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('apex_cookie_consent');
    if (consent && !forceOpen) {
      setAccepted(true);
    } else if (forceOpen) {
      setAccepted(false);
    }
  }, [forceOpen]);

  const handleAccept = () => {
    localStorage.setItem('apex_cookie_consent', 'true');
    setAccepted(true);
    onDismiss?.();
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:max-w-md z-40 p-5 bg-[#0e100f]">
      <div className="flex items-start gap-3.5">
        <div className="p-2 text-[#d4af37] shrink-0">
          <Shield className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-1">Cookie & Session Preferences</h4>
          <p className="text-xs text-[#e5e2d5] mb-3.5 leading-relaxed">
            Essential storage preserves your contrast settings, ceremony pass state, and project analytics.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={handleAccept}
              className="px-4 py-2 rounded-sm bg-[#d4af37] hover:bg-[#fffce1] text-[#0e100f] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Accept
            </button>
            <button
              onClick={handleAccept}
              className="py-2 bg-transparent text-[#fffce1] hover:text-[#e5c158] font-medium text-xs transition-colors cursor-pointer"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
