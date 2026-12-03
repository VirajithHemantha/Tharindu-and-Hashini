import React, { useEffect, useState } from 'react';
import { WEDDING } from '../weddingConfig';

const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
type Prefix = (typeof PREFIXES)[number];

/**
 * Combine prefix + name into the name shown to the guest.
 * "Dear" is a message-style option: it adds nothing to the display name,
 * because the greeting itself already starts with "Dear".
 */
export function getDisplayName(prefix: Prefix, guestName: string): string {
  const name = guestName.trim().replace(/\s+/g, ' ');
  if (!name) return '';
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

/** Greeting line. Never produces "Dear Dear ...". */
export function getGreeting(displayName: string): string {
  const withoutDear = displayName.replace(/^dear\s+/i, '');
  return `Dear ${withoutDear} ❤️`;
}

/** {baseURL}/{displayName}, safely URL-encoded (spaces, &, apostrophes, unicode). */
export function buildInviteLink(displayName: string): string {
  const base = window.location.origin.replace(/\/$/, '');
  return `${base}/${encodeURIComponent(displayName)}`;
}

export function buildMessage(displayName: string, link: string): string {
  return `${getGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.bride.name} & ${WEDDING.groom.name}`;
}

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [name, setName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; message: string; displayName: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const displayName = getDisplayName(prefix, name);
  // A generated link only stays valid while the inputs match what produced it.
  const isCurrent = !!generated && generated.displayName === displayName;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGenerate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!displayName) return;
    const link = buildInviteLink(displayName);
    setGenerated({ link, message: buildMessage(displayName, link), displayName });
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for browsers / non-HTTPS contexts without the Clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setToast(label);
  };

  const labelCls = 'block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold';
  const inputCls =
    'w-full bg-black/50 border border-[#A68846]/50 text-[#A68846] rounded-lg p-3 focus:outline-none focus:border-[#A68846] transition-colors';
  const copyBtnBase =
    'py-3 font-bold uppercase tracking-wider text-xs rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="relative min-h-screen bg-[#111111] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle at center, #A68846 0%, transparent 70%)' }}
      />

      <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-[#A68846]/30 relative z-10">
        <h1
          className="text-3xl font-serif text-[#A68846] mb-1 text-center"
          style={{ textShadow: '0 0 20px rgba(166,136,70,0.5)' }}
        >
          Generate Invitation
        </h1>
        <p className="text-center text-[#A0A0A0] text-sm mb-8">
          {WEDDING.bride.name} &amp; {WEDDING.groom.name}
        </p>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="prefix" className={labelCls}>Select Prefix</label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}
                className={`${inputCls} cursor-pointer`}
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="guestName" className={labelCls}>Guest Name</label>
              <input
                id="guestName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sanjaya"
                autoComplete="off"
                className={`${inputCls} placeholder:text-[#A68846]/30`}
              />
            </div>
          </div>

          {/* Live greeting preview */}
          <div className="p-4 bg-black/40 rounded-lg border border-white/5">
            <p className={labelCls}>Greeting Preview</p>
            <p className="text-[#E0E0E0] text-lg">
              {displayName ? getGreeting(displayName) : <span className="text-[#A0A0A0]/50">Enter a guest name…</span>}
            </p>
            {displayName && (
              <p className="text-[#A0A0A0] text-sm mt-2 italic">
                Website: “We cordially invite {displayName} to celebrate our special day with us.”
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!displayName}
            className="w-full py-3 bg-gradient-to-r from-[#A68846] to-[#91763A] text-[#111111] font-extrabold uppercase tracking-[0.2em] text-sm rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity shadow-[0_0_15px_rgba(166,136,70,0.3)]"
          >
            Generate Link
          </button>

          {/* Generated output */}
          <div className="p-5 bg-black/60 border border-[#A68846]/30 rounded-lg space-y-5">
            <div>
              <p className={labelCls}>Invitation Link</p>
              <div className="text-[#A68846] text-sm break-all bg-black/40 p-3 rounded border border-white/5 min-h-[2.75rem] selection:bg-[#A68846] selection:text-[#111111]">
                {isCurrent ? (
                  <a href={generated!.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {generated!.link}
                  </a>
                ) : (
                  <span className="text-[#A0A0A0]/50">
                    {generated ? 'Details changed — click Generate Link again.' : 'Click Generate Link to create the link.'}
                  </span>
                )}
              </div>
            </div>

            {isCurrent && (
              <div>
                <p className={labelCls}>Full Message Preview</p>
                <div className="text-[#E0E0E0] text-sm whitespace-pre-wrap leading-relaxed p-4 bg-black/40 rounded border border-white/5">
                  {generated!.message}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                disabled={!isCurrent}
                onClick={() => isCurrent && copy(generated!.link, 'Link copied!')}
                className={`${copyBtnBase} border border-[#A68846] text-[#A68846] enabled:hover:bg-[#A68846]/10`}
              >
                Copy Link Only
              </button>
              <button
                type="button"
                disabled={!isCurrent}
                onClick={() => isCurrent && copy(generated!.message, 'Message copied!')}
                className={`${copyBtnBase} bg-[#A68846] text-[#111111] enabled:hover:bg-[#91763A]`}
              >
                Copy Full Message
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#A68846] text-[#111111] text-sm font-bold shadow-lg transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        ✓ {toast ?? ''}
      </div>
    </div>
  );
};
