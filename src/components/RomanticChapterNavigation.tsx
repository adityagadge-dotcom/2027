import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '../data/storyContent';

interface RomanticChapterNavigationProps {
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
}

export const RomanticChapterNavigation: React.FC<RomanticChapterNavigationProps> = ({
  activeChapterIndex,
  onSelectChapter,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const current = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];
  const isFirst = activeChapterIndex === 0;
  const isLast = activeChapterIndex === CHAPTERS.length - 1;

  const handlePick = (index: number) => {
    setDrawerOpen(false);
    onSelectChapter(index);
  };

  return (
    <>
      {/* Compact bottom chapter bar (respects iPhone safe-area and never collides with MusicPlayer) */}
      <nav
        aria-label="Story chapter navigation"
        className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] left-4 z-30 flex max-w-[calc(100vw-88px)] items-center gap-0.5 rounded-full border border-[#e6c687]/25 bg-[#170d26]/92 px-1 py-0.5 text-[#faf6f0] shadow-[0_12px_32px_rgba(10,4,18,0.45)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:max-w-none sm:gap-1 sm:px-1.5 sm:py-1"
      >
        <button
          type="button"
          onClick={() => onSelectChapter(Math.max(0, activeChapterIndex - 1))}
          disabled={isFirst}
          aria-label="Previous chapter"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#faf6f0] transition-colors hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-label={`Open chapter index, currently Chapter ${current.number}: ${current.title}`}
          className="flex min-h-[44px] min-w-0 items-center gap-1.5 rounded-full px-2 text-left transition-colors hover:bg-white/10 sm:gap-2 sm:px-3"
        >
          <BookOpen className="h-4 w-4 shrink-0 text-[#e6c687]" aria-hidden="true" />
          <span className="truncate whitespace-nowrap text-xs font-medium tracking-wide text-[#faf6f0]">
            <span className="tabular-nums text-[#f5b8c8]">{current.number}</span>
            <span className="mx-1 text-white/35">/</span>
            <span className="hidden sm:inline">{current.title}</span>
            <span className="sm:hidden">{current.shortTitle}</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            onSelectChapter(Math.min(CHAPTERS.length - 1, activeChapterIndex + 1))
          }
          disabled={isLast}
          aria-label="Next chapter"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#faf6f0] transition-colors hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      {/* Chapter Index Bottom Sheet / Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Chapters of our story"
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#10081a]/75 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="pb-safe w-full max-w-md rounded-t-3xl border border-[#f5b8c8]/20 bg-[#190f28] p-5 text-[#faf6f0] shadow-2xl sm:rounded-3xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-xs tracking-[0.16em] text-[#e6c687]">
                    OUR 2027 STORY
                  </p>
                  <h2 className="mt-0.5 font-serif text-xl font-medium">
                    Six Chapters for Rishu
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close chapter menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[#e4d4f4] transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ol className="space-y-1.5">
                {CHAPTERS.map((chapter, index) => {
                  const isActive = index === activeChapterIndex;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handlePick(index)}
                        className={`flex min-h-[48px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'bg-[#f5b8c8]/18 text-[#faf6f0]'
                            : 'text-[#e4d4f4]/80 hover:bg-white/8 hover:text-[#faf6f0]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-serif text-sm tabular-nums ${
                              isActive ? 'text-[#e6c687]' : 'text-[#cdb4db]/60'
                            }`}
                          >
                            {chapter.number}
                          </span>
                          <span className="text-sm font-medium">{chapter.title}</span>
                        </span>
                        {isActive && (
                          <span className="text-xs text-[#f5b8c8]">Reading</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
