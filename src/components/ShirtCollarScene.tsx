import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { SHIRT_COLLAR_SCENE } from '../data/storyContent';

export const ShirtCollarScene: React.FC = () => {
  const [pulled, setPulled] = useState(false);
  const [pullCount, setPullCount] = useState(0);

  const handlePull = () => {
    setPulled(true);
    setPullCount((prev) => prev + 1);
    window.setTimeout(() => {
      setPulled(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="relative mt-12 overflow-hidden rounded-[1.75rem] border border-[#f5b8c8]/25 bg-gradient-to-br from-[#27153d] via-[#341a4b] to-[#231236] p-5 text-[#faf6f0] shadow-[0_28px_70px_-24px_rgba(9,3,18,0.7)] sm:mt-16 sm:rounded-[2rem] sm:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12">
        {/* Interactive Romantic Shirt Collar Illustration */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative flex h-52 w-52 items-center justify-center rounded-3xl border border-[#e6c687]/25 bg-[#170c26]/70 p-4 sm:h-64 sm:w-64 sm:p-6">
            {/* Floating blush hearts when pulled */}
            {pulled && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {[-36, 0, 36].map((offset, idx) => (
                  <motion.div
                    key={`${pullCount}-${idx}`}
                    initial={{ opacity: 0, y: 24, x: offset }}
                    animate={{ opacity: [0, 1, 0], y: -56, x: offset * 1.2 }}
                    transition={{ duration: 1.2, delay: idx * 0.12 }}
                    className="absolute top-1/2 left-1/2 text-[#f5b8c8]"
                  >
                    <Heart className="h-5 w-5 fill-[#e57a99]" />
                  </motion.div>
                ))}
              </div>
            )}

            <motion.svg
              viewBox="0 0 220 220"
              className="h-40 w-40 sm:h-48 sm:w-48"
              fill="none"
              animate={
                pulled
                  ? { y: 12, scale: 1.05, rotate: -2 }
                  : { y: 0, scale: 1, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              {/* Crisp shirt shoulders */}
              <path
                d="M32 186L56 88L84 74L110 112L136 74L164 88L188 186H32Z"
                fill="#faf4ea"
                stroke="#e6c687"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Shirt placket & buttons */}
              <line
                x1="110"
                y1="112"
                x2="110"
                y2="186"
                stroke="#d8c3ad"
                strokeWidth="2"
              />
              <circle cx="110" cy="134" r="3" fill="#b38c6d" />
              <circle cx="110" cy="158" r="3" fill="#b38c6d" />

              {/* Left & Right Shirt Collars */}
              <path
                d="M84 74L110 112L74 114L62 82L84 74Z"
                fill="#fffdf9"
                stroke="#c9a574"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M136 74L110 112L146 114L158 82L136 74Z"
                fill="#fffdf9"
                stroke="#c9a574"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Subtle golden arrow showing the playful tug */}
              <motion.g
                animate={{ y: pulled ? 10 : [0, 5, 0] }}
                transition={{
                  duration: pulled ? 0.3 : 2,
                  repeat: pulled ? 0 : Infinity,
                }}
              >
                <path
                  d="M110 24V64"
                  stroke="#f5b8c8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <path
                  d="M102 56L110 66L118 56"
                  stroke="#f5b8c8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            </motion.svg>
          </div>

          <button
            type="button"
            onClick={handlePull}
            className="mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#f5b8c8]/40 bg-[#f5b8c8]/15 px-6 py-2.5 text-sm font-medium text-[#faf6f0] transition-all duration-200 hover:bg-[#f5b8c8]/25 active:scale-[0.97]"
          >
            <span>{pulled ? 'Brain officially stopped working 😭❤️' : 'Try the collar pull ❤️'}</span>
          </button>
          <p aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs text-[#e6c687]">
            {pullCount > 0
              ? `Collar pulled ${pullCount} ${pullCount === 1 ? 'time' : 'times'} — still blushing.`
              : 'Go ahead, Baccha, test the technique.'}
          </p>
        </div>

        {/* Scene Text */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#e6c687] sm:text-xs sm:tracking-[0.22em]">
            {SHIRT_COLLAR_SCENE.kicker}
          </p>
          <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#faf6f0] sm:mt-3">
            {SHIRT_COLLAR_SCENE.title}
          </h3>

          <div className="chapter-description mt-4 space-y-3 text-[#ece2f5]/92 sm:mt-5 sm:space-y-3.5">
            {SHIRT_COLLAR_SCENE.lines.map((line, idx) => (
              <p
                key={idx}
                className={
                  idx === 1
                    ? 'font-serif italic text-[#f3e2bc]'
                    : idx === SHIRT_COLLAR_SCENE.lines.length - 1
                      ? 'font-medium text-[#f5b8c8]'
                      : undefined
                }
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
