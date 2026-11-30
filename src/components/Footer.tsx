import React from 'react';
import { Divider, Mandala, Reveal } from './Ornaments';
import { WEDDING, COUPLE_NAMES, COUPLE_NAMES_SI } from '../weddingConfig';

export const Footer: React.FC = () => {
  return (
    <footer aria-label="Footer" className="relative pt-16 pb-28 px-5 text-center overflow-hidden">
      <Reveal className="relative mx-auto max-w-lg">
        {/* Monogram under a half mandala */}
        <div className="relative h-36 sm:h-44 overflow-hidden" aria-hidden="true">
          <Mandala className="absolute left-1/2 top-0 -translate-x-1/2 w-72 h-72 sm:w-[22rem] sm:h-[22rem]" />
          <span className="absolute inset-x-0 bottom-3 font-display text-5xl text-gold-deep halo">
            {WEDDING.groom.name[0]} &amp; {WEDDING.bride.name[0]}
          </span>
        </div>

        <h2 className="font-display text-balance text-5xl sm:text-6xl text-gold-deep mt-6 halo">With Love, Until Then</h2>
        <p lang="si" className="mt-2 font-sinhala text-base sm:text-lg text-gold halo">ආදරයෙන්, එදින හමුවෙමු</p>
        <p className="mt-4 font-elegant font-semibold uppercase tracking-[0.35em] pl-[0.35em] text-sm text-ink halo">{COUPLE_NAMES}</p>
        <p lang="si" className="mt-1 font-sinhala text-base text-gold-deep halo">{COUPLE_NAMES_SI}</p>
        <p className="mt-2 font-elegant italic text-lg text-gold-deep lining-nums halo">{WEDDING.dateShort}</p>

        <Divider className="mt-8" />

        {/* Ivory pill keeps the small text readable over the background video */}
        <p className="inline-block mt-6 rounded-full bg-ivory/90 border border-gold/30 px-5 py-2.5 text-gold-deep text-xs leading-relaxed font-sans tracking-wider">
          Want a beautiful wedding website like this? Create yours with{' '}
          <a target="_blank" rel="noreferrer" className="text-ink font-semibold hover:text-gold underline underline-offset-2" href="https://wa.me/94707819074">
            invitemint
          </a>
        </p>
      </Reveal>
    </footer>
  );
};
