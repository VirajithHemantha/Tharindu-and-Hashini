import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { Divider, Lotus, Reveal, SectionHeading } from './Ornaments';
import { WEDDING } from '../weddingConfig';

// The week (Mon–Sun) around the wedding, worked out in Sri Lanka time.
const weddingDay = new Date(
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(WEDDING.date) + 'T00:00:00Z',
);
const mondayOffset = (weddingDay.getUTCDay() + 6) % 7;
const week = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(weddingDay);
  d.setUTCDate(d.getUTCDate() - mondayOffset + i);
  return { date: d.getUTCDate(), letter: 'MTWTFSS'[i], isWedding: i === mondayOffset };
});
const monthLabel = weddingDay.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

// Scalloped arch matching the frame in the background video
const ARCH = 'M1 111V82C1 66 18 62 36 62C36 42 58 34 82 36C100 20 150 28 174 19C188 14 195 8 200 2C205 8 212 14 226 19C250 28 300 20 318 36C342 34 364 42 364 62C382 62 399 66 399 82V111';

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <SectionHeading eyebrow="Join us for" title="The Celebration" si="මංගල උත්සවය" />

      <Reveal className="mx-auto max-w-md drop-shadow-[0_24px_40px_rgba(122,92,30,0.22)]">
        {/* Arch top */}
        <svg viewBox="0 0 400 111" className="block w-full h-auto text-gold" aria-hidden="true">
          <path d={ARCH} fill="#FFFCF5" stroke="currentColor" strokeWidth="1.2" />
          <path d={ARCH} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" transform="translate(11 11) scale(0.945 0.9)" />
          <g transform="translate(176 42)" fill="none" stroke="currentColor">
            <path d="M24 3C19 10 18 19 24 28C30 19 29 10 24 3ZM24 28C15 27 10 20 10 10C18 12 23 19 24 28ZM24 28C33 27 38 20 38 10C30 12 25 19 24 28ZM24 28C14 31 6 27 2 19C11 18 19 21 24 28ZM24 28C34 31 42 27 46 19C37 18 29 21 24 28Z" />
          </g>
        </svg>

        <div className="relative -mt-px bg-ivory border-x border-b border-[#A88532] rounded-b-2xl px-6 sm:px-10 pb-12 pt-2 text-center text-ink">
          <span className="absolute left-[2.75%] right-[2.75%] top-0 bottom-3 border-x border-b border-gold/40 rounded-b-xl pointer-events-none" aria-hidden="true" />

          <p className="font-elegant italic text-xl sm:text-2xl text-gold-deep">{WEDDING.dateLong.en}</p>
          <p lang="si" className="mt-1 font-sinhala text-base text-gold">{WEDDING.dateLong.si}</p>

          <p className="mt-7 mb-3 text-[10px] uppercase tracking-[0.4em] pl-[0.4em] text-gold-deep">{monthLabel}</p>
          <div className="grid grid-cols-7 border-y border-gold/35 py-3" aria-hidden="true">
            {week.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="text-[9px] text-ink/60">{day.letter}</span>
                <span className="relative w-9 h-9 flex items-center justify-center font-elegant font-semibold text-lg lining-nums">
                  {day.isWedding && (
                    <Heart className="absolute -inset-1.5 w-12 h-12 text-gold fill-gold animate-pulse" strokeWidth={1} />
                  )}
                  <span className={`relative ${day.isWedding ? 'text-white -mt-0.5' : ''}`}>{day.date}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-[1fr_1px_1fr] items-center gap-4">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-ink/70 mb-1">Poruwa Ceremony</p>
              <p className="font-elegant font-semibold text-xl sm:text-2xl text-gold-deep lining-nums">{WEDDING.poruwaTime.en}</p>
              <p lang="si" className="mt-1 font-sinhala text-[11px] sm:text-xs text-ink/80">
                පෝරුව චාරිත්‍රය
                <span className="block">{WEDDING.poruwaTime.si}</span>
              </p>
            </div>
            <span className="h-16 bg-gold/40" aria-hidden="true" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-ink/70 mb-1">Celebration</p>
              <p className="font-elegant font-semibold text-xl sm:text-2xl text-gold-deep lining-nums">{WEDDING.receptionTime.en}</p>
              <p lang="si" className="mt-1 font-sinhala text-[11px] sm:text-xs text-ink/80">
                උත්සවය
                <span className="block">{WEDDING.receptionTime.si}</span>
              </p>
            </div>
          </div>

          <Divider className="my-7" />

          <p className="font-display text-4xl sm:text-5xl text-gold-deep">{WEDDING.venue.hotel.en}</p>
          <p className="mt-2 font-elegant italic text-lg">{WEDDING.venue.city.en}</p>
          <p lang="si" className="mt-1 font-sinhala text-base text-gold-deep">
            {WEDDING.venue.hotel.si}, {WEDDING.venue.city.si}
          </p>

          <a
            href={WEDDING.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold relative inline-flex items-center gap-2 mt-7 px-9 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.25em]"
          >
            <MapPin className="w-4 h-4" />
            View map · සිතියම
          </a>
          <Lotus className="w-8 h-5 mx-auto mt-8 text-gold" />
        </div>
      </Reveal>
    </section>
  );
};
