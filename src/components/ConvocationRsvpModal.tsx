import React, { useState, useMemo } from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';

interface ConvocationRsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRsvpSuccess?: () => void;
}

export const ConvocationRsvpModal: React.FC<ConvocationRsvpModalProps> = ({
  isOpen,
  onClose,
  onRsvpSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Alumni / Guest');
  const [guests, setGuests] = useState('1');
  const [mathAnswer, setMathAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const challenge = useMemo(() => {
    const a = 4;
    const b = 5;
    return { a, b, answer: String(a + b) };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Honeypot anti-spam check
    if (honeypot.trim() !== '') {
      setError('Automated submission blocked.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mathAnswer.trim() !== challenge.answer) {
      setError(`Incorrect verification answer. Please solve ${challenge.a} + ${challenge.b}.`);
      return;
    }

    onRsvpSuccess?.();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e100f]"
    >
      <div className="relative w-full max-w-lg liquid-glass-elevated p-6 sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close RSVP dialog"
          className="absolute top-6 right-6 p-2 rounded-xl bg-transparent hover:text-[#d4af37] text-[#fffce1] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-medium mb-2">
              Apex Academy Convocation 2026
            </p>
            <h3 id="rsvp-modal-title" className="font-display text-2xl font-bold text-[#fffce1] mb-2">
              Ceremony RSVP & Guest Pass
            </h3>
            <p className="text-xs text-[#e5e2d5] mb-6 leading-relaxed">
              Reserve your seat for the graduation ceremony and live capstone exhibition in the Grand Auditorium.
            </p>

            {error && (
              <div className="p-3 rounded-xl bg-transparent text-[#f0c06d] text-xs mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Hidden Honeypot for Spam Protection */}
              <div className="hidden" aria-hidden="true">
                <label>Leave this field blank</label>
                <input
                  type="text"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-medium text-[#f5f3e7] uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  placeholder="Dr. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-white placeholder-[#d8d5c4] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rsvp-email" className="block text-xs font-medium text-[#f5f3e7] uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  required
                  placeholder="jane.doe@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent rounded-xl px-4 py-3 text-sm text-white placeholder-[#d8d5c4] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rsvp-role" className="block text-xs font-medium text-[#f5f3e7] uppercase tracking-wider mb-1.5">
                    Attendee Type
                  </label>
                  <select
                    id="rsvp-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-transparent rounded-xl px-3 py-3 text-sm text-white focus:outline-none"
                  >
                    <option value="Alumni / Guest" className="bg-[#0e100f]">Alumni / Guest</option>
                    <option value="Industry Partner" className="bg-[#0e100f]">Industry Partner</option>
                    <option value="Faculty" className="bg-[#0e100f]">Faculty Member</option>
                    <option value="Family" className="bg-[#0e100f]">Family Member</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rsvp-guests" className="block text-xs font-medium text-[#f5f3e7] uppercase tracking-wider mb-1.5">
                    Total Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-transparent rounded-xl px-3 py-3 text-sm text-white focus:outline-none"
                  >
                    <option value="1" className="bg-[#0e100f]">1 Person</option>
                    <option value="2" className="bg-[#0e100f]">2 Persons</option>
                    <option value="3" className="bg-[#0e100f]">3 Persons</option>
                    <option value="4" className="bg-[#0e100f]">4 Persons</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-2xl liquid-glass-subtle">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e5c158] mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  Spam Protection Check
                </div>
                <label htmlFor="rsvp-captcha" className="block text-xs text-[#f5f3e7] mb-1.5">
                  What is {challenge.a} + {challenge.b}?
                </label>
                <input
                  id="rsvp-captcha"
                  type="text"
                  required
                  placeholder="Enter result"
                  value={mathAnswer}
                  onChange={(e) => setMathAnswer(e.target.value)}
                  className="w-full bg-transparent rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#d8d5c4] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-sm bg-[#d4af37] hover:bg-[#fffce1] text-[#0e100f] font-semibold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer mt-2"
              >
                Confirm Ceremony Pass
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-transparent flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#e5c158]" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">RSVP Confirmed</h3>
            <p className="text-sm text-[#f5f3e7] mb-6 leading-relaxed">
              Thank you, <span className="text-white font-semibold">{name}</span>. Your pass for {guests} ({role}) is registered under <span className="text-[#e5c158]">{email}</span>.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 rounded-sm bg-[#d4af37] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
