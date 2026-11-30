import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CornerFlourish, Lotus, Reveal, SectionHeading } from './Ornaments';
import { submitToGoogleSheet } from '../googleSheets';

// RSVP: guest name, party size and accept / decline, saved to the Google Sheet.
export const RSVPForm: React.FC = () => {
  const { guestName } = useParams();
  const [name, setName] = useState(guestName?.trim() ?? '');
  const [guests, setGuests] = useState('1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<'Accepts' | 'Declines' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRSVP = async (status: 'Accepts' | 'Declines') => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', {
        name: name.trim(),
        status,
        guests: status === 'Accepts' ? Number(guests) : 0,
        invitedAs: guestName?.trim() ?? '',
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(status);
    } catch (err) {
      console.error(err);
      setError('Failed to submit RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="rsvp" aria-label="RSVP" className="relative py-24 sm:py-32 px-5 overflow-hidden text-ink">
      <SectionHeading eyebrow="Kindly respond" title="RSVP" si="ඔබගේ පැමිණීම දන්වන්න" />

      <Reveal className="mx-auto max-w-md">
        <div className="paper relative overflow-hidden rounded-3xl px-6 sm:px-10 pt-12 pb-10 text-center">
          <CornerFlourish className="top-3 left-3" />
          <CornerFlourish className="top-3 right-3 rotate-90" />

          {submitted ? (
            <div role="status" className="py-8">
              <Lotus className="w-14 h-10 mx-auto text-gold" />
              <p className="font-display text-5xl text-gold-deep mt-3 mb-2">Thank you!</p>
              <p className="font-elegant italic text-lg">
                {submitted === 'Accepts' ? 'We can’t wait to celebrate with you.' : 'You will be missed. Thank you for letting us know.'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-7 items-center">
              <div>
                <Lotus className="w-12 h-8 mx-auto text-gold" />
                <p className="mt-3 font-elegant italic text-xl sm:text-2xl text-gold-deep leading-snug">
                  Will you be joining us?
                </p>
              </div>

              <label className="w-full">
                <span className="block mb-2 text-[10px] uppercase tracking-[0.3em]">Your name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-transparent border-b border-gold/60 text-center font-elegant font-semibold text-xl text-gold-deep pb-2 focus:outline-none focus:border-gold-deep focus:border-b-2 placeholder:text-ink/50 placeholder:italic placeholder:font-normal"
                  disabled={isSubmitting}
                />
              </label>

              <fieldset disabled={isSubmitting}>
                <legend className="mx-auto mb-3 text-[10px] uppercase tracking-[0.3em]">Number of guests</legend>
                <div className="flex justify-center gap-2">
                  {['1', '2', '3', '4', '5', '6'].map((n) => (
                    <label key={n} className="cursor-pointer">
                      <input type="radio" name="guests" value={n} checked={guests === n} onChange={() => setGuests(n)} className="peer sr-only" />
                      <span className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center font-elegant font-semibold text-lg lining-nums transition peer-checked:bg-gold-deep peer-checked:border-gold-deep peer-checked:text-ivory peer-checked:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-deep">
                        {n}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && <p role="alert" className="text-red-700 text-xs -mt-3">{error}</p>}

              <div className="flex flex-col gap-3 w-full">
                <button
                  type="button"
                  onClick={() => handleRSVP('Accepts')}
                  disabled={isSubmitting}
                  className="btn-gold w-full py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Joyfully Accepts'}
                </button>
                <button
                  type="button"
                  onClick={() => handleRSVP('Declines')}
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full border border-gold/50 bg-ivory/70 text-xs font-medium uppercase tracking-[0.3em] text-gold-deep hover:bg-gold/10 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Regretfully Declines'}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
};
