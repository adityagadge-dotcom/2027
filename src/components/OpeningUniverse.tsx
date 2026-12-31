import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { OPENING_CONTENT, STORY_CONFIG } from '../data/storyContent';
import { FloatingDecorations } from './FloatingDecorations';

interface OpeningUniverseProps {
  hasEntered: boolean;
  onEnterUniverse: () => void;
}

export const OpeningUniverse: React.FC<OpeningUniverseProps> = ({
  hasEntered,
  onEnterUniverse,
}) => {
  const [entering, setEntering] = useState(false);

  const handleEnterClick = () => {
    if (entering) return;
    setEntering(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.62 },
        colors: ['#f5b8c8', '#e6c687', '#cdb4db', '#faf6f0', '#e57a99'],
        scalar: 0.9,
        ticks: 180,
      });
    }

    onEnterUniverse();
    window.setTimeout(() => setEntering(false), 600);
  };

  return (
    <section
      id="chapter-1"
      aria-label="Chapter 01: Enter Your Universe"
      className="min-h-screen-safe relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2d1747_0%,_#180d29_50%,_#10081a_100%)] px-4 pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(5.75rem+env(safe-area-inset-bottom))] text-center sm:px-5 sm:py-20"
    >
      <FloatingDecorations variant="universe" />

      {/* Luminous crescent moon */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-[calc(1.25rem+env(safe-area-inset-top))] right-4 opacity-80 sm:top-14 sm:right-16 sm:opacity-100"
      >
        <div className="relative h-14 w-14 sm:h-28 sm:w-28">
          <div className="absolute inset-0 rounded-full bg-[#f3e2bc]/20 blur-xl sm:blur-2xl" />
          <svg viewBox="0 0 120 120" className="relative h-full w-full drop-shadow-[0_0_24px_rgba(243,226,188,0.45)]">
            <defs>
              <radialGradient id="moonGlow" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fffaf0" />
                <stop offset="65%" stopColor="#f3e2bc" />
                <stop offset="100%" stopColor="#dfb97a" />
              </radialGradient>
            </defs>
            <path
              d="M72 16C45 19 24 41 24 68C24 96 47 112 76 108C56 102 45 84 48 62C51 40 62 24 72 16Z"
              fill="url(#moonGlow)"
            />
          </svg>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] font-medium tracking-[0.2em] text-[#e6c687] sm:text-xs sm:tracking-[0.22em]"
        >
          CHAPTER 01 · {STORY_CONFIG.celebrationDates}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="mt-4 font-serif text-[clamp(2.15rem,9.5vw,3.75rem)] leading-[1.12] font-medium tracking-tight text-[#faf6f0] sm:mt-5"
        >
          {OPENING_CONTENT.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-3.5 font-serif text-[clamp(1.28rem,5.4vw,1.875rem)] leading-snug italic text-[#f5b8c8] sm:mt-4"
        >
          {OPENING_CONTENT.lead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55 }}
          className="chapter-description mx-auto mt-6 max-w-xl space-y-2.5 text-[#e9dff3]/92 sm:mt-8 sm:space-y-3"
        >
          {OPENING_CONTENT.bodyParagraphs.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.75 }}
          className="mx-auto mt-6 max-w-lg rounded-2xl border border-[#f5b8c8]/20 bg-white/[0.04] px-5 py-4 backdrop-blur-sm sm:mt-7 sm:px-6 sm:py-5"
        >
          <p className="font-serif text-[clamp(1.05rem,4.2vw,1.25rem)] leading-relaxed text-[#faf6f0]">
            {OPENING_CONTENT.princessLines[0]}
          </p>
          <p className="mt-1.5 font-serif text-[clamp(1.05rem,4.2vw,1.25rem)] italic text-[#f3e2bc]">
            {OPENING_CONTENT.princessLines[1]}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.95 }}
          className="mt-8 flex flex-col items-center gap-3.5 sm:mt-10 sm:gap-4"
        >
          <button
            type="button"
            onClick={handleEnterClick}
            className="group relative inline-flex min-h-[54px] w-full max-w-xs items-center justify-center rounded-full bg-gradient-to-r from-[#d15379] via-[#df6b8f] to-[#d99d62] px-7 py-3.5 text-sm font-semibold tracking-[0.14em] text-[#faf6f0] shadow-[0_0_32px_rgba(229,122,153,0.4)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_42px_rgba(230,198,135,0.5)] active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-8"
          >
            <span className="whitespace-nowrap">{OPENING_CONTENT.ctaLabel}</span>
          </button>

          <p className="max-w-md text-xs leading-relaxed text-[#cdb4db]/75">
            {hasEntered
              ? 'Scroll gently or use the chapter guide below whenever you want to pause.'
              : 'Our story began on 11 December 2026 · Our first New Year together'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
