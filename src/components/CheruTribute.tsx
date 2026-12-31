import React from 'react';
import { motion } from 'framer-motion';
import { FamilyMemoryEntry } from '../data/storyContent';
import { MemoryPhoto } from './MemoryPhoto';

interface CheruTributeProps {
  memory: FamilyMemoryEntry;
}

export const CheruTribute: React.FC<CheruTributeProps> = ({ memory }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="relative overflow-hidden rounded-[1.75rem] border border-[#f0c8d6] bg-gradient-to-br from-[#fff8fb] via-[#fffaf7] to-[#faf3fb] p-5 text-[#2b1a29] shadow-[0_22px_55px_-24px_rgba(176,74,114,0.2)] sm:rounded-[2rem] sm:p-10"
    >
      {/* Subtle pressed-flower corner botanical SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 text-[#e57a99]/22 sm:h-28 sm:w-28"
        fill="none"
      >
        <circle cx="76" cy="40" r="11" fill="currentColor" />
        <circle cx="92" cy="52" r="11" fill="currentColor" />
        <circle cx="84" cy="68" r="11" fill="currentColor" />
        <circle cx="66" cy="66" r="11" fill="currentColor" />
        <circle cx="62" cy="48" r="11" fill="currentColor" />
        <circle cx="76" cy="55" r="6" fill="#e6c687" />
        <path
          d="M72 68C64 82 52 94 38 104"
          stroke="#9bb89a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MemoryPhoto
            src={memory.assetPath}
            assetName={memory.assetName}
            alt={memory.alt}
            caption="Little Cheru"
            frameStyle="cheru"
            aspectClass="aspect-[4/5]"
          />
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#b44b70] sm:text-xs sm:tracking-[0.2em]">
            {memory.subtitle.toUpperCase()}
          </p>
          <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3">
            {memory.title}
          </h3>

          <div className="chapter-description mt-4 space-y-3 text-[#472d44] sm:mt-5 sm:space-y-3.5">
            {memory.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === memory.paragraphs.length - 1
                    ? 'font-serif text-lg font-medium text-[#7e2d4b]'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
