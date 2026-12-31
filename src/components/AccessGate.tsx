import React, { useState } from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import { STORY_CONFIG } from '../data/storyContent';
import { validateAccessCode } from '../utils/storyLogic';
import { FloatingDecorations } from './FloatingDecorations';

interface AccessGateProps {
  onUnlock: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({ onUnlock }) => {
  const [passcode, setPasscode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateAccessCode(passcode)) {
      setErrorMessage('');
      onUnlock();
    } else {
      setErrorMessage('Hint: try the nickname I love calling you most.');
    }
  };

  return (
    <div className="min-h-screen-safe relative flex w-full max-w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#10081a] via-[#1c102e] to-[#27153c] px-4 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-5 sm:py-12">
      <FloatingDecorations variant="universe" />
      <main className="relative z-10 w-full max-w-md rounded-3xl border border-[#f5b8c8]/20 bg-[#170d26]/80 p-6 text-center shadow-2xl backdrop-blur-md sm:p-9">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#e6c687]/35 bg-[#e6c687]/10 text-[#e6c687]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-xs tracking-[0.22em] text-[#f5b8c8]/85">
          PRIVATE GIFT FOR RISHIM
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium text-[#faf6f0]">
          A Little Secret Door
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#e4d4f4]/85">
          {STORY_CONFIG.accessGate.passcodeHint}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="text-left">
            <label htmlFor="secret-passcode" className="sr-only">
              Enter secret word
            </label>
            <input
              id="secret-passcode"
              type="text"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="Enter our secret word..."
              autoComplete="off"
              className="h-12 w-full rounded-xl border border-[#f5b8c8]/25 bg-[#10081a]/75 px-4 text-base text-[#faf6f0] placeholder:text-[#cdb4db]/50 focus:border-[#e6c687] focus:outline-none"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-left text-xs text-[#f5b8c8]">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d15379] to-[#e57a99] px-5 py-3 text-sm font-semibold text-[#faf6f0] shadow-lg shadow-[#d15379]/25 transition-transform duration-200 hover:brightness-105 active:scale-[0.98]"
          >
            <span>Open Your Universe</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </main>
    </div>
  );
};
