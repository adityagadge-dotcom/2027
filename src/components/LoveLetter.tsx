import React from 'react';
import { motion } from 'framer-motion';
import {
  FINAL_LETTER_PARAGRAPHS,
  FINAL_LETTER_SIGN_OFF,
  FINAL_PS_LINES,
} from '../data/storyContent';

export const LoveLetter: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85 }}
      className="mx-auto mt-10 max-w-3xl sm:mt-14"
    >
      <article className="letter-stationery relative rounded-3xl border border-[#e3cfb9] px-5 py-7 text-left text-[#2b1a29] sm:px-12 sm:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#e5d4c0] pb-3.5 text-[11px] font-medium tracking-[0.16em] text-[#8d495f] sm:mb-8 sm:pb-4 sm:text-xs sm:tracking-[0.18em]">
          <span>NEW YEAR 2027 · A LETTER FOR RISHIM</span>
          <span>1 JAN 2027</span>
        </div>

        <div className="love-letter space-y-4 font-hand text-[#2b1a29]">
          {FINAL_LETTER_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? 'text-[clamp(1.6rem,5.8vw,2.15rem)] font-semibold text-[#7d2e4c]'
                  : index === FINAL_LETTER_PARAGRAPHS.length - 1
                    ? 'pt-2 font-semibold text-[#6e2442]'
                    : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 space-y-1 text-right font-hand text-[clamp(1.5rem,5.4vw,2rem)] leading-snug text-[#7d2e4c] sm:mt-10">
          <p className="font-semibold">{FINAL_LETTER_SIGN_OFF[0]}</p>
          <p>{FINAL_LETTER_SIGN_OFF[1]}</p>
        </div>
      </article>

      {/* P.S. Lifetime Subscription Note */}
      <div className="mt-7 rounded-2xl border border-[#f5b8c8]/25 bg-white/[0.06] px-5 py-5 text-center text-[#faf6f0] backdrop-blur-sm sm:mt-8 sm:px-6 sm:py-6">
        <div className="space-y-1.5 font-serif text-base leading-relaxed sm:text-xl">
          {FINAL_PS_LINES.map((line, idx) => (
            <p key={idx} className={idx === 2 ? 'text-[#f3e2bc]' : undefined}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
