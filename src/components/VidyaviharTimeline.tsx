import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, TrainFront } from 'lucide-react';
import { VIDYAVIHAR_JOURNEY } from '../data/storyContent';
import { calculateRouteProgress } from '../utils/storyLogic';

export const VidyaviharTimeline: React.FC = () => {
  const [activeStop, setActiveStop] = useState(0);
  const stops = VIDYAVIHAR_JOURNEY.stops;
  const current = stops[activeStop] ?? stops[0];
  const progressPercent = calculateRouteProgress(activeStop, stops.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="overflow-hidden rounded-[1.75rem] border border-[#e3cde0] bg-[radial-gradient(circle_at_top,_#2b1645_0%,_#1a0d2b_65%,_#130820_100%)] p-5 text-[#faf6f0] shadow-[0_28px_65px_-26px_rgba(18,7,30,0.65)] sm:rounded-[2rem] sm:p-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#e6c687] sm:text-xs sm:tracking-[0.22em]">
          VIDYAVIHAR TO US · OUR MUMBAI ROUTE
        </p>
        <h3 className="chapter-subtitle mt-2.5 font-serif font-medium tracking-tight text-[#faf6f0] sm:mt-3">
          {VIDYAVIHAR_JOURNEY.heading}
        </h3>
      </div>

      {/* Animated Mumbai Railway & Metro Route Map */}
      <div className="mx-auto mt-7 max-w-3xl sm:mt-10">
        {/* MOBILE VERTICAL ANIMATED TIMELINE (< sm) */}
        <div
          role="tablist"
          aria-label="Our Mumbai journey stops"
          className="relative pl-10 sm:hidden"
        >
          {/* Vertical base rail line */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 w-1 -translate-x-1/2 rounded-full bg-white/15"
          />
          {/* Vertical illuminated route progress */}
          <motion.div
            aria-hidden="true"
            className="absolute top-6 left-4 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f5b8c8] via-[#e6c687] to-[#cdb4db]"
            initial={false}
            animate={{ height: `calc((100% - 48px) * ${progressPercent / 100})` }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Gliding vertical train badge */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 z-20 -translate-x-1/2 -translate-y-1/2"
            initial={false}
            animate={{
              top: `calc(24px + (100% - 48px) * ${progressPercent / 100})`,
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e6c687]/80 bg-[#2b1544] text-[#f3e2bc] shadow-[0_0_16px_rgba(230,198,135,0.55)]">
              <TrainFront className="h-3.5 w-3.5" />
            </div>
          </motion.div>

          <div className="space-y-2.5">
            {stops.map((stop, idx) => {
              const isSelected = idx === activeStop;
              const isPassed = idx <= activeStop;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStop(idx)}
                  className={`relative flex min-h-[52px] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-left transition-all duration-250 ${
                    isSelected
                      ? 'border-[#e6c687]/55 bg-white/[0.11] text-[#faf6f0] shadow-[0_8px_22px_-12px_rgba(245,184,200,0.5)]'
                      : isPassed
                        ? 'border-white/14 bg-white/[0.05] text-[#e9dff3]'
                        : 'border-white/10 bg-white/[0.02] text-[#cdb4db]/75'
                  }`}
                >
                  {/* Station node dot on vertical line */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 -left-6 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors ${
                      isSelected
                        ? 'border-[#e6c687] bg-[#f5b8c8]'
                        : isPassed
                          ? 'border-[#e6c687] bg-[#e6c687]'
                          : 'border-white/35 bg-[#1b0e2d]'
                    }`}
                  />
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#e6c687]">
                      STOP 0{idx + 1} · {stop.stopLabel.toUpperCase()}
                    </span>
                    <span className="mt-0.5 block truncate font-serif text-sm font-medium">
                      {stop.routeTag}
                    </span>
                  </span>
                  {isSelected && (
                    <span className="shrink-0 text-[11px] font-medium text-[#f5b8c8]">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP HORIZONTAL ANIMATED RAILWAY ROUTE (sm+) */}
        <div className="relative hidden pt-9 pb-2 sm:block">
          {/* Base rail line aligned between first and fourth station dot centers */}
          <div
            aria-hidden="true"
            className="absolute top-[46px] right-[12.5%] left-[12.5%] h-1 rounded-full bg-white/15"
          />
          {/* Illuminated active route progress */}
          <motion.div
            aria-hidden="true"
            className="absolute top-[46px] left-[12.5%] h-1 rounded-full bg-gradient-to-r from-[#f5b8c8] via-[#e6c687] to-[#cdb4db]"
            initial={false}
            animate={{ width: `${(progressPercent / 100) * 75}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Gliding Mumbai Local / Metro Train Indicator centered above active station */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2"
            initial={false}
            animate={{
              left: `${12.5 + (progressPercent / 100) * 75}%`,
            }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6c687]/70 bg-[#2b1544] text-[#f3e2bc] shadow-[0_0_18px_rgba(230,198,135,0.45)]">
              <TrainFront className="h-4 w-4" />
            </div>
          </motion.div>

          {/* 4 Interactive Station Stops */}
          <div
            role="tablist"
            aria-label="Our Mumbai journey stops"
            className="relative z-10 grid grid-cols-4 gap-3"
          >
            {stops.map((stop, idx) => {
              const isSelected = idx === activeStop;
              const isPassed = idx <= activeStop;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStop(idx)}
                  className="group flex min-h-[68px] flex-col items-center pt-1 text-center focus-visible:rounded-xl"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isSelected
                        ? 'scale-125 border-[#e6c687] bg-[#f5b8c8] shadow-[0_0_16px_rgba(245,184,200,0.75)]'
                        : isPassed
                          ? 'border-[#e6c687] bg-[#e6c687]'
                          : 'border-white/35 bg-[#1b0e2d] group-hover:border-[#f5b8c8]/70'
                    }`}
                  />
                  <span
                    className={`mt-3 text-xs leading-tight font-medium transition-colors ${
                      isSelected
                        ? 'text-[#f3e2bc]'
                        : isPassed
                          ? 'text-[#e9dff3]'
                          : 'text-[#cdb4db]/65 group-hover:text-[#faf6f0]'
                    }`}
                  >
                    {stop.stopLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Station Scene Card */}
        <div className="mt-5 rounded-2xl border border-white/14 bg-white/[0.05] p-5 backdrop-blur-xs sm:mt-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#e6c687]">
                <span className="font-semibold tracking-[0.16em] sm:tracking-[0.18em]">
                  {current.title}
                </span>
                <span className="text-[#cdb4db]/80">{current.routeTag}</span>
              </div>

              <div className="mt-3.5 space-y-2.5 font-serif text-[clamp(1.05rem,4.2vw,1.25rem)] leading-relaxed text-[#faf6f0] sm:mt-4 sm:space-y-3">
                {current.paragraphs.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stop Controls + Final Message */}
          <div className="mt-6 flex flex-col gap-4 border-t border-white/12 pt-5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-2">
              <button
                type="button"
                onClick={() => setActiveStop((prev) => Math.max(0, prev - 1))}
                disabled={activeStop === 0}
                aria-label="Previous station stop"
                className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full border border-white/18 bg-white/6 px-4 text-xs font-medium text-[#faf6f0] transition-colors hover:bg-white/14 disabled:opacity-35 sm:min-h-[44px]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStop((prev) => Math.min(stops.length - 1, prev + 1))
                }
                disabled={activeStop === stops.length - 1}
                aria-label="Next station stop"
                className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#d15379] to-[#d99d62] px-4 text-xs font-semibold text-[#faf6f0] transition-opacity hover:brightness-105 disabled:opacity-35 sm:min-h-[44px]"
              >
                <span>Next stop</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-center font-hand text-2xl text-[#f5b8c8] sm:text-right">
              {VIDYAVIHAR_JOURNEY.finalMessage}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
