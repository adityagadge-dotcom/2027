import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Feather, RotateCcw } from 'lucide-react';
import {
  SHAYARI_AFTERMATH,
  SHAYARI_HEADING,
  SHAYARIS,
} from '../data/storyContent';
import { FloatingDecorations } from './FloatingDecorations';
import { JealousyChronicles } from './JealousyChronicles';

export const ShayariArchive: React.FC = () => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="chapter-3"
      aria-label="Chapter 03: Shayaris and Jealousy Files"
      className="paper-surface relative w-full max-w-full overflow-hidden border-t border-[#eadcc8] px-4 py-14 text-[#2b1a29] sm:px-8 sm:py-24"
    >
      <FloatingDecorations variant="petals" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Archival Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a37a]/45 bg-[#fbf1e4] text-[#8d495f]">
            <Feather className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#8d495f] sm:text-xs sm:tracking-[0.22em]">
            CHAPTER 03 · SHAYARIS &amp; JEALOUSY FILES
          </p>
          <h2 className="chapter-title mt-3 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3.5">
            {SHAYARI_HEADING}
          </h2>
        </motion.header>

        {/* Two animated parchment shayari letters (preserved verbatim) */}
        <div key={replayKey} className="mx-auto mt-9 max-w-4xl space-y-6 sm:mt-10 sm:space-y-8">
          {SHAYARIS.map((shayari, shayariIdx) => (
            <motion.article
              key={shayari.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.45,
                    delay: shayariIdx * 0.12,
                    staggerChildren: 0.075,
                    delayChildren: shayariIdx === 0 ? 0.08 : 0.16,
                  },
                },
              }}
              className="letter-stationery relative overflow-hidden rounded-2xl border border-[#e2cfb8] px-5 py-6 sm:px-11 sm:py-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 border-t border-r border-[#d4a359]/45 sm:top-4 sm:right-4 sm:h-7 sm:w-7"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 border-b border-l border-[#d4a359]/45 sm:bottom-4 sm:left-4 sm:h-7 sm:w-7"
              />

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e5d5c1] pb-2.5 sm:mb-5">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#8f4c62] sm:text-xs sm:tracking-[0.2em]">
                  {shayari.label.toUpperCase()}
                </span>
                <span className="font-serif text-xs italic text-[#7a5d66]">
                  Written for Rishim
                </span>
              </div>

              <blockquote className="space-y-2 text-center sm:space-y-2.5 sm:text-left">
                {shayari.lines.map((line, lineIdx) => (
                  <motion.p
                    key={lineIdx}
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.38,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }}
                    className="shayari-line font-hand text-[#2b1a29]"
                  >
                    {line}
                  </motion.p>
                ))}
              </blockquote>
            </motion.article>
          ))}
        </div>

        {/* Concise reflection + replay button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-10 max-w-2xl text-center"
        >
          <p className="font-serif text-lg italic text-[#7e3752] sm:text-xl">
            {SHAYARI_AFTERMATH[0]}
          </p>
          <p className="mt-1.5 font-serif text-lg font-medium text-[#2b1a29] sm:text-xl">
            {SHAYARI_AFTERMATH[1]}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setReplayKey((prev) => prev + 1)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#c88ea2] bg-[#fdf3f6] px-6 py-2.5 text-sm font-medium text-[#7b2d4b] transition-colors hover:bg-[#fae3eb]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Read them again, Baccha ❤️</span>
            </button>
          </div>
        </motion.div>

        {/* Integrated Jealousy Chronicles + Shubman Bus Evidence */}
        <JealousyChronicles />
      </div>
    </section>
  );
};
