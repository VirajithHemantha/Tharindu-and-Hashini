import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { Lotus, Reveal, SectionHeading } from './Ornaments';
import { useParams } from 'react-router-dom';
import { submitToGoogleSheet } from '../googleSheets';
import { COUPLE_NAMES } from '../weddingConfig';

const MAX_LEN = 500;

export const WishesForm: React.FC = () => {
  const { guestName } = useParams();
  const [name, setName] = useState(guestName?.trim() ?? '');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name');
    if (!message.trim()) return setError('Please write a wish');

    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('wishes', {
        name: name.trim(),
        message: message.trim(),
        invitedAs: guestName?.trim() ?? '',
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to send your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="wishes" aria-label="Wishes" className="relative py-24 sm:py-32 px-5 overflow-hidden text-ink">
      <SectionHeading eyebrow="Leave a blessing" title="Wishes" si="සුබ පැතුම්" />

      <Reveal className="relative mx-auto max-w-md">
        {/* A second sheet peeking out behind the letter */}
        <span className="absolute inset-0 rotate-[2.5deg] rounded-xl bg-[#F3E9D0] border border-gold/30" aria-hidden="true" />

        <div className="paper relative rounded-xl px-7 sm:px-10 pt-10 pb-10">
          {/* Lotus stamp */}
          <div className="absolute top-5 right-5 rotate-6 border-2 border-dashed border-gold/50 p-2 text-gold" aria-hidden="true">
            <Lotus className="w-9 h-6" />
          </div>

          {submitted ? (
            <div role="status" className="py-12 text-center">
              <p className="font-display text-5xl text-gold-deep mb-3">Thank you!</p>
              <p className="font-elegant italic text-lg">Your wishes mean the world to us ❤️</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col">
              <p className="font-display text-3xl text-gold-deep pr-16">Dear {COUPLE_NAMES},</p>
              <p className="mt-1 font-elegant italic">Share your love for {COUPLE_NAMES}</p>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MAX_LEN))}
                placeholder="Write your wishes for the couple…"
                aria-label="Your wishes"
                rows={5}
                disabled={isSubmitting}
                className="ruled mt-4 w-full resize-none bg-transparent font-elegant italic font-semibold text-lg text-ink focus:outline-none focus:bg-gold/5 placeholder:text-ink/50 placeholder:font-normal"
              />
              <p className="text-right text-[10px] opacity-70 mt-1">{message.length}/{MAX_LEN}</p>

              <label className="mt-4 flex items-end gap-3">
                <span className="font-display text-2xl text-gold-deep leading-none whitespace-nowrap">With love,</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  disabled={isSubmitting}
                  className="min-w-0 flex-1 bg-transparent border-b border-gold/60 font-elegant font-semibold text-lg text-gold-deep focus:outline-none focus:border-gold-deep focus:border-b-2 placeholder:text-ink/50 placeholder:italic placeholder:font-normal"
                />
              </label>

              {error && <p role="alert" className="text-red-700 text-xs mt-3">{error}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold mt-8 self-center inline-flex items-center gap-2 px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Sending...' : 'Send Wishes'}
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
};
