import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RotateCcw, ArrowLeft } from 'lucide-react';
import { FINAL_INFINITY_MESSAGE, STORY_CONFIG } from '../data/storyContent';
import { FloatingDecorations } from './FloatingDecorations';
import { LoveLetter } from './LoveLetter';

interface NewYearFinaleProps {
  onReplayUniverse: () => void;
}

export const NewYearFinale: React.FC<NewYearFinaleProps> = ({ onReplayUniverse }) => {
  const [phase, setPhase] = useState<'ready' | 'counting' | 'revealed'>('ready');
  const [countValue, setCountValue] = useState<number>(3);
  const [infinityOpen, setInfinityOpen] = useState(false);
  const hasAutoStartedRef = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const launchFireworks = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const palette = ['#f5b8c8', '#e6c687', '#e57a99', '#faf6f0', '#cdb4db'];

    confetti({
      particleCount: 70,
      spread: 85,
      origin: { x: 0.5, y: 0.45 },
      colors: palette,
      scalar: 1.05,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 65,
        origin: { x: 0.15, y: 0.55 },
        colors: palette,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 65,
        origin: { x: 0.85, y: 0.55 },
        colors: palette,
      });
    }, 350);

    window.setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { x: 0.5, y: 0.35 },
        colors: ['#e6c687', '#f5b8c8', '#faf6f0'],
      });
    }, 850);
  }, []);

  const startCountdown = useCallback(() => {
    setPhase('counting');
    setCountValue(3);
  }, []);

  // Automatically start the 3-2-1 countdown when Chapter 06 enters viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAutoStartedRef.current) {
          hasAutoStartedRef.current = true;
          startCountdown();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [startCountdown]);

  // Step through 3 -> 2 -> 1 -> revealed
  useEffect(() => {
    if (phase !== 'counting') return;

    if (countValue > 1) {
      const timer = window.setTimeout(() => {
        setCountValue((prev) => prev - 1);
      }, 850);
      return () => window.clearTimeout(timer);
    }

    const revealTimer = window.setTimeout(() => {
      setPhase('revealed');
      launchFireworks();
    }, 850);

    return () => window.clearTimeout(revealTimer);
  }, [phase, countValue, launchFireworks]);

  const handleOpenInfinity = () => {
    setInfinityOpen(true);
    launchFireworks();
  };

  return (
    <section
      ref={sectionRef}
      id="chapter-6"
      aria-label="Chapter 06: New Year Finale and Final Letter"
      className="min-h-screen-safe relative w-full max-w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2a1242_0%,_#120820_55%,_#090411_100%)] px-4 pt-16 pb-[calc(7.5rem+env(safe-area-inset-bottom))] text-center text-[#faf6f0] sm:px-8 sm:pt-28 sm:pb-36"
    >
      <FloatingDecorations variant="finale" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#e6c687] sm:text-xs sm:tracking-[0.24em]">
          CHAPTER 06 · NEW YEAR FINALE &amp; FINAL LETTER
        </p>

        {/* Midnight Countdown or Grand Celebration Reveal */}
        <div className="mt-8 min-h-[260px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {phase === 'ready' && (
              <motion.div
                key="ready"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex flex-col items-center"
              >
                <h2 className="font-serif text-3xl font-medium text-[#faf6f0] sm:text-5xl">
                  Ready for Midnight, Baccha?
                </h2>
                <button
                  type="button"
                  onClick={startCountdown}
                  className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d15379] to-[#d4a359] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#faf6f0] shadow-[0_0_32px_rgba(230,198,135,0.4)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Begin 2027 Countdown</span>
                </button>
              </motion.div>
            )}

            {phase === 'counting' && (
              <motion.div
                key={`count-${countValue}`}
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <span className="font-serif text-7xl font-semibold tabular-nums text-[#f3e2bc] drop-shadow-[0_0_32px_rgba(243,226,188,0.6)] sm:text-9xl">
                  {countValue}...
                </span>
                <p className="mt-4 text-sm tracking-[0.2em] text-[#f5b8c8]">
                  HOLD MY HAND, RISHIM
                </p>
              </motion.div>
            )}

            {phase === 'revealed' && (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                {/* Magical Glowing Heart */}
                <div className="animate-heartbeat relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#e57a99]/20 shadow-[0_0_45px_rgba(229,122,153,0.55)]">
                  <Heart
                    className="h-10 w-10 fill-[#f5b8c8] text-[#f5b8c8]"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="bg-gradient-to-r from-[#f3e2bc] via-[#faf6f0] to-[#f5b8c8] bg-clip-text font-serif text-[clamp(2rem,8.5vw,3.75rem)] leading-[1.12] font-semibold tracking-tight text-transparent">
                  HAPPY NEW YEAR 2027
                </h2>

                <p className="mt-3 font-serif text-[clamp(1.45rem,6vw,2.25rem)] font-medium tracking-wide text-[#f5b8c8]">
                  MY BACCHA ❤️
                </p>

                <p className="mt-3.5 font-hand text-[clamp(1.75rem,6.5vw,2.25rem)] text-[#e6c687] sm:mt-4">
                  {STORY_CONFIG.recipientName}
                </p>

                <button
                  type="button"
                  onClick={launchFireworks}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#e6c687]/35 bg-white/8 px-5 py-2 text-xs font-medium tracking-wide text-[#f3e2bc] transition-colors hover:bg-white/15"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>More fireworks</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Always-accessible Final Letter once revealed (or directly below after countdown) */}
        {phase === 'revealed' && (
          <>
            <LoveLetter />

            {/* Final Interactive CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="mt-12 flex flex-col items-center gap-4 sm:mt-14 sm:gap-5"
            >
              <button
                type="button"
                onClick={handleOpenInfinity}
                className="inline-flex min-h-[56px] w-full max-w-xs items-center justify-center rounded-full bg-gradient-to-r from-[#d15379] via-[#e57a99] to-[#d4a359] px-7 py-4 text-sm font-semibold tracking-[0.14em] text-[#faf6f0] shadow-[0_0_40px_rgba(229,122,153,0.48)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-9"
              >
                ONE LAST THING, BACCHA...
              </button>

              <button
                type="button"
                onClick={onReplayUniverse}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs text-[#cdb4db]/80 transition-colors hover:text-[#faf6f0]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Return to Chapter 01</span>
              </button>
            </motion.div>
          </>
        )}
      </div>

      {/* Final Screen Overlay: I LOVE YOU INFINITY. ❤️ */}
      <AnimatePresence>
        {infinityOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            role="dialog"
            aria-modal="true"
            aria-label="I Love You Infinity"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_#35154a_0%,_#140822_60%,_#080310_100%)] px-5 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] text-center text-[#faf6f0] sm:px-6"
          >
            <FloatingDecorations variant="finale" />

            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex max-w-xl flex-col items-center"
            >
              <div className="animate-heartbeat relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#e57a99]/20 shadow-[0_0_70px_rgba(245,184,200,0.6)] sm:mb-8 sm:h-28 sm:w-28">
                <Heart
                  className="h-12 w-12 fill-[#f5b8c8] text-[#f5b8c8] sm:h-14 sm:w-14"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-serif text-[clamp(2rem,8.8vw,3.75rem)] leading-[1.12] font-semibold tracking-tight text-[#faf6f0]">
                {FINAL_INFINITY_MESSAGE}
              </h2>

              <p className="mt-4 font-hand text-[clamp(1.75rem,6.5vw,2.25rem)] text-[#f3e2bc] sm:mt-5">
                Happy New Year 2027, my Rishu.
              </p>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#e4d4f4]/80">
                {STORY_CONFIG.coreMessage}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={launchFireworks}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#e6c687]/40 bg-white/10 px-6 py-2.5 text-sm font-medium text-[#f3e2bc] transition-colors hover:bg-white/18"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Sparkle again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInfinityOpen(false)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/6 px-6 py-2.5 text-sm font-medium text-[#faf6f0] transition-colors hover:bg-white/15"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to your letter</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
