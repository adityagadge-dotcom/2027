import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FLOWER_GARDEN_CONTENT, FlowerItem } from '../data/storyContent';

const FlowerArt: React.FC<{ id: FlowerItem['id']; active: boolean }> = ({
  id,
  active,
}) => {
  if (id === 'tulip') {
    return (
      <svg viewBox="0 0 96 96" className="h-20 w-20 sm:h-24 sm:w-24" fill="none">
        <path
          d="M48 86V52"
          stroke="#6b9170"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M48 72C36 68 30 58 32 48C39 53 45 60 48 68Z"
          fill="#86ab89"
        />
        <path
          d="M48 74C60 70 66 60 64 51C57 55 51 62 48 70Z"
          fill="#769d7a"
        />
        <path
          d="M48 54C34 54 27 42 30 24C37 28 42 34 48 44C54 34 59 28 66 24C69 42 62 54 48 54Z"
          fill={active ? '#f087aa' : '#f5a5bf'}
        />
        <path
          d="M48 54C38 52 36 38 48 20C60 38 58 52 48 54Z"
          fill={active ? '#e1638d' : '#ea7ca0'}
        />
      </svg>
    );
  }

  if (id === 'rose') {
    return (
      <svg viewBox="0 0 96 96" className="h-20 w-20 sm:h-24 sm:w-24" fill="none">
        <path
          d="M48 86V56"
          stroke="#6b9170"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M48 72C37 69 32 62 34 54C41 58 46 64 48 70Z"
          fill="#84a887"
        />
        <circle cx="48" cy="39" r="19" fill={active ? '#fffdf8' : '#f8f1e6'} stroke="#dfc7a6" strokeWidth="1.5" />
        <path
          d="M36 42C36 31 44 26 51 28C58 30 60 39 54 46C48 52 38 49 38 41C38 35 44 32 49 34C53 36 53 42 48 43"
          stroke="#cfa979"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="48" cy="39" r="5" fill="#f3dfc0" />
      </svg>
    );
  }

  if (id === 'cherry') {
    return (
      <svg viewBox="0 0 96 96" className="h-20 w-20 sm:h-24 sm:w-24" fill="none">
        <path
          d="M22 82C36 66 54 56 76 46"
          stroke="#8a6258"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* 5-petal blossom */}
        <g transform="translate(48 42)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-14"
              rx="8"
              ry="12"
              transform={`rotate(${deg})`}
              fill={active ? '#f7b3ca' : '#fbd0df'}
              stroke="#e38ba9"
              strokeWidth="1"
            />
          ))}
          <circle cx="0" cy="0" r="5.5" fill="#e6c687" />
        </g>
        <circle cx="67" cy="54" r="5" fill="#fbd0df" />
        <circle cx="67" cy="54" r="2" fill="#e6c687" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" className="h-20 w-20 sm:h-24 sm:w-24" fill="none">
      <path
        d="M48 86V30"
        stroke="#739175"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M39 84C42 71 45 58 48 48"
        stroke="#739175"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[
        { cx: 48, cy: 23, r: 5 },
        { cx: 42, cy: 31, r: 5 },
        { cx: 54, cy: 31, r: 5 },
        { cx: 41, cy: 40, r: 5.2 },
        { cx: 55, cy: 40, r: 5.2 },
        { cx: 43, cy: 49, r: 5 },
        { cx: 53, cy: 49, r: 5 },
        { cx: 48, cy: 36, r: 4.5 },
        { cx: 48, cy: 45, r: 4.5 },
      ].map((bud, idx) => (
        <ellipse
          key={idx}
          cx={bud.cx}
          cy={bud.cy}
          rx={bud.r * 0.8}
          ry={bud.r}
          fill={active ? '#9f7cc7' : '#baa0dc'}
        />
      ))}
    </svg>
  );
};

export const EverlastingGarden: React.FC = () => {
  const [selectedId, setSelectedId] = useState<FlowerItem['id']>('tulip');
  const [visitedIds, setVisitedIds] = useState<FlowerItem['id'][]>(['tulip']);

  const selectedFlower =
    FLOWER_GARDEN_CONTENT.flowers.find((f) => f.id === selectedId) ??
    FLOWER_GARDEN_CONTENT.flowers[0];

  const handleSelectFlower = (id: FlowerItem['id']) => {
    setSelectedId(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
      className="relative overflow-hidden rounded-[1.75rem] border border-[#e7d4e2] bg-gradient-to-b from-[#fdf6fa] via-[#fbf5ff] to-[#fdf8f0] p-5 text-[#2b1a29] shadow-[0_24px_60px_-24px_rgba(92,42,88,0.18)] sm:rounded-[2rem] sm:p-10"
    >
      {/* Subtle floating glowing butterflies (single lightweight butterfly on mobile) */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 36 28"
        animate={{ x: [0, 10, -4, 0], y: [0, -8, 3, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-5 right-5 h-6 w-8 text-[#d98bb2]/50 sm:top-7 sm:right-8 sm:h-7 sm:w-9 sm:text-[#d98bb2]/55"
        fill="currentColor"
      >
        <path d="M18 14C13 4 2 4 4 13C5 18 12 18 16 15C11 19 9 26 15 25C17 24 18 20 18 17C18 20 19 24 21 25C27 26 25 19 20 15C24 18 31 18 32 13C34 4 23 4 18 14Z" />
      </motion.svg>
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 36 28"
        animate={{ x: [0, -12, 8, 0], y: [0, 8, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute bottom-10 left-8 h-6 w-8 text-[#b594d6]/50"
        fill="currentColor"
      >
        <path d="M18 14C13 4 2 4 4 13C5 18 12 18 16 15C11 19 9 26 15 25C17 24 18 20 18 17C18 20 19 24 21 25C27 26 25 19 20 15C24 18 31 18 32 13C34 4 23 4 18 14Z" />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#9c4c70] sm:text-xs sm:tracking-[0.22em]">
          ALWAYS IN BLOOM · FOR RISHU
        </p>
        <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#2b1a29] sm:mt-3">
          {FLOWER_GARDEN_CONTENT.heading}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#644862] sm:mt-3 sm:text-base">
          {FLOWER_GARDEN_CONTENT.subtitle}
        </p>

        {/* 4 Interactive Botanical Flowers */}
        <div
          role="tablist"
          aria-label="Everlasting virtual flower garden"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-4 sm:gap-4"
        >
          {FLOWER_GARDEN_CONTENT.flowers.map((flower) => {
            const isSelected = flower.id === selectedId;
            const isVisited = visitedIds.includes(flower.id);
            return (
              <motion.button
                key={flower.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectFlower(flower.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className={`flex min-h-[138px] flex-col items-center justify-center rounded-2xl border bg-gradient-to-b p-3 text-center transition-all duration-300 sm:min-h-[156px] sm:p-4 ${
                  flower.bgTint
                } ${
                  isSelected
                    ? 'border-[#d15379]/60 shadow-[0_14px_30px_-14px_rgba(209,83,121,0.35)] ring-2 ring-[#f5b8c8]/50'
                    : 'border-[#e7d8e3] hover:border-[#d99ab5]'
                }`}
              >
                <motion.div
                  animate={isSelected ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <FlowerArt id={flower.id} active={isSelected} />
                </motion.div>
                <span className="mt-1.5 font-serif text-sm font-medium text-[#2b1a29] sm:mt-2 sm:text-base">
                  {flower.name}
                </span>
                <span className="mt-0.5 text-[11px] text-[#785a76]">
                  {isVisited ? 'Bloomed' : flower.subtitle}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Flower Message Card */}
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#e7d5df] bg-white/85 px-5 py-5 shadow-xs backdrop-blur-xs sm:mt-7 sm:px-6 sm:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFlower.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: selectedFlower.accentColor }}
              >
                {selectedFlower.name}
              </p>
              <p className="mt-2 font-hand text-[clamp(1.45rem,5.4vw,2rem)] leading-snug text-[#2b1a29] sm:mt-2.5">
                &ldquo;{selectedFlower.message}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Final Garden Message */}
        <div className="mx-auto mt-7 max-w-xl space-y-1.5 border-t border-[#ebd9e3] pt-5 font-serif text-base leading-relaxed text-[#4b3149] sm:mt-8 sm:pt-6 sm:text-lg">
          <p>{FLOWER_GARDEN_CONTENT.finalMessageLines[0]}</p>
          <p className="font-medium text-[#9e335a]">
            {FLOWER_GARDEN_CONTENT.finalMessageLines[1]}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
