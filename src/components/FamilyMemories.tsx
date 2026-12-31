import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE_POLAROIDS, FAMILY_MEMORIES, STORY_CONFIG } from '../data/storyContent';
import { MemoryPhoto } from './MemoryPhoto';
import { VidyaviharTimeline } from './VidyaviharTimeline';
import { CheruTribute } from './CheruTribute';

export const FamilyMemories: React.FC = () => {
  const childhood = FAMILY_MEMORIES[0];
  const ganpati = FAMILY_MEMORIES[1];
  const cheru = FAMILY_MEMORIES[2];

  return (
    <section
      id="chapter-4"
      aria-label="Chapter 04: Our Journey, Family and Cheru"
      className="relative w-full max-w-full overflow-hidden border-t border-[#ebd9c9] bg-gradient-to-b from-[#faf2e8] via-[#fdf6ec] to-[#f9eef3] px-4 py-14 text-[#2b1a29] sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Chapter Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#9b5b3c] sm:text-xs sm:tracking-[0.22em]">
            CHAPTER 04 · OUR JOURNEY, FAMILY &amp; CHERU
          </p>
          <h2 className="chapter-title mt-3 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3.5">
            How our paths crossed, and the world that shaped you.
          </h2>
        </motion.header>

        <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-20">
          {/* NEW: VIDYAVIHAR TO US INTERACTIVE TIMELINE */}
          <VidyaviharTimeline />

          {/* COUPLE POLAROIDS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="overflow-hidden rounded-[1.75rem] border border-[#ebd7de] bg-[#fdfaf7] px-4 py-8 text-[#2b1a29] shadow-[0_22px_55px_-26px_rgba(44,18,45,0.18)] sm:rounded-[2rem] sm:px-10 sm:py-14"
          >
            <div className="mx-auto max-w-xl text-center">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#a64b6d] sm:text-xs sm:tracking-[0.2em]">
                OUR BEGINNING · {STORY_CONFIG.relationshipStart}
              </p>
              <h3 className="chapter-subtitle mt-2.5 font-serif font-medium text-[#2b1a29]">
                You, In Polaroids
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5c4057]">
                {STORY_CONFIG.coreMessage}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-9 md:grid-cols-2 md:gap-8">
              {COUPLE_POLAROIDS.map((photo) => (
                <MemoryPhoto
                  key={photo.id}
                  src={photo.src}
                  assetName={photo.assetName}
                  alt={photo.alt}
                  caption={photo.caption}
                  frameStyle="polaroid"
                  tiltClass={photo.tiltClass}
                  aspectClass="aspect-[4/5]"
                />
              ))}
            </div>
          </motion.div>

          {/* HER CHILDHOOD WITH HER DAD */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="rounded-[1.75rem] border border-[#e7d6c3] bg-[#fffbf5] p-5 shadow-[0_22px_55px_-28px_rgba(88,52,32,0.16)] sm:rounded-[2rem] sm:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <MemoryPhoto
                  src={childhood.assetPath}
                  assetName={childhood.assetName}
                  alt={childhood.alt}
                  caption="Always a little princess"
                  frameStyle="childhood"
                  aspectClass="aspect-[4/5]"
                />
              </div>

              <div className="lg:col-span-7">
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#9b6440] sm:text-xs sm:tracking-[0.2em]">
                  {childhood.subtitle.toUpperCase()}
                </p>
                <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3">
                  {childhood.title}
                </h3>
                <div className="chapter-description mt-4 space-y-3 text-[#4b3446] sm:mt-5 sm:space-y-3.5">
                  {childhood.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* GANPATI BAPPA */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[1.75rem] border border-[#dfbc81]/70 bg-[radial-gradient(circle_at_top,_#fff8e6_0%,_#faebd0_58%,_#f5dfb7_100%)] p-5 text-[#3a2510] shadow-[0_24px_60px_-24px_rgba(176,120,38,0.26)] sm:rounded-[2rem] sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#f0be67]/28 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="mb-3 flex items-center gap-2.5 text-[#9c6318] sm:mb-3.5 sm:gap-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 28"
                    className="h-7 w-10 shrink-0"
                    fill="none"
                  >
                    <path
                      d="M20 2C17.5 6.2 17.5 10 20 12.2C22.5 10 22.5 6.2 20 2Z"
                      fill="#e58d26"
                    />
                    <path
                      d="M20 5.2C18.9 7.4 18.9 9.5 20 10.8C21.1 9.5 21.1 7.4 20 5.2Z"
                      fill="#ffe49e"
                    />
                    <path
                      d="M8 15C10.5 22 14.5 25 20 25C25.5 25 29.5 22 32 15H8Z"
                      fill="#b86b24"
                    />
                    <path
                      d="M6 15H34"
                      stroke="#8c4c12"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-[11px] font-semibold tracking-[0.16em] sm:text-xs sm:tracking-[0.2em]">
                    GANPATI BAPPA MORYA · A PRAYER FOR RISHU
                  </span>
                </div>

                <h3 className="chapter-subtitle font-serif font-medium tracking-tight text-[#331e0b]">
                  {ganpati.title}
                </h3>

                <div className="chapter-description mt-4 space-y-3 text-[#523419] sm:mt-5 sm:space-y-3.5">
                  {ganpati.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <MemoryPhoto
                  src={ganpati.assetPath}
                  assetName={ganpati.assetName}
                  alt={ganpati.alt}
                  caption="May Bappa always watch over you"
                  frameStyle="ganpati"
                  aspectClass="aspect-[4/5]"
                />
              </div>
            </div>
          </motion.article>

          {/* REWRITTEN CHERU TRIBUTE */}
          <CheruTribute memory={cheru} />
        </div>
      </div>
    </section>
  );
};
