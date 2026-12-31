import React from 'react';
import { motion } from 'framer-motion';
import { EVERYDAY_DREAMS, EVERYDAY_DREAMS_HEADING } from '../data/storyContent';
import { EverlastingGarden } from './EverlastingGarden';
import { ShirtCollarScene } from './ShirtCollarScene';

export const FutureMemories: React.FC = () => {
  return (
    <section
      id="chapter-5"
      aria-label="Chapter 05: Everlasting Flowers and Everyday Little Dreams"
      className="relative w-full max-w-full overflow-hidden bg-gradient-to-b from-[#f9eef3] via-[#2b1742] to-[#130820] px-4 py-14 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Chapter Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#9b4469] sm:text-xs sm:tracking-[0.22em]">
            CHAPTER 05 · FLOWERS THAT NEVER FADE &amp; EVERYDAY DREAMS
          </p>
          <h2 className="chapter-title mt-3 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3.5">
            Blooms that stay, and little days I can&apos;t wait to live with you.
          </h2>
        </motion.header>

        {/* NEW: Virtual Flower Garden */}
        <EverlastingGarden />

        {/* Everyday Little Dreams */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-14 text-center text-[#faf6f0] sm:mt-20"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#e6c687] sm:text-xs sm:tracking-[0.22em]">
            EVERYDAY LITTLE DREAMS · 2027
          </p>
          <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#faf6f0] sm:mt-3">
            {EVERYDAY_DREAMS_HEADING}
          </h3>
        </motion.div>

        {/* 3 Illustrated Personal Dream Cards (Coffee, Pani Puri, Sleeping in My Arms) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 md:gap-6">
          {EVERYDAY_DREAMS.map((dream, idx) => (
            <motion.article
              key={dream.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/14 bg-[#221236]/90 text-left text-[#faf6f0] shadow-[0_20px_50px_-24px_rgba(8,3,16,0.75)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2c1944]">
                <img
                  src={dream.imageSrc}
                  alt={dream.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#e6c687]">
                  {dream.kicker}
                </p>
                <h4 className="mt-2 font-serif text-xl font-medium text-[#faf6f0] sm:text-2xl">
                  {dream.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#e6daf2]/90 sm:mt-3 sm:text-[15px]">
                  {dream.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Dream 04: The Shirt Collar Incident */}
        <ShirtCollarScene />
      </div>
    </section>
  );
};
