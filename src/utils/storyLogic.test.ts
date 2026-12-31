import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateChapterProgress,
  getAdjacentChapterIndex,
  calculateRouteProgress,
  formatAudioTime,
  validateAccessCode,
  shouldAutoStart,
} from './storyLogic';
import {
  CHAPTERS,
  OPENING_LETTER,
  SHAYARIS,
  VIDYAVIHAR_JOURNEY,
  FLOWER_GARDEN_CONTENT,
  EVERYDAY_DREAMS,
  FAMILY_MEMORIES,
  JEALOUSY_CONTENT,
  STORY_CONFIG,
} from '../data/storyContent';

test('CHAPTERS is streamlined to six chapters', () => {
  assert.equal(CHAPTERS.length, 6);
  assert.equal(CHAPTERS[0].number, '01');
  assert.equal(CHAPTERS[5].number, '06');
});

test('calculateChapterProgress clamps bounds and computes percentages for 6 chapters', () => {
  assert.equal(calculateChapterProgress(0, 6), 17);
  assert.equal(calculateChapterProgress(2, 6), 50);
  assert.equal(calculateChapterProgress(5, 6), 100);
  assert.equal(calculateChapterProgress(-1, 6), 17);
  assert.equal(calculateChapterProgress(99, 6), 100);
});

test('getAdjacentChapterIndex respects start and end bounds', () => {
  assert.equal(getAdjacentChapterIndex(0, 'prev', 6), 0);
  assert.equal(getAdjacentChapterIndex(0, 'next', 6), 1);
  assert.equal(getAdjacentChapterIndex(5, 'next', 6), 5);
  assert.equal(getAdjacentChapterIndex(5, 'prev', 6), 4);
});

test('calculateRouteProgress maps 4 railway stops to 0, 33, 67, 100 percent', () => {
  assert.equal(calculateRouteProgress(0, 4), 0);
  assert.equal(calculateRouteProgress(1, 4), 33);
  assert.equal(calculateRouteProgress(2, 4), 67);
  assert.equal(calculateRouteProgress(3, 4), 100);
  assert.equal(calculateRouteProgress(99, 4), 100);
});

test('formatAudioTime formats valid durations and guards invalid inputs', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(7), '0:07');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(-5), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
});

test('validateAccessCode accepts nicknames case-insensitively and rejects blanks', () => {
  assert.equal(validateAccessCode('Baccha'), true);
  assert.equal(validateAccessCode('  Rishu '), true);
  assert.equal(validateAccessCode('Honeybee'), true);
  assert.equal(validateAccessCode('wrong'), false);
  assert.equal(validateAccessCode('   '), false);
});

test('shouldAutoStart detects ?autostart=1 query param', () => {
  assert.equal(shouldAutoStart('?autostart=1'), true);
  assert.equal(shouldAutoStart('?autostart=0'), false);
  assert.equal(shouldAutoStart(''), false);
});

test('Opening letter passage is preserved verbatim', () => {
  assert.equal(
    OPENING_LETTER.text,
    "To begin with, I love you with a depth and passion that I have felt for no one else in this life. And if it astonishes you, it astonishes me as well. Not, I hasten to say, because you are not worthy of loving. Far from it. It's just that, first of all, I swore I would not get involved with another woman. Secondly, I have never had such a feeling before, and it's almost frightening. Thirdly, I would never have thought it possible that another human being could occupy my waking and sleeping thoughts to the exclusion of almost everything else."
  );
  assert.equal(OPENING_LETTER.sentences.join(' '), OPENING_LETTER.text);
});

test('Both original shayaris are preserved verbatim without alteration', () => {
  assert.equal(SHAYARIS.length, 2);
  assert.deepEqual(SHAYARIS[0].lines, [
    'Chehra jaise chaand liye firti ho,',
    'Kadmon mein aasmaan liye firti ho.',
    'Mujhe marne ka iraada kar liya hai kya,',
    'Zulfon ka jaal liye firti ho.',
    'Aankhein bhi kamaal liye firti ho,',
    'Dil ka har sawaal liye firti ho.',
    'Waise bhi nazrein tumse hatti nahi,',
    'Aur tum ho ki til wala gaal liye firti ho',
  ]);
  assert.deepEqual(SHAYARIS[1].lines, [
    'Jaante hue bhi anjaan banti ho, bevaja muje pareshan karti ho',
    'Aur puchti ho mujhse kya pasand hai?',
    'Jawaab khud ho fir bhi sawal karti ho',
  ]);
});

test('Personal additions match specification (Vidyavihar, Flower Garden, Shubman Bus, Cheru, Night Changes)', () => {
  assert.equal(VIDYAVIHAR_JOURNEY.stops.length, 4);
  assert.equal(FLOWER_GARDEN_CONTENT.flowers.length, 4);
  assert.equal(EVERYDAY_DREAMS.length, 3);
  assert.equal(JEALOUSY_CONTENT.shubmanEvidence.assetPath, '/assets/shubman-bus-ad.jpg');
  assert.equal(JEALOUSY_CONTENT.shubmanEvidence.metadata, '18 DECEMBER 2026 | 8:24 AM');
  assert.equal(STORY_CONFIG.audioAssetPath, '/assets/night-changes.mp3');
  assert.equal(STORY_CONFIG.audioTrackTitle, 'Night Changes');
  assert.equal(STORY_CONFIG.audioTrackArtist, 'One Direction');

  const cheru = FAMILY_MEMORIES.find((m) => m.id === 'cheru');
  assert.ok(cheru);
  assert.equal(cheru.title, "And then there's little Cheru!");
  assert.ok(cheru.paragraphs[0].includes("I've heard Cheru on call"));
});
