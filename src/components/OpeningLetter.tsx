import React from 'react';
import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { OPENING_LETTER } from '../data/storyContent';
import { FloatingDecorations } from './FloatingDecorations';

interface OpeningLetterProps {
  onContinueToUniverse: () => void;
}

export const OpeningLetter: React.FC<OpeningLetterProps> = ({
  onContinueToUniverse,
}) => {
  return (
    <section
      id="chapter-1"
      aria-label="Chapter 01: Opening Letter"
      className="min-h-screen-safe relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2a1542_0%,_#170c27_52%,_#10081a_100%)] px-4 pt-[calc(2.5rem+env(safe-area-inset-top))] pb-[calc(3rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-16"
    >
      <FloatingDecorations variant="universe" />

      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-5 text-center"
        >
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c687]/35 bg-[#e6c687]/10 text-[#e6c687]">
            <Feather className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#f5b8c8] sm:text-xs sm:tracking-[0.22em]">
            BEFORE WE BEGIN · FOR RISHIM
          </p>
          <h1 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#faf6f0]">
            {OPENING_LETTER.heading}
          </h1>
        </motion.div>

        {/* Handwritten Parchment Letter */}
        <motion.article
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.55,
                staggerChildren: 0.16,
                delayChildren: 0.2,
              },
            },
          }}
          className="letter-stationery relative overflow-hidden rounded-3xl border border-[#e5d2bc] px-5 py-6 text-left text-[#2b1a29] sm:px-10 sm:py-10"
        >
          {/* Delicate botanical corner lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 border-t border-r border-[#d4a359]/45 sm:top-4 sm:right-4 sm:h-7 sm:w-7"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 border-b border-l border-[#d4a359]/45 sm:bottom-4 sm:left-4 sm:h-7 sm:w-7"
          />

          <p className="love-letter font-hand text-[#2b1a29]">
            {OPENING_LETTER.sentences.map((sentence, idx) => (
              <motion.span
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 5 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="inline"
              >
                {sentence}
                {idx < OPENING_LETTER.sentences.length - 1 ? ' ' : ''}
              </motion.span>
            ))}
          </p>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
          className="mt-6 flex justify-center sm:mt-7"
        >
          <button
            type="button"
            onClick={onContinueToUniverse}
            className="inline-flex min-h-[52px] w-full max-w-xs items-center justify-center rounded-full bg-gradient-to-r from-[#d15379] via-[#e26d90] to-[#d9a264] px-6 py-3.5 text-center text-sm font-semibold tracking-wide text-[#faf6f0] shadow-[0_0_32px_rgba(229,122,153,0.38)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-7"
          >
            <span>{OPENING_LETTER.ctaLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
