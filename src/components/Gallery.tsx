import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Reveal, SectionHeading } from './Ornaments';
import { COUPLE_NAMES } from '../weddingConfig';

const PHOTOS = ['06.jpg', 'IMG_7918.jpeg', 'IMG_7959.jpeg'].map((n) => `/gallery/${n}`);
// Repeated 4× (track slides by one quarter) so the loop stays seamless even on wide screens.
const TRACK = [...PHOTOS, ...PHOTOS, ...PHOTOS, ...PHOTOS];

export const Gallery: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + PHOTOS.length) % PHOTOS.length)),
    [],
  );

  // Keyboard support while the enlarged photo is showing
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  return (
    <section id="gallery" aria-label="Gallery" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <SectionHeading eyebrow="Moments together" title="Our Gallery" si="අපගේ මතක" />

      {/* Infinite auto-scrolling strip: the list is repeated 4× and the track
          slides by one quarter, so the loop is seamless. Hover pauses it. */}
      <Reveal>
        <div className="gallery-marquee relative -mx-5 flex overflow-x-hidden py-4">
          <div className="gallery-track flex shrink-0 gap-6 md:gap-10 pr-6 md:pr-10">
            {TRACK.map((src, k) => {
              const i = k % PHOTOS.length;
              const isCopy = k >= PHOTOS.length;
              return (
                <button
                  key={`${src}-${k}`}
                  type="button"
                  onClick={() => setOpen(i)}
                  tabIndex={isCopy ? -1 : 0}
                  aria-hidden={isCopy || undefined}
                  aria-label={`Open photo ${i + 1} of ${PHOTOS.length}`}
                  className="group relative w-[280px] h-[380px] md:w-[350px] md:h-[480px] shrink-0 overflow-hidden rounded-[2.5rem] border border-[#d4af37]/30 shadow-[0_20px_50px_-15px_rgba(140,107,43,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                >
                  <span className="absolute inset-0 z-10 bg-black/10 transition-colors duration-700 group-hover:bg-transparent" />
                  <img
                    src={src}
                    alt={`${COUPLE_NAMES}, photo ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-[2s] group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-4 z-20 rounded-[2rem] border border-white/20 transition-all duration-700 group-hover:inset-6" />
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Enlarged photo */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${open + 1} of ${PHOTOS.length}`}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-white/90 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={open}
              src={PHOTOS[open]}
              alt={`${COUPLE_NAMES}, photo ${open + 1}`}
              className="max-h-[85vh] max-w-full rounded-2xl border-4 border-white shadow-[0_30px_70px_-20px_rgba(122,92,30,0.6)] object-contain"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center bg-ivory border border-gold/50 text-gold-deep"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-2 sm:left-6 w-11 h-11 rounded-full flex items-center justify-center bg-ivory/90 border border-gold/50 text-gold-deep"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-2 sm:right-6 w-11 h-11 rounded-full flex items-center justify-center bg-ivory/90 border border-gold/50 text-gold-deep"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
