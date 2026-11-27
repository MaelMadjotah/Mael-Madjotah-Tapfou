import test from 'node:test';
import assert from 'node:assert/strict';
import { MUSEUM_ARTWORKS, TIMELINE_ENTRIES, TEAM_MEMBERS } from '../data/museumData';
import {
  buildYouTubeEmbedUrl,
  computeEffectiveMusicVolume,
  formatAudioTime,
  getNextArtwork,
  validateContactPayload,
} from './audioSync';

test('audio ducking lowers music volume during narration and restores afterward', () => {
  const normal = computeEffectiveMusicVolume({
    baseMusicVolume: 0.8,
    isMuted: false,
    isNarrationSpeaking: false,
  });
  const ducked = computeEffectiveMusicVolume({
    baseMusicVolume: 0.8,
    isMuted: false,
    isNarrationSpeaking: true,
  });
  const muted = computeEffectiveMusicVolume({
    baseMusicVolume: 0.8,
    isMuted: true,
    isNarrationSpeaking: false,
  });

  assert.equal(normal, 0.8);
  assert.ok(ducked < normal && ducked > 0, 'Ducked volume must remain audible but lower');
  assert.equal(muted, 0);
});

test('all 10 Cloudinary media entries and verified YouTube IDs are intact', () => {
  assert.equal(MUSEUM_ARTWORKS.length, 10);
  for (const item of MUSEUM_ARTWORKS) {
    assert.ok(item.mediaUrl.startsWith('https://res.cloudinary.com/'), `${item.id} must use Cloudinary`);
    assert.ok(item.music.youtubeVideoId.length >= 6, `${item.id} needs verified YouTube ID`);
    assert.ok(
      !item.music.youtubeWatchUrl.includes('results?search_query'),
      `${item.id} must not use a YouTube search page as track URL`,
    );
    const embedUrl = buildYouTubeEmbedUrl(item.music.youtubeVideoId, item.music.youtubeStartSeconds);
    assert.ok(embedUrl.startsWith('https://www.youtube.com/embed/'));
  }
});

test('artwork cycling wraps cleanly forward and backward', () => {
  const first = getNextArtwork(MUSEUM_ARTWORKS, 'media-10', 1);
  assert.equal(first.id, 'media-1');

  const last = getNextArtwork(MUSEUM_ARTWORKS, 'media-1', -1);
  assert.equal(last.id, 'media-10');
});

test('contact validation rejects empty fields and accepts valid French inquiry', () => {
  const bad = validateContactPayload({ name: '', email: 'invalid', subject: '', message: 'court' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const ok = validateContactPayload({
    name: 'Camille Laurent',
    email: 'camille@exemple.fr',
    subject: 'Visite guidée',
    message: 'Bonjour, je souhaite organiser une visite du jardin de la Dhuys.',
  });
  assert.equal(ok.valid, true);
});

test('timeline preserves 4 periods without fabricated archive images for 1860 and 1939', () => {
  assert.equal(TIMELINE_ENTRIES.length, 4);
  assert.equal(TIMELINE_ENTRIES[0].year, '1860');
  assert.equal(TIMELINE_ENTRIES[0].imageUrl, undefined);
  assert.equal(TIMELINE_ENTRIES[1].year, '1939');
  assert.equal(TIMELINE_ENTRIES[1].imageUrl, undefined);
  assert.equal(TEAM_MEMBERS.length, 3);
});

test('formatAudioTime formats mm:ss cleanly', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(75), '1:15');
});
