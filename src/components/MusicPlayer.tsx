import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { STORY_CONFIG } from '../data/storyContent';
import { formatAudioTime } from '../utils/storyLogic';

interface MusicPlayerProps {
  enabled: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ enabled }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioStatus, setAudioStatus] = useState<'idle' | 'ready' | 'missing'>('idle');

  // Check audio availability lazily without triggering autoplay
  useEffect(() => {
    if (!enabled) return;
    let active = true;

    fetch(STORY_CONFIG.audioAssetPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        // Vite dev server returns text/html for missing static files in SPA fallback
        if (res.ok && !contentType.includes('text/html')) {
          setAudioStatus('ready');
        } else {
          setAudioStatus('missing');
        }
      })
      .catch(() => {
        if (active) setAudioStatus('missing');
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  if (!enabled) return null;

  const handleTogglePlay = async () => {
    if (audioStatus === 'missing') {
      setExpanded(true);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setAudioStatus('missing');
      setIsPlaying(false);
      setExpanded(true);
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextTime)) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <aside
      aria-label="Night Changes music player"
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 flex max-w-[calc(100vw-32px)] flex-col items-end sm:right-5 sm:bottom-5"
    >
      {/* Persistent audio element across all chapter transitions */}
      {audioStatus === 'ready' && (
        <audio
          ref={audioRef}
          src={STORY_CONFIG.audioAssetPath}
          preload="metadata"
          loop
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setAudioStatus('missing');
            setIsPlaying(false);
          }}
        />
      )}

      {/* Expanded Floating Player Card */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[min(calc(100vw-32px),320px)] max-w-[calc(100vw-32px)] rounded-2xl border border-[#f5b8c8]/25 bg-[#170d26]/95 p-4 text-[#faf6f0] shadow-[0_20px_50px_rgba(8,3,16,0.6)] backdrop-blur-lg"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                {/* Rotating Vinyl Disc */}
                <div
                  aria-hidden="true"
                  className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e6c687]/40 bg-[radial-gradient(circle,_#e57a99_0%,_#e57a99_22%,_#1e112e_24%,_#11081b_100%)] ${
                    isPlaying ? 'animate-vinyl' : ''
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-[#faf6f0]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-medium text-[#faf6f0]">
                    {STORY_CONFIG.audioTrackTitle}
                  </p>
                  <p className="truncate text-xs text-[#cdb4db]/85">
                    {STORY_CONFIG.audioTrackArtist}
                    {audioStatus === 'missing'
                      ? ' · Add MP3'
                      : isPlaying
                        ? ' · Playing'
                        : ' · Paused'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize music player"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#e4d4f4] transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {audioStatus === 'missing' ? (
              <div className="mt-4 rounded-xl border border-[#e6c687]/25 bg-white/[0.05] p-3.5 text-xs leading-relaxed text-[#e9dff3]">
                <p>
                  Add{' '}
                  <strong className="font-medium text-[#f3e2bc]">
                    Night Changes — One Direction
                  </strong>{' '}
                  at{' '}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#f3e2bc]">
                    /public/assets/{STORY_CONFIG.audioAssetName}
                  </code>{' '}
                  to play it across all chapters.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3.5">
                {/* Progress bar */}
                <div>
                  <label htmlFor="song-progress" className="sr-only">
                    Song playback progress
                  </label>
                  <input
                    id="song-progress"
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.5}
                    value={currentTime}
                    onChange={handleSeek}
                    className="h-1.5 w-full cursor-pointer accent-[#f5b8c8]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#cdb4db]/80">
                    <span>{formatAudioTime(currentTime)}</span>
                    <span>{formatAudioTime(duration)}</span>
                  </div>
                </div>

                {/* Controls row */}
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause Night Changes' : 'Play Night Changes'}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#d15379] to-[#e57a99] text-[#faf6f0] shadow-md transition-transform hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex flex-1 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? 'Unmute song' : 'Mute song'}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-[#e4d4f4] transition-colors hover:bg-white/10"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    <label htmlFor="song-volume" className="sr-only">
                      Volume
                    </label>
                    <input
                      id="song-volume"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="h-1.5 flex-1 cursor-pointer accent-[#e6c687]"
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Compact Vinyl Trigger */}
      <div className="relative">
        {isPlaying && (
          <div aria-hidden="true" className="pointer-events-none absolute -top-6 right-2">
            <span className="animate-float-up inline-block text-sm text-[#f5b8c8]">♪</span>
            <span
              className="animate-float-up ml-1 inline-block text-xs text-[#e6c687]"
              style={{ '--float-delay': '1.2s', '--float-duration': '4.5s' } as React.CSSProperties}
            >
              ♫
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Close music player' : 'Open Night Changes music player'}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f5b8c8]/30 bg-[#170d26]/90 text-xs font-medium text-[#faf6f0] shadow-[0_12px_32px_rgba(10,4,18,0.45)] backdrop-blur-md transition-colors hover:border-[#e6c687]/50 sm:w-auto sm:gap-2.5 sm:pr-4 sm:pl-1.5"
        >
          <span
            aria-hidden="true"
            className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#e6c687]/40 bg-[radial-gradient(circle,_#e57a99_0%,_#e57a99_25%,_#24133a_27%,_#12081e_100%)] ${
              isPlaying ? 'animate-vinyl' : ''
            }`}
          >
            <Music className="h-3.5 w-3.5 text-[#faf6f0]" />
          </span>
          <span className="hidden whitespace-nowrap sm:inline">
            {isPlaying ? 'Playing' : STORY_CONFIG.audioTrackTitle}
          </span>
        </button>
      </div>
    </aside>
  );
};
