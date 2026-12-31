import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Infinity as InfinityIcon, Mail, MailOpen, Sparkles } from 'lucide-react';
import {
  APPRECIATION_HEADING,
  APPRECIATION_ITEMS,
  INFINITY_LOVE_SECTION,
  SECRET_ENVELOPE,
  UNDERSTANDING_LETTER,
} from '../data/storyContent';

export const AppreciationCards: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [infinityOpen, setInfinityOpen] = useState(false);
  const [understandingOpen, setUnderstandingOpen] = useState(false);
  const [eyesEnvelopeOpen, setEyesEnvelopeOpen] = useState(false);

  const toggleCard = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="chapter-2"
      aria-label="Chapter 02: What I Adore and Infinity"
      className="relative w-full max-w-full overflow-hidden bg-gradient-to-b from-[#1a0f2b] via-[#26143a] to-[#fdf4f6] px-4 py-14 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Chapter header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#f5b8c8] sm:text-xs sm:tracking-[0.22em]">
            CHAPTER 02 · WHAT I ADORE &amp; INFINITY
          </p>
          <h2 className="chapter-title mt-3 font-serif font-medium tracking-tight text-[#faf6f0] sm:mt-3.5">
            {APPRECIATION_HEADING}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#e4d4f4]/80 sm:text-base">
            Tap any card to flip it for a tiny secret note.
          </p>
        </motion.header>

        {/* 6 concise interactive appreciation cards */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {APPRECIATION_ITEMS.map((item, idx) => {
            const isFlipped = flippedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(item.id)}
                  aria-expanded={isFlipped}
                  aria-label={`Reason ${item.id}: ${item.title}. ${isFlipped ? 'Hide note' : 'Read note'}`}
                  className={`group relative flex min-h-[148px] w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ease-out ${
                    isFlipped
                      ? 'border-[#e6c687]/65 bg-[#fdf8f2] text-[#2b1a29] shadow-[0_16px_32px_-16px_rgba(24,10,36,0.35)]'
                      : 'border-white/15 bg-[#201233]/82 text-[#faf6f0] shadow-[0_12px_28px_-16px_rgba(8,3,15,0.6)] hover:-translate-y-0.5 hover:border-[#f5b8c8]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-serif text-sm tabular-nums ${
                        isFlipped ? 'text-[#b5486c]' : 'text-[#e6c687]'
                      }`}
                    >
                      {String(item.id).padStart(2, '0')} · {item.title}
                    </span>
                    <Heart
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isFlipped
                          ? 'scale-110 fill-[#d15379] text-[#d15379]'
                          : 'text-[#f5b8c8]/70 group-hover:scale-110'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-3.5">
                    <AnimatePresence mode="wait" initial={false}>
                      {!isFlipped ? (
                        <motion.p
                          key="front"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.18 }}
                          className="font-serif text-lg leading-snug text-[#faf6f0]"
                        >
                          {item.text}
                        </motion.p>
                      ) : (
                        <motion.div
                          key="back"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.18 }}
                        >
                          <p className="font-hand text-2xl leading-snug text-[#7e2d4b]">
                            {item.backNote}
                          </p>
                          <p className="mt-1.5 text-xs text-[#6f536c]">{item.text}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <p
                    className={`mt-3 text-xs ${
                      isFlipped ? 'text-[#87657d]' : 'text-[#cdb4db]/65'
                    }`}
                  >
                    {isFlipped ? 'Tap to flip back' : 'Tap to flip'}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Infinity I Love You & I Miss You Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-14 max-w-3xl"
        >
          <button
            type="button"
            onClick={() => setInfinityOpen((prev) => !prev)}
            aria-expanded={infinityOpen}
            className="group relative w-full overflow-hidden rounded-3xl border border-[#e6c687]/35 bg-[radial-gradient(circle_at_top,_#33194e_0%,_#1c0e2e_70%,_#150a23_100%)] px-5 py-7 text-center text-[#faf6f0] shadow-[0_24px_60px_-22px_rgba(14,5,26,0.65)] transition-all duration-300 hover:border-[#f5b8c8]/55 sm:px-10 sm:py-10"
          >
            <div className="mx-auto mb-3 flex items-center justify-center gap-3 text-[#e6c687]">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e57a99]/18 shadow-[0_0_24px_rgba(245,184,200,0.4)]"
              >
                <InfinityIcon className="h-6 w-6 text-[#f5b8c8]" />
              </motion.span>
            </div>

            <h3 className="font-serif text-[clamp(1.35rem,5vw,1.875rem)] font-medium text-[#faf6f0]">
              {INFINITY_LOVE_SECTION.heading}
            </h3>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-serif text-lg tracking-wider text-[#f3e2bc] sm:mt-5 sm:gap-x-8 sm:text-2xl">
              <span>{INFINITY_LOVE_SECTION.badges[0]}</span>
              <span aria-hidden="true" className="text-[#e57a99]">
                ♥
              </span>
              <span>{INFINITY_LOVE_SECTION.badges[1]}</span>
            </div>

            <p className="mt-4 text-xs tracking-wide text-[#cdb4db]/80">
              {infinityOpen ? 'Tap to tuck away' : 'Tap to read one more time'}
            </p>

            <AnimatePresence initial={false}>
              {infinityOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mx-auto mt-6 max-w-lg space-y-2 border-t border-white/12 pt-6 font-serif text-lg leading-relaxed text-[#faf6f0]">
                    <p>{INFINITY_LOVE_SECTION.revealLines[0]}</p>
                    <p className="text-[#e9dff3]/90">{INFINITY_LOVE_SECTION.revealLines[1]}</p>
                    <p className="pt-1 italic text-[#f3e2bc]">
                      {INFINITY_LOVE_SECTION.revealLines[2]}
                    </p>
                    <p className="pt-1 font-serif text-2xl font-semibold text-[#f5b8c8]">
                      {INFINITY_LOVE_SECTION.revealLines[3]}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>

        {/* Two Expandable Personal Envelopes (Understanding Her + Through My Eyes) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Expandable Letter 01: I understand your little world */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col rounded-3xl border border-[#e7cdd6] bg-[#fff9fb] p-6 text-center text-[#2b1a29] shadow-[0_20px_45px_-20px_rgba(128,48,79,0.18)] sm:p-8"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fce7ee] text-[#b84068]">
              {understandingOpen ? (
                <MailOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Mail className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <p className="mt-3.5 text-xs font-medium tracking-[0.18em] text-[#a34d6d]">
              A QUIET PROMISE · FOR SWEETHEART
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#2b1a29]">
              {UNDERSTANDING_LETTER.heading}
            </h3>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setUnderstandingOpen((prev) => !prev)}
                aria-expanded={understandingOpen}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#2b1a29] px-6 py-2.5 text-sm font-medium text-[#faf6f0] transition-colors hover:bg-[#41253e]"
              >
                <Sparkles className="h-4 w-4 text-[#e6c687]" aria-hidden="true" />
                <span>{understandingOpen ? 'Fold note closed' : 'Open this note'}</span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {understandingOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="letter-stationery mt-5 rounded-2xl border border-[#e5d5c3] p-5 text-left sm:mt-6 sm:p-6"
                >
                  <div className="love-letter space-y-3 font-hand text-[#2f1d2c]">
                    {UNDERSTANDING_LETTER.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Expandable Letter 02: Through My Eyes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="flex flex-col rounded-3xl border border-[#e7cdd6] bg-[#fff9fb] p-5 text-center text-[#2b1a29] shadow-[0_20px_45px_-20px_rgba(128,48,79,0.18)] sm:p-8"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f5e9fb] text-[#7d4b96]">
              {eyesEnvelopeOpen ? (
                <MailOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Mail className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <p className="mt-3.5 text-xs font-medium tracking-[0.18em] text-[#7d4b96]">
              A PRIVATE ENVELOPE · FOR HONEYBEE
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#2b1a29]">
              {SECRET_ENVELOPE.title}
            </h3>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setEyesEnvelopeOpen((prev) => !prev)}
                aria-expanded={eyesEnvelopeOpen}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#d6b7cf] bg-[#faf2f8] px-6 py-2.5 text-sm font-medium text-[#4a2346] transition-colors hover:bg-[#f2e2ef]"
              >
                <Sparkles className="h-4 w-4 text-[#b5486c]" aria-hidden="true" />
                <span>{eyesEnvelopeOpen ? 'Fold envelope closed' : 'Open the envelope'}</span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {eyesEnvelopeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="letter-stationery mt-5 rounded-2xl border border-[#e5d5c3] p-5 text-left sm:mt-6 sm:p-6"
                >
                  <div className="love-letter space-y-3 font-hand text-[#2f1d2c]">
                    {SECRET_ENVELOPE.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
