import test from 'node:test';
import assert from 'node:assert/strict';
import { BUILTIN_CHANGELOG } from '../data/changelogData';
import { filterChangelog, mergeEntriesById, parseUpdatePack } from './updates';

test('parses combined v0.10 Update Pack JSON with both changelog and API entries', () => {
  const pack = JSON.stringify({
    version: 'v0.10',
    changelog: [
      {
        version: 'v0.10',
        title: 'Pathfinding NavMesh3D',
        tags: ['upcoming', 'feature'],
        whatChanged: 'Added dynamic NavMesh baking for Jolt terrains.',
        oldApi: { luaCode: 'oldNav()', cppCode: 'oldNav();' },
        newApi: { luaCode: 'nav:bake()', cppCode: 'nav.bake();' },
      },
    ],
    entries: [
      {
        name: 'NavMesh3D',
        category: '3d-physics',
        whatItIs: 'Dynamic 3D navigation mesh component.',
        luaCode: 'local nav = NavMesh3D(scene)\nnav:bake()',
        cppCode: 'NavMesh3D nav(&scene);\nnav.bake();',
      },
    ],
  });

  const res = parseUpdatePack(pack);
  assert.equal(res.format, 'json');
  assert.equal(res.changelog.length, 1);
  assert.equal(res.entries.length, 1);
  assert.equal(res.changelog[0].version, 'v0.10');
  assert.equal(res.changelog[0].newApi?.luaCode, 'nav:bake()');
  assert.equal(res.entries[0].name, 'NavMesh3D');
});

test('parses GitHub Releases API JSON array into changelog entries', () => {
  const ghJson = JSON.stringify([
    {
      tag_name: 'v0.10.0',
      name: 'Doriax v0.10 Beta',
      published_at: '2026-12-20T10:00:00Z',
      body: 'Improved shader hot-reload and NavMesh tools.',
    },
  ]);

  const res = parseUpdatePack(ghJson);
  assert.equal(res.format, 'github-release');
  assert.equal(res.changelog.length, 1);
  assert.equal(res.changelog[0].version, 'v0.10.0');
  assert.equal(res.changelog[0].date, '2026-12-20');
});

test('filters changelog by tag and search query', () => {
  const breaking = filterChangelog(BUILTIN_CHANGELOG, 'breaking', '');
  assert.ok(breaking.length >= 1);
  assert.ok(breaking.every((c) => c.tags.includes('breaking')));

  const fog = filterChangelog(BUILTIN_CHANGELOG, 'all', 'volumetric');
  assert.ok(fog.some((c) => c.id === 'upd-v09-rendering-env'));
});

test('merges imported entries ahead of built-ins without duplicating IDs', () => {
  const merged = mergeEntriesById(
    [{ id: 'a', val: 'custom' }, { id: 'c', val: 'new' }],
    [{ id: 'a', val: 'builtin' }, { id: 'b', val: 'builtin' }]
  );
  assert.equal(merged.length, 3);
  assert.equal(merged[0].val, 'custom');
});
