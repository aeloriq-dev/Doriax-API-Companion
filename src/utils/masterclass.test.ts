import test from 'node:test';
import assert from 'node:assert/strict';
import { MASTERCLASS_CHAPTERS } from '../data/masterclassData';
import { BUILTIN_DORIAX_ENTRIES } from '../data/doriaxDataset';
import { calculateCourseProgress, flattenModules, getAdjacentModules } from './masterclass';

test('masterclass contains all 4 chapters and 9 structured modules', () => {
  assert.equal(MASTERCLASS_CHAPTERS.length, 4);
  const all = flattenModules(MASTERCLASS_CHAPTERS);
  assert.equal(all.length, 9);
  assert.deepEqual(
    all.map((m) => m.code),
    ['1.1', '1.2', '2.1', '2.2', '2.3', '3.1', '3.2', '4.1', '4.2']
  );
});

test('every module satisfies 5-part pedagogy, bilingual isolation, cheat sheets, and valid API links', () => {
  const validApiIds = new Set(BUILTIN_DORIAX_ENTRIES.map((e) => e.id));
  for (const mod of flattenModules(MASTERCLASS_CHAPTERS)) {
    assert.ok(mod.enthinu.en && mod.enthinu.ml, `${mod.code} missing enthinu`);
    assert.ok(mod.enthukond.en && mod.enthukond.ml, `${mod.code} missing enthukond`);
    assert.ok(mod.eppoUse.length > 0 && mod.eppoAvoid.length > 0, `${mod.code} missing eppo`);
    assert.ok(mod.enganeSteps.en.length > 0 && mod.enganeSteps.ml.length > 0, `${mod.code} missing enganeSteps`);
    assert.ok(mod.luaCode.trim().length > 0, `${mod.code} missing luaCode`);
    assert.ok(mod.cppCode.trim().length > 0, `${mod.code} missing cppCode`);
    assert.ok(mod.rules.en.length > 0 && mod.rules.ml.length > 0, `${mod.code} missing rules`);
    assert.ok(mod.proTip.body.en && mod.proTip.body.ml, `${mod.code} missing proTip`);
    assert.ok(mod.cheatSheet.length > 0, `${mod.code} missing cheatSheet`);
    assert.ok(mod.relatedApiIds.length > 0, `${mod.code} missing relatedApiIds`);
    for (const apiId of mod.relatedApiIds) {
      assert.ok(validApiIds.has(apiId), `${mod.code} references unknown API id "${apiId}"`);
    }
  }
});

test('calculateCourseProgress tracks overall and per-chapter percentages cleanly', () => {
  const empty = calculateCourseProgress(MASTERCLASS_CHAPTERS, []);
  assert.equal(empty.total, 9);
  assert.equal(empty.completed, 0);
  assert.equal(empty.percentage, 0);

  const partial = calculateCourseProgress(MASTERCLASS_CHAPTERS, [
    'mc-1-1-what-is-doriax',
    'mc-1-2-ecs-secrets',
    'stale-deleted-id',
  ]);
  assert.equal(partial.completed, 2);
  assert.equal(partial.percentage, 22);
  assert.equal(partial.byChapter['ch-1-jumpstart'].percentage, 100);
  assert.equal(partial.byChapter['ch-2-scripting-trio'].percentage, 0);

  const allIds = flattenModules(MASTERCLASS_CHAPTERS).map((m) => m.id);
  const full = calculateCourseProgress(MASTERCLASS_CHAPTERS, allIds);
  assert.equal(full.percentage, 100);
});

test('getAdjacentModules respects course boundaries', () => {
  const first = getAdjacentModules(MASTERCLASS_CHAPTERS, 'mc-1-1-what-is-doriax');
  assert.equal(first.prev, null);
  assert.equal(first.next?.code, '1.2');

  const mid = getAdjacentModules(MASTERCLASS_CHAPTERS, 'mc-2-3-logic-graphs');
  assert.equal(mid.prev?.code, '2.2');
  assert.equal(mid.next?.code, '3.1');

  const last = getAdjacentModules(MASTERCLASS_CHAPTERS, 'mc-4-2-build-export');
  assert.equal(last.prev?.code, '4.1');
  assert.equal(last.next, null);
});
