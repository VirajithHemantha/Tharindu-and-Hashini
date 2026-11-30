import React, { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Heart, Utensils, Flame } from 'lucide-react';
import { Reveal, SectionHeading } from './Ornaments';

const events = [
  { time: '09:00', title: 'Arrival of guests', icon: Heart },
  { time: '09:30', title: 'Poruwa Ceremony', icon: Flame },
  { time: 'To follow', title: 'Lunch & Celebrations', icon: Utensils },
];

export const Timeline: React.FC = () => {
  const trackRef = useRef<HTMLOListElement>(null);
  // The gold thread draws itself as the guest scrolls through the day.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 80%', 'end 55%'] });

  return (
    <section aria-label="Wedding Timeline" id="timeline" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <SectionHeading eyebrow="Our day" title="Timeline" />

      <ol ref={trackRef} className="relative mx-auto max-w-3xl space-y-8 sm:space-y-4">
        <span className="absolute left-7 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gold/25" aria-hidden="true" />
        <motion.span
          className="absolute left-7 sm:left-1/2 top-0 bottom-0 w-[2px] -ml-px origin-top bg-gradient-to-b from-gold via-[#D8BC70] to-gold"
          style={{ scaleY: scrollYProgress }}
          aria-hidden="true"
        />

        {events.map((event, index) => {
          const left = index % 2 === 0;
          return (
            <li key={event.title} className="relative grid grid-cols-[3.5rem_1fr] sm:grid-cols-[1fr_6rem_1fr] items-center gap-x-4 sm:gap-x-0">
              {/* Medallion */}
              <div className="relative z-10 col-start-1 row-start-1 sm:col-start-2 justify-self-center w-14 h-14 rounded-full paper flex items-center justify-center text-gold-deep">
                <span className="absolute -inset-1.5 rounded-full border border-dashed border-gold/60 animate-[spin_24s_linear_infinite]" aria-hidden="true" />
                <event.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              <Reveal
                delay={index * 0.1}
                className={`col-start-2 row-start-1 ${left ? 'sm:col-start-1' : 'sm:col-start-3'}`}
              >
                {/* Leaf-shaped card, mirrored on each side */}
                <div
                  className={`paper px-6 py-7 text-center ${
                    left
                      ? 'rounded-[2.5rem_0.75rem_2.5rem_0.75rem]'
                      : 'rounded-[0.75rem_2.5rem_0.75rem_2.5rem]'
                  }`}
                >
                  <p className="font-elegant font-medium text-4xl sm:text-5xl text-gold leading-none">{event.time}</p>
                  <span className="block w-10 h-px bg-gold/50 mx-auto my-3" aria-hidden="true" />
                  <h3 className="font-elegant font-semibold uppercase tracking-[0.2em] text-sm sm:text-base text-ink">
                    {event.title}
                  </h3>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
