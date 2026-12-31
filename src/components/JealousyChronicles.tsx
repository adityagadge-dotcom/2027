import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Camera, Eye, EyeOff } from 'lucide-react';
import { JEALOUSY_CONTENT } from '../data/storyContent';
import { MemoryPhoto } from './MemoryPhoto';

export const JealousyChronicles: React.FC = () => {
  const [stampedCount, setStampedCount] = useState(0);
  const [busStoryOpen, setBusStoryOpen] = useState(false);

  const evidence = JEALOUSY_CONTENT.shubmanEvidence;

  const handleStampClick = () => {
    setStampedCount((prev) => prev + 1);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.72 },
        colors: ['#d15379', '#f5b8c8', '#e6c687'],
        scalar: 0.8,
      });
    }
  };

  return (
    <div className="scrapbook-surface relative mt-14 overflow-hidden rounded-[1.75rem] border border-[#e6d5c3] px-4 py-10 text-[#2b1a29] sm:mt-16 sm:rounded-[2rem] sm:px-9 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Sub-chapter Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#9c3e5e] sm:text-xs sm:tracking-[0.22em]">
            THE JEALOUSY CHRONICLES 😂
          </p>
          <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3">
            {JEALOUSY_CONTENT.heading}
          </h3>
        </motion.header>

        {/* Two Comic Scrapbook Case Dossiers */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-7 lg:grid-cols-2">
          {/* Episode 01: THE BHANGYASHREE INCIDENT */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl border-2 border-[#2b1a29] bg-[#fffcf7] p-5 shadow-[4px_4px_0px_#e8c5d0] sm:-rotate-[0.5deg] sm:p-7 sm:shadow-[6px_6px_0px_#e8c5d0]"
          >
            <div
              aria-hidden="true"
              className="absolute -top-3 left-6 h-6 w-20 -rotate-3 bg-[#f5b8c8]/75 sm:left-8"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#a63f63]">
                  {JEALOUSY_CONTENT.episode1.label.toUpperCase()}
                </p>
                <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#2b1a29] sm:text-2xl">
                  {JEALOUSY_CONTENT.episode1.title}
                </h4>
              </div>

              {/* Animated Detective Magnifying Glass + Cute Pouty Face SVG */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [0, -7, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="shrink-0"
              >
                <svg viewBox="0 0 88 88" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                  <circle cx="38" cy="38" r="24" fill="#fde7ee" stroke="#2b1a29" strokeWidth="3.5" />
                  <circle cx="30" cy="35" r="2.6" fill="#2b1a29" />
                  <circle cx="46" cy="35" r="2.6" fill="#2b1a29" />
                  <path d="M25 29L33 32" stroke="#2b1a29" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M51 29L43 32" stroke="#2b1a29" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="25" cy="41" r="3.5" fill="#f29cb5" />
                  <circle cx="51" cy="41" r="3.5" fill="#f29cb5" />
                  <path d="M33 46Q38 42 43 46" stroke="#2b1a29" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M56 56L75 75" stroke="#2b1a29" strokeWidth="7" strokeLinecap="round" />
                  <path d="M56 56L75 75" stroke="#d4a359" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </motion.div>
            </div>

            <div className="mt-5 space-y-3 text-base leading-relaxed text-[#3d283b]">
              {JEALOUSY_CONTENT.episode1.lines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </motion.article>

          {/* Episode 02: THE SHUBMAN GILL SITUATION */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative rounded-3xl border-2 border-[#2b1a29] bg-[#fffcf7] p-5 shadow-[4px_4px_0px_#d8c7eb] sm:rotate-[0.5deg] sm:p-7 sm:shadow-[6px_6px_0px_#d8c7eb]"
          >
            <div
              aria-hidden="true"
              className="absolute -top-3 right-6 h-6 w-20 rotate-3 bg-[#cdb4db]/80 sm:right-8"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#6d458a]">
                  {JEALOUSY_CONTENT.episode2.label.toUpperCase()}
                </p>
                <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#2b1a29] sm:text-2xl">
                  {JEALOUSY_CONTENT.episode2.title}
                </h4>
              </div>

              {/* Cricket Bat & Red Cricket Ball Scrapbook Sticker SVG */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="shrink-0"
              >
                <svg viewBox="0 0 88 88" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                  <g transform="rotate(-30 44 44)">
                    <rect x="38" y="10" width="9" height="20" rx="3" fill="#2b1a29" />
                    <rect
                      x="31"
                      y="28"
                      width="23"
                      height="46"
                      rx="5"
                      fill="#f3d9ad"
                      stroke="#2b1a29"
                      strokeWidth="3.2"
                    />
                    <line x1="42.5" y1="30" x2="42.5" y2="72" stroke="#d4a359" strokeWidth="2" />
                  </g>
                  <circle cx="64" cy="62" r="13" fill="#c93b5b" stroke="#2b1a29" strokeWidth="3" />
                  <path
                    d="M55 55C60 60 67 64 73 68"
                    stroke="#fffaf0"
                    strokeWidth="2"
                    strokeDasharray="3 2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>

            <div className="mt-5 space-y-3 text-base leading-relaxed text-[#3d283b]">
              {JEALOUSY_CONTENT.episode2.lines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </motion.article>
        </div>

        {/* NEW: SHUBMAN GILL SECRET BUS AD PHOTOGRAPHIC EVIDENCE */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative mt-8 rounded-3xl border-2 border-[#2b1a29] bg-[#fffaf4] p-5 shadow-[4px_4px_0px_#e4c3d3] sm:mt-10 sm:p-8 sm:shadow-[7px_7px_0px_#e4c3d3]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#d8c1b6] pb-3.5 sm:pb-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#a6365c] sm:text-xs sm:tracking-[0.16em]">
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{evidence.label}</span>
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-[#6d458a]">
              {evidence.metadata}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-12">
            {/* Evidence Photo Frame */}
            <div className="lg:col-span-5">
              <MemoryPhoto
                src={evidence.assetPath}
                assetName={evidence.assetName}
                alt={evidence.alt}
                caption="Secretly clicked on the way to college"
                frameStyle="evidence"
                aspectClass="aspect-[4/3]"
              />
            </div>

            {/* Interactive Story Reveal */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7b586e] sm:text-xs sm:tracking-[0.18em]">
                CONFESSION ARCHIVE · NEVER SENT UNTIL TODAY
              </p>
              <h4 className="mt-2 font-serif text-[clamp(1.35rem,5vw,1.875rem)] leading-snug font-semibold text-[#2b1a29]">
                I have a tiny confession to make, Rishu...
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#5c4057] sm:text-base">
                I clicked this photo on my morning ride to college and hid it from you for a
                very serious reason.
              </p>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setBusStoryOpen((prev) => !prev)}
                  aria-expanded={busStoryOpen}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#2b1a29] px-5 py-3 text-sm font-semibold tracking-wide text-[#faf6f0] shadow-md transition-all duration-200 hover:bg-[#432641] active:scale-[0.98] sm:w-auto sm:px-6"
                >
                  {busStoryOpen ? (
                    <EyeOff className="h-4 w-4 shrink-0 text-[#f5b8c8]" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4 shrink-0 text-[#e6c687]" aria-hidden="true" />
                  )}
                  <span>
                    {busStoryOpen ? 'Hide the confession' : evidence.buttonLabel}
                  </span>
                </button>
              </div>

              <AnimatePresence initial={false}>
                {busStoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 rounded-2xl border border-[#e3c8d2] bg-[#fff5f8] p-5 text-left sm:p-6"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#ebd3dc] pb-2.5 text-xs font-semibold tracking-[0.16em] text-[#9c3257]">
                      <span>{evidence.caseTitle}</span>
                      <span className="font-mono tabular-nums text-[#7b586e]">
                        {evidence.metadata}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-sm leading-relaxed text-[#382135] sm:text-base">
                      {evidence.storyLines.map((line, idx) => (
                        <p
                          key={idx}
                          className={
                            line === 'NO.'
                              ? 'font-serif text-lg font-bold text-[#b82d58]'
                              : idx === evidence.storyLines.length - 1
                                ? 'pt-1 font-medium text-[#6d3b66]'
                                : undefined
                          }
                        >
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="mt-5 flex justify-start">
                      <motion.span
                        initial={{ scale: 1.2, rotate: -6, opacity: 0 }}
                        animate={{ scale: 1, rotate: -2, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        className="inline-block rounded-lg border-2 border-dashed border-[#c2335c] bg-[#fde4ec] px-4 py-2 text-xs font-bold tracking-[0.14em] text-[#a32047]"
                      >
                        {evidence.stamp}
                      </motion.span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.article>

        {/* Final Verdict & Animated Love Court Stamp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-8 max-w-3xl rounded-3xl border-2 border-[#2b1a29] bg-[#fff9f2] px-5 py-7 text-center shadow-[4px_4px_0px_#f3d5a5] sm:mt-10 sm:px-9 sm:py-8 sm:shadow-[7px_7px_0px_#f3d5a5]"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#9c3e5e]">
            FINAL VERDICT
          </p>
          <h4 className="mt-2.5 font-serif text-[clamp(1.35rem,5vw,1.875rem)] font-bold tracking-tight text-[#2b1a29]">
            {JEALOUSY_CONTENT.verdictTitle}
          </h4>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#4c334a] sm:text-base">
            {JEALOUSY_CONTENT.verdictSentence}
          </p>

          <div className="mt-6 flex flex-col items-center">
            <motion.button
              type="button"
              key={stampedCount}
              onClick={handleStampClick}
              initial={{ scale: 1.18, rotate: -6, opacity: 0.8 }}
              whileInView={{ scale: 1, rotate: -2, opacity: 1 }}
              viewport={{ once: true }}
              whileTap={{ scale: 0.94, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              aria-label="Stamp Love Court Case Closed"
              className="inline-flex min-h-[52px] max-w-full items-center justify-center rounded-xl border-[3px] border-dashed border-[#c2335c] bg-[#fde9ef] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#a8224a] transition-colors hover:bg-[#fbd8e3] sm:px-6 sm:text-sm sm:tracking-[0.14em]"
            >
              <span>{JEALOUSY_CONTENT.stampText}</span>
            </motion.button>
            <p className="mt-2.5 text-xs text-[#7b586e]">
              {stampedCount > 0
                ? `Officially stamped ${stampedCount + 1} times — cuddles sentence legally binding.`
                : 'Tap the stamp to lock in the cuddle sentence.'}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
