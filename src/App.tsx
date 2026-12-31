import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CHAPTERS, STORY_CONFIG } from './data/storyContent';
import { shouldAutoStart } from './utils/storyLogic';
import { AccessGate } from './components/AccessGate';
import { ProgressIndicator } from './components/ProgressIndicator';
import { RomanticChapterNavigation } from './components/RomanticChapterNavigation';
import { OpeningLetter } from './components/OpeningLetter';
import { OpeningUniverse } from './components/OpeningUniverse';
import { AppreciationCards } from './components/AppreciationCards';
import { ShayariArchive } from './components/ShayariArchive';
import { FamilyMemories } from './components/FamilyMemories';
import { FutureMemories } from './components/FutureMemories';
import { NewYearFinale } from './components/NewYearFinale';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const autoStart =
    typeof window !== 'undefined' && shouldAutoStart(window.location.search);

  const [unlocked, setUnlocked] = useState(
    !STORY_CONFIG.accessGate.requirePasscode || autoStart
  );
  const [letterDone, setLetterDone] = useState(autoStart);
  const [hasEntered, setHasEntered] = useState(autoStart);
  const [activeChapterIndex, setActiveChapterIndex] = useState(autoStart ? 1 : 0);

  const scrollToChapter = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, CHAPTERS.length - 1));
    setActiveChapterIndex(clamped);
    const targetId = CHAPTERS[clamped]?.id;
    if (!targetId) return;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleContinueFromLetter = useCallback(() => {
    setLetterDone(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnterUniverse = useCallback(() => {
    if (!hasEntered) {
      setHasEntered(true);
      window.setTimeout(() => {
        scrollToChapter(1);
      }, 120);
    } else {
      scrollToChapter(1);
    }
  }, [hasEntered, scrollToChapter]);

  // Track active chapter cleanly as Rishim scrolls through all six chapters
  useEffect(() => {
    if (!hasEntered || typeof window === 'undefined') return;

    let rafId = 0;

    const updateActiveChapter = () => {
      rafId = 0;
      const readingLine = window.innerHeight * 0.35;
      let detectedIndex = 0;

      for (let i = 0; i < CHAPTERS.length; i += 1) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine) {
          detectedIndex = i;
        }
      }

      setActiveChapterIndex((prev) => (prev === detectedIndex ? prev : detectedIndex));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [hasEntered]);

  // Jump to Chapter 2 when ?autostart=1 is used
  useEffect(() => {
    if (!autoStart) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('chapter-2');
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [autoStart]);

  if (!unlocked) {
    return (
      <MotionConfig reducedMotion="user">
        <AccessGate onUnlock={() => setUnlocked(true)} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen-safe relative w-full max-w-full overflow-x-clip bg-[#130b1e] text-[#faf6f0]">
        {hasEntered && <ProgressIndicator activeChapterIndex={activeChapterIndex} />}

        <main className="w-full max-w-full overflow-x-clip">
          <AnimatePresence mode="wait">
            {!letterDone ? (
              <motion.div
                key="opening-letter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <OpeningLetter onContinueToUniverse={handleContinueFromLetter} />
              </motion.div>
            ) : (
              <motion.div
                key="universe-experience"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <OpeningUniverse
                  hasEntered={hasEntered}
                  onEnterUniverse={handleEnterUniverse}
                />

                {hasEntered && (
                  <>
                    <AppreciationCards />
                    <ShayariArchive />
                    <FamilyMemories />
                    <FutureMemories />
                    <NewYearFinale onReplayUniverse={() => scrollToChapter(0)} />
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {hasEntered && (
          <RomanticChapterNavigation
            activeChapterIndex={activeChapterIndex}
            onSelectChapter={scrollToChapter}
          />
        )}

        {/* Mounted persistently once user interacts so Night Changes never restarts across chapters */}
        <MusicPlayer enabled={letterDone} />
      </div>
    </MotionConfig>
  );
}
