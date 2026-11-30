import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { Lotus, Mandala, Reveal, SectionHeading } from './Ornaments';
import { WEDDING } from '../weddingConfig';

interface CountdownProps {
  targetDate: Date;
}

const getTimeLeft = (targetDate: Date) => {
  const now = new Date();
  return {
    days: Math.max(0, differenceInDays(targetDate, now)),
    hours: Math.max(0, differenceInHours(targetDate, now) % 24),
    minutes: Math.max(0, differenceInMinutes(targetDate, now) % 60),
    seconds: Math.max(0, differenceInSeconds(targetDate, now) % 60),
  };
};

/** Small round dial whose gold arc shows how full the unit is. */
const Dial: React.FC<{ label: string; value: number; max: number }> = ({ label, value, max }) => (
  <div className="relative w-[5.75rem] h-[5.75rem] sm:w-32 sm:h-32 rounded-full paper flex flex-col items-center justify-center">
    <svg className="absolute inset-0 w-full h-full -rotate-90 text-gold" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength={max} strokeDasharray={`${value} ${max}`} />
    </svg>
    <span className="font-elegant font-semibold text-3xl sm:text-4xl leading-none text-gold-deep tabular-nums lining-nums">
      {String(value).padStart(2, '0')}
    </span>
    <span className="mt-1 text-[8px] sm:text-[10px] uppercase tracking-[0.2em] text-ink">{label}</span>
  </div>
);

export const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section aria-label="Countdown" id="countdown" className="relative py-24 sm:py-32 px-5 overflow-hidden">
      <SectionHeading eyebrow="Counting the moments" title="Until We Say I Do" si="සුබ මොහොත තෙක්" />

      {/* Days medallion inside a slowly turning mandala */}
      <Reveal className="relative mx-auto w-[18rem] h-[18rem] sm:w-[24rem] sm:h-[24rem] flex items-center justify-center">
        <Mandala className="absolute inset-0 w-full h-full opacity-80 animate-[spin_90s_linear_infinite]" />
        <div className="relative w-44 h-44 sm:w-60 sm:h-60 rounded-full paper flex flex-col items-center justify-center">
          <Lotus className="w-9 h-6 text-gold" />
          <span className="font-elegant font-medium text-7xl sm:text-8xl leading-none text-gold-deep tabular-nums lining-nums">
            {timeLeft.days}
          </span>
          <span className="font-elegant font-semibold uppercase tracking-[0.4em] pl-[0.4em] text-xs sm:text-sm text-ink">Days</span>
          <span lang="si" className="font-sinhala text-[11px] sm:text-xs text-ink/70">දින</span>
        </div>
      </Reveal>

      <Reveal delay={0.15} className="mt-6 flex justify-center gap-3 sm:gap-8">
        <Dial label="Hours" value={timeLeft.hours} max={24} />
        <Dial label="Minutes" value={timeLeft.minutes} max={60} />
        <Dial label="Seconds" value={timeLeft.seconds} max={60} />
      </Reveal>

      <p className="mt-10 text-center font-elegant italic text-xl sm:text-2xl text-gold-deep halo">{WEDDING.dateDots}</p>
    </section>
  );
};
