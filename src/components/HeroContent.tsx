import React from 'react';
import { motion } from 'motion/react';
import { Divider } from './Ornaments';
import { WEDDING, COUPLE_NAMES, COUPLE_NAMES_SI } from '../weddingConfig';

const datePart = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Asia/Colombo' }).format(WEDDING.date);

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const HeroContent: React.FC = () => {
  return (
    <section aria-label="Hero — Save the Date" className="relative min-h-[100dvh] w-full overflow-hidden flex items-center bg-ivory">
      <div className="absolute inset-0">
        <img
          src="/1.png"
          alt=""
          className="w-full h-full absolute inset-0 object-cover object-top"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-70% to-white/70" />
      </div>

      {/* On phones the text keeps to the open space right of the lotus stems */}
      <div className="relative z-10 w-full flex justify-end md:justify-center pl-[31%] pr-[3%] md:px-6 py-16">
        <div className="relative w-full max-w-md text-center text-ink">
          {/* Soft light so the lettering stays clear over the artwork */}
          <div
            className="absolute -inset-x-6 -inset-y-10 pointer-events-none"
            style={{ background: 'radial-gradient(closest-side, rgba(255,252,245,0.95), rgba(255,252,245,0.75) 60%, transparent)' }}
            aria-hidden="true"
          />

          <div className="relative">
            <motion.p {...rise(0.3)} className="mb-4 font-elegant font-semibold uppercase tracking-[0.3em] pl-[0.3em] text-[11px] sm:text-sm">
              The Wedding of
            </motion.p>

            <h1 aria-label={COUPLE_NAMES} className="font-display font-normal tracking-normal text-gold-deep leading-[1.15]">
              <motion.span {...rise(0.6)} className="block text-[clamp(3.25rem,18vw,6.5rem)] halo">
                {WEDDING.groom.name}
              </motion.span>
              <motion.span {...rise(0.8)} className="flex items-center justify-center gap-3 text-3xl sm:text-4xl text-gold">
                <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-gold" />
                &amp;
                <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-gold" />
              </motion.span>
              <motion.span {...rise(1)} className="block text-[clamp(3.25rem,18vw,6.5rem)] halo">
                {WEDDING.bride.name}
              </motion.span>
            </h1>
            <motion.p {...rise(1.15)} lang="si" className="mt-1 font-sinhala font-medium text-lg sm:text-xl text-gold">
              {COUPLE_NAMES_SI}
            </motion.p>

            <motion.div {...rise(1.3)}>
              <Divider className="mt-4 mb-5 scale-75 sm:scale-100" />

              <p className="font-elegant font-semibold uppercase tracking-[0.35em] pl-[0.35em] text-xs sm:text-sm">
                {datePart({ month: 'long' })}
              </p>
              <div className="my-2 flex items-center justify-center gap-3 font-elegant">
                <span className="flex-1 max-w-16 sm:max-w-24 border-y border-gold/60 py-1 font-semibold uppercase tracking-[0.12em] text-[11px] sm:text-xs">
                  {datePart({ weekday: 'short' })}
                </span>
                <span className="font-medium text-5xl sm:text-6xl leading-none text-gold-deep lining-nums">
                  {datePart({ day: 'numeric' })}
                </span>
                <span className="flex-1 max-w-16 sm:max-w-24 border-y border-gold/60 py-1 font-semibold tracking-[0.12em] text-[11px] sm:text-xs lining-nums">
                  {datePart({ year: 'numeric' })}
                </span>
              </div>
              <p className="font-elegant italic font-semibold text-lg sm:text-xl">
                {WEDDING.venue.hotel.en}, {WEDDING.venue.city.en}
              </p>
              <p lang="si" className="mt-1 font-sinhala text-sm sm:text-base">
                {WEDDING.dateLong.si} · {WEDDING.venue.hotel.si}, {WEDDING.venue.city.si}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: [0.55, 1, 0.55], y: [0, 5, 0] }}
        transition={{ delay: 2, duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="font-elegant font-semibold uppercase tracking-[0.4em] pl-[0.4em] text-xs text-gold-deep halo">Scroll</span>
        <span className="w-px h-6 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};
