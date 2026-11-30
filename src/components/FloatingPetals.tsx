import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Soft blush petals and a couple of small gold butterflies, drifting over the page.

interface Petal {
  id: number;
  x: number;        // start position, vw
  size: number;     // px
  sway: number;     // px
  swayTime: number; // s
  flipTime: number; // s
  spin: number;     // deg turned during the fall
  duration: number; // s
  delay: number;    // s
  tone: [string, string];
}

interface Butterfly {
  id: number;
  path: { x: string[]; y: string[] };
  duration: number;
  delay: number;
  size: number;
  flap: number;
}

const PETAL_TONES: [string, string][] = [
  ['#FFF3F5', '#EDB4C3'],
  ['#FDE7EC', '#E39AAF'],
  ['#FFFAF4', '#EBCB9B'],
];

const PetalSvg: React.FC<{ p: Petal }> = ({ p }) => (
  <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" aria-hidden="true">
    <defs>
      <linearGradient id={`petal-${p.id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={p.tone[0]} />
        <stop offset="100%" stopColor={p.tone[1]} />
      </linearGradient>
    </defs>
    <path
      d="M10 1C15 5 19 11 17 17C15.5 21.5 12.5 24 10 24C7.5 24 4.5 21.5 3 17C1 11 5 5 10 1Z"
      fill={`url(#petal-${p.id})`}
      stroke="#C9A55A"
      strokeOpacity="0.55"
      strokeWidth="0.6"
    />
    <path d="M10 4Q9 13 10 22" stroke="#C9A55A" strokeOpacity="0.35" strokeWidth="0.5" fill="none" />
  </svg>
);

// Real butterfly photo (public/butterfly.webp, 320 x 234) cut into two wings that
// hinge at the body, so each flap folds in 3D like a live butterfly.
const ButterflyImage: React.FC<{ b: Butterfly }> = ({ b }) => {
  const wing = (side: 'left' | 'right'): React.CSSProperties => ({
    width: '50%',
    height: '100%',
    backgroundImage: 'url(/butterfly.webp)',
    backgroundSize: '200% 100%',
    backgroundPosition: side,
  });
  return (
    <div
      className="butterfly"
      style={{ width: b.size, height: b.size * (234 / 320), filter: 'drop-shadow(0 6px 6px rgba(122,92,30,0.3))' }}
    >
      <div className="butterfly-wing butterfly-wing-left" style={{ ...wing('left'), animationDuration: `${b.flap}s` }} />
      <div className="butterfly-wing butterfly-wing-right" style={{ ...wing('right'), animationDuration: `${b.flap}s` }} />
    </div>
  );
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export const FloatingPetals: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [petals, setPetals] = useState<Petal[]>([]);
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        x: (i / 7) * 94 + rand(0, 6),
        size: rand(13, 20),
        sway: rand(25, 50),
        swayTime: rand(5, 7),
        flipTime: rand(3, 5),
        spin: rand(180, 420) * (i % 2 ? 1 : -1),
        duration: rand(16, 24),
        delay: rand(0, 14),
        tone: PETAL_TONES[i % PETAL_TONES.length],
      })),
    );

    // One butterfly wanders across from each side
    setButterflies(
      [0, 1].map((i) => {
        const from = i === 0 ? -10 : 105;
        const to = i === 0 ? 105 : -10;
        const at = (a: number) => `${from + (to - from) * a}vw`;
        return {
          id: i,
          path: {
            x: [at(0), at(0.25), at(0.5), at(0.75), at(1)],
            y: [`${rand(15, 35)}vh`, `${rand(5, 30)}vh`, `${rand(35, 60)}vh`, `${rand(20, 45)}vh`, `${rand(50, 75)}vh`],
          },
          duration: rand(20, 26),
          delay: i * 9 + rand(2, 4),
          size: rand(42, 54),
          flap: rand(0.28, 0.36),
        };
      }),
    );
  }, []);

  if (reduceMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40" aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={`p${p.id}`}
          className="absolute top-0"
          style={{ left: `${p.x}vw` }}
          initial={{ y: '-8vh', opacity: 0 }}
          animate={{ y: '108vh', opacity: [0, 0.9, 0.9, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            opacity: { duration: p.duration, delay: p.delay, repeat: Infinity, times: [0, 0.08, 0.85, 1] },
          }}
        >
          {/* Sway and tumble as it falls */}
          <motion.div
            animate={{ x: [-p.sway, p.sway, -p.sway], rotate: [0, p.spin], rotateX: [0, 360] }}
            transition={{
              x: { duration: p.swayTime, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: p.duration, repeat: Infinity, ease: 'linear' },
              rotateX: { duration: p.flipTime, repeat: Infinity, ease: 'linear' },
            }}
          >
            <PetalSvg p={p} />
          </motion.div>
        </motion.div>
      ))}

      {butterflies.map((b) => (
        <motion.div
          key={`b${b.id}`}
          className="absolute top-0 left-0"
          initial={{ x: b.path.x[0], y: b.path.y[0], opacity: 0 }}
          animate={{ x: b.path.x, y: b.path.y, opacity: [0, 1, 1, 1, 0] }}
          transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, repeatDelay: 6, ease: 'easeInOut' }}
        >
          <motion.div animate={{ rotate: [-8, 8, -8], y: [0, -10, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
            <ButterflyImage b={b} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};
