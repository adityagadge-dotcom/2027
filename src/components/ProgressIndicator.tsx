import React from 'react';
import { CHAPTERS } from '../data/storyContent';
import { calculateChapterProgress } from '../utils/storyLogic';

interface ProgressIndicatorProps {
  activeChapterIndex: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  activeChapterIndex,
}) => {
  const percent = calculateChapterProgress(activeChapterIndex, CHAPTERS.length);
  const current = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];

  return (
    <div
      aria-label={`Reading progress: Chapter ${current.number} of 0${CHAPTERS.length}`}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[3px] bg-white/10"
    >
      <div
        className="h-full bg-gradient-to-r from-[#f5b8c8] via-[#e6c687] to-[#cdb4db] transition-all duration-500 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};
