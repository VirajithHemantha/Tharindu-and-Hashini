// Shared gold-lotus ornaments so every section below the hero speaks the same visual language.
import React from 'react';
import { motion } from 'motion/react';

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const Lotus: React.FC<{ className?: string }> = ({ className = 'w-10 h-7' }) => (
  <svg className={className} viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true">
    <path d="M24 3C19 10 18 19 24 28C30 19 29 10 24 3Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M24 28C15 27 10 20 10 10C18 12 23 19 24 28Z" fill="currentColor" fillOpacity="0.1" />
    <path d="M24 28C33 27 38 20 38 10C30 12 25 19 24 28Z" fill="currentColor" fillOpacity="0.1" />
    <path d="M24 28C14 31 6 27 2 19C11 18 19 21 24 28Z" />
    <path d="M24 28C34 31 42 27 46 19C37 18 29 21 24 28Z" />
  </svg>
);

export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
    <span className="w-1 h-1 rotate-45 bg-gold" />
    <Lotus />
    <span className="w-1 h-1 rotate-45 bg-gold" />
    <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
  </div>
);

export const SectionHeading: React.FC<{ eyebrow: string; title: string; si?: string }> = ({ eyebrow, title, si }) => (
  <Reveal className="text-center mb-10 sm:mb-14">
    <p className="font-display text-3xl sm:text-4xl text-gold leading-none halo">{eyebrow}</p>
    <h2 className="font-elegant font-medium uppercase text-balance tracking-[0.1em] sm:tracking-[0.18em] text-[1.7rem] sm:text-5xl text-gold-deep mt-2 mb-4 halo">
      {title}
      {si && (
        <span lang="si" className="block mt-2 font-sinhala normal-case tracking-normal text-lg sm:text-2xl text-gold">
          {si}
        </span>
      )}
    </h2>
    <Divider />
  </Reveal>
);

/** Slow decorative mandala, drawn in SVG. */
export const Mandala: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={`text-gold pointer-events-none ${className}`} viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="0.4" aria-hidden="true">
    <circle r="98" />
    <circle r="93" strokeDasharray="0.5 3" strokeWidth="1.2" />
    <circle r="62" />
    <circle r="30" />
    {Array.from({ length: 24 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 15})`}>
        <path d="M0 -62C9 -72 9 -82 0 -92C-9 -82 -9 -72 0 -62Z" />
        <path d="M0 -30C7 -40 7 -50 0 -62C-7 -50 -7 -40 0 -30Z" />
        <circle cy="-24" r="1.4" />
      </g>
    ))}
  </svg>
);

/** Flourish for the corners of framed cards. Rotate it to fit each corner. */
export const CornerFlourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={`absolute w-14 h-14 sm:w-20 sm:h-20 text-gold pointer-events-none ${className}`} viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden="true">
    <path d="M4 76V20C4 11 11 4 20 4H76" />
    <path d="M10 52C10 28 28 10 52 10" opacity="0.6" />
    <path d="M10 10C24 12 32 20 34 34C20 32 12 24 10 10Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M10 10C26 6 38 10 46 20C32 24 20 20 10 10Z" />
    <path d="M10 10C6 26 10 38 20 46C24 32 20 20 10 10Z" />
    <circle cx="38" cy="38" r="2" fill="currentColor" />
  </svg>
);
