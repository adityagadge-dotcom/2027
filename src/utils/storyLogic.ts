import { CHAPTERS, STORY_CONFIG, VIDYAVIHAR_JOURNEY } from '../data/storyContent';

/**
 * Calculate overall reading progress (0 to 100) from current chapter index.
 */
export function calculateChapterProgress(
  activeIndex: number,
  totalChapters: number = CHAPTERS.length
): number {
  if (totalChapters <= 1) return 100;
  const clamped = Math.max(0, Math.min(activeIndex, totalChapters - 1));
  return Math.round(((clamped + 1) / totalChapters) * 100);
}

/**
 * Safely resolve next/previous chapter index within bounds.
 */
export function getAdjacentChapterIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalChapters: number = CHAPTERS.length
): number {
  const delta = direction === 'next' ? 1 : -1;
  return Math.max(0, Math.min(currentIndex + delta, totalChapters - 1));
}

/**
 * Calculate progress percentage along the 4-stop Vidyavihar-to-Home route line.
 */
export function calculateRouteProgress(
  activeStopIndex: number,
  totalStops: number = VIDYAVIHAR_JOURNEY.stops.length
): number {
  if (totalStops <= 1) return 100;
  const clamped = Math.max(0, Math.min(activeStopIndex, totalStops - 1));
  return Math.round((clamped / (totalStops - 1)) * 100);
}

/**
 * Format seconds into mm:ss for the music player with safe guards against NaN/Infinity.
 */
export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const wholeSeconds = Math.floor(seconds);
  const mins = Math.floor(wholeSeconds / 60);
  const secs = wholeSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Validate optional privacy access gate passphrase (case- and whitespace-insensitive).
 */
export function validateAccessCode(
  input: string,
  acceptedCodes: readonly string[] = STORY_CONFIG.accessGate.acceptedCodes
): boolean {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return false;
  return acceptedCodes.some((code) => code.trim().toLowerCase() === normalized);
}

/**
 * Determine whether the URL requests skipping directly past the intro screens (for testing/deeplinks).
 */
export function shouldAutoStart(searchString: string): boolean {
  try {
    const params = new URLSearchParams(searchString);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}
