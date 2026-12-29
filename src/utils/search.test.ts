import test from 'node:test';
import assert from 'node:assert/strict';
import { BUILTIN_DORIAX_ENTRIES } from '../data/doriaxDataset';
import { countByCategory, filterEntries, matchesFilter, scoreEntry } from './search';

test('fuzzy search locates Skeleton2D by partial query and ranks exact matches first', () => {
  const results = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: 'skeleton',
    filter: 'all',
    category: 'all',
    savedIds: [],
  });
  assert.ok(results.length >= 1);
  assert.equal(results[0].id, 'skeleton-2d');
});

test('fuzzy subsequence matches abbreviated developer input', () => {
  const entry = BUILTIN_DORIAX_ENTRIES.find((e) => e.id === 'character-controller-3d');
  assert.ok(entry);
  assert.ok(scoreEntry(entry, 'cc3d') > 0);
});

test('context filter narrows strictly to physics and multiplayer entries', () => {
  const physicsResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'physics',
    category: 'all',
    savedIds: [],
  });
  assert.ok(physicsResults.some((e) => e.id === 'body-3d-jolt'));
  assert.ok(physicsResults.some((e) => e.id === 'body-2d-box2d'));
  assert.ok(!physicsResults.some((e) => e.id === 'hdr-sky'));

  const mpResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'multiplayer',
    category: 'all',
    savedIds: [],
  });
  assert.ok(mpResults.some((e) => e.id === 'multiplayer-session'));
  assert.equal(matchesFilter(mpResults[0], 'multiplayer'), true);
});

test('saved category filter returns only bookmarked IDs', () => {
  const saved = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'all',
    category: 'saved',
    savedIds: ['logic-graph', 'ocean-waves'],
  });
  assert.equal(saved.length, 2);
});

test('new game-dev context filters match expected entries', () => {
  const inputResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'input',
    category: 'all',
    savedIds: [],
  });
  assert.ok(inputResults.some((e) => e.id === 'input-keyboard-mouse'));
  assert.ok(inputResults.some((e) => e.id === 'input-touch-gamepad'));

  const audioResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'audio',
    category: 'all',
    savedIds: [],
  });
  assert.ok(audioResults.some((e) => e.id === 'audio-sfx-music'));
  assert.ok(audioResults.some((e) => e.id === 'audio-spatial-3d'));

  const uiResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'ui',
    category: 'all',
    savedIds: [],
  });
  assert.ok(uiResults.some((e) => e.id === 'ui-widgets-controls'));
  assert.ok(uiResults.some((e) => e.id === 'ui-layout-anchoring'));

  const dataResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'data',
    category: 'all',
    savedIds: [],
  });
  assert.ok(dataResults.some((e) => e.id === 'storage-save-json'));
  assert.ok(dataResults.some((e) => e.id === 'storage-assets-runtime'));

  const exportResults = filterEntries({
    entries: BUILTIN_DORIAX_ENTRIES,
    query: '',
    filter: 'camera-export',
    category: 'all',
    savedIds: [],
  });
  assert.ok(exportResults.some((e) => e.id === 'camera-follow-shake'));
  assert.ok(exportResults.some((e) => e.id === 'lighting-shadows-basic'));
  assert.ok(exportResults.some((e) => e.id === 'export-multiplatform'));
});

test('category counts sum to the full built-in dataset length', () => {
  const counts = countByCategory(BUILTIN_DORIAX_ENTRIES);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  assert.equal(total, BUILTIN_DORIAX_ENTRIES.length);
  assert.equal(BUILTIN_DORIAX_ENTRIES.length, 37);
  assert.ok(counts['core-ecs'] >= 4);
  assert.ok(counts['2d-tools'] >= 5);
  assert.ok(counts['3d-physics'] >= 5);
  assert.equal(counts['input'], 2);
  assert.equal(counts['audio'], 2);
  assert.equal(counts['ui-gui'], 2);
  assert.equal(counts['data-storage'], 2);
  assert.equal(counts['camera-export'], 3);
});

