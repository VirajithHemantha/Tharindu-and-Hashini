import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Reveal, SectionHeading } from './Ornaments';
import { COUPLE_NAMES } from '../weddingConfig';

// Optimised copies of the photos in public/1 (1080 × 1440, portrait).
const PHOTOS = ['01', '02', '03', '04', '05', '06'].map((n) => `/gallery/${n}.jpg`);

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

      <div className="mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {PHOTOS.map((src, i) => (
          <Reveal key={src} delay={(i % 3) * 0.1} className={i % 2 === 1 ? 'md:mt-8' : ''}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1} of ${PHOTOS.length}`}
              className="group block w-full rounded-2xl p-[2px] bg-[linear-gradient(135deg,#F6E7B4,#B8923C_30%,#FFF3CF_55%,#A88532_80%)] shadow-[0_18px_40px_-18px_rgba(122,92,30,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
            >
              <span className="block overflow-hidden rounded-[0.9rem] bg-ivory p-1.5 sm:p-2">
                <span className="block overflow-hidden rounded-xl aspect-[3/4]">
                  <img
                    src={src}
                    alt={`${COUPLE_NAMES}, photo ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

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
