import React, { useEffect, useState } from 'react';
import { Camera, Expand, Heart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface MemoryPhotoProps {
  src: string;
  assetName: string;
  alt: string;
  caption?: string;
  frameStyle?: 'polaroid' | 'childhood' | 'ganpati' | 'cheru' | 'evidence';
  tiltClass?: string;
  aspectClass?: string;
}

export const MemoryPhoto: React.FC<MemoryPhotoProps> = ({
  src,
  assetName,
  alt,
  caption,
  frameStyle = 'polaroid',
  tiltClass = '',
  aspectClass = 'aspect-[4/5]',
}) => {
  const [status, setStatus] = useState<'checking' | 'loaded' | 'missing'>('checking');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setStatus('checking');

    // Probe cleanly via Image so valid user photos load seamlessly when added to /public/assets/
    const img = new Image();
    img.onload = () => {
      if (active) setStatus('loaded');
    };
    img.onerror = () => {
      if (active) setStatus('missing');
    };
    img.src = src;

    return () => {
      active = false;
    };
  }, [src]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const frameWrapperClasses = {
    polaroid:
      'bg-[#fdfaf5] p-3 pb-10 sm:p-4 sm:pb-12 rounded-sm polaroid-shadow border border-[#e7dac8] transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1',
    childhood:
      'bg-[#fcf6ec] p-3 sm:p-4 rounded-2xl border border-[#dfcbb4] shadow-[0_20px_45px_-20px_rgba(62,36,24,0.28)]',
    ganpati:
      'bg-gradient-to-b from-[#fffaf0] to-[#f8ebd4] p-3 sm:p-4 rounded-t-[2.25rem] rounded-b-2xl border border-[#d4a359]/60 shadow-[0_22px_50px_-18px_rgba(180,122,38,0.28)]',
    cheru:
      'bg-[#fff9fb] p-3 sm:p-4 rounded-3xl border border-[#f0c7d6] shadow-[0_18px_40px_-18px_rgba(180,75,112,0.22)]',
    evidence:
      'bg-[#fffdf8] p-3 pb-6 sm:p-4 sm:pb-7 rounded-xl border-2 border-[#2b1a29] shadow-[4px_4px_0px_#e4c7d5] sm:shadow-[5px_5px_0px_#e4c7d5]',
  }[frameStyle];

  const placeholderPalette = {
    polaroid: 'from-[#f8edf2] via-[#f4e7f4] to-[#f9efe4] text-[#5e3c56]',
    childhood: 'from-[#f7ecde] via-[#f5e4d2] to-[#efe0cf] text-[#5c3f2c]',
    ganpati: 'from-[#fdf3de] via-[#f8e6c2] to-[#f4dcb0] text-[#6d4714]',
    cheru: 'from-[#fdecf2] via-[#f9e3ef] to-[#fef2e8] text-[#70334f]',
    evidence: 'from-[#f7efe6] via-[#f3e6ef] to-[#f8f0e5] text-[#45283d]',
  }[frameStyle];

  return (
    <>
      <figure
        className={`relative mx-auto w-full ${
          tiltClass ? 'max-w-[92%] sm:max-w-sm' : 'max-w-sm'
        } ${tiltClass} ${frameWrapperClasses}`}
      >
        {frameStyle === 'polaroid' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-1 bg-[#f3e2bc]/75 backdrop-blur-xs"
          />
        )}

        <div
          className={`relative w-full overflow-hidden ${
            frameStyle === 'ganpati' ? 'rounded-t-[1.75rem] rounded-b-xl' : 'rounded-lg'
          } ${aspectClass} bg-[#efe5dc]`}
        >
          {status === 'loaded' ? (
            <>
              <img
                src={src}
                alt={alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`View full photograph: ${alt}`}
                className="absolute right-2.5 bottom-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#170d26]/70 text-[#faf6f0] backdrop-blur-sm transition-colors hover:bg-[#170d26]/90"
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-5 text-center sm:p-6 ${placeholderPalette}`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/75 shadow-sm">
                <Camera className="h-5 w-5 opacity-80" aria-hidden="true" />
              </div>
              <p className="font-serif text-base font-medium leading-snug">
                Reserved for your real photograph
              </p>
              <p className="mt-2 text-xs leading-relaxed opacity-80">
                Add your photo at
              </p>
              <code className="mt-1.5 max-w-full break-all rounded-md bg-white/80 px-2.5 py-1 text-[11px] font-medium tracking-tight text-[#2b1a29]">
                /public/assets/{assetName}
              </code>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] opacity-70">
                <Heart className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Original photo preserved untouched</span>
              </div>
            </div>
          )}
        </div>

        {caption && (
          <figcaption className="mt-3.5 text-center font-hand text-[1.4rem] leading-tight text-[#352033] sm:text-2xl">
            {caption}
          </figcaption>
        )}
      </figure>

      {/* Full uncropped lightbox view */}
      <AnimatePresence>
        {lightboxOpen && status === 'loaded' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#10081a]/92 p-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photograph viewer"
              className="absolute top-[calc(1rem+env(safe-area-inset-top))] right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-[#faf6f0] transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex max-h-[88vh] max-w-3xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[76dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
              {caption && (
                <p className="mt-4 text-center font-hand text-2xl text-[#f3e2bc]">{caption}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
