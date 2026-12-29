import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenizeCode } from './highlight';

test('tokenizes Lua comments, keywords, strings, and numbers accurately', () => {
  const tokens = tokenizeCode('-- hello\nlocal x = 42\nprint("ok")', 'lua');
  assert.ok(tokens.some((t) => t.type === 'comment' && t.text === '-- hello'));
  assert.ok(tokens.some((t) => t.type === 'keyword' && t.text === 'local'));
  assert.ok(tokens.some((t) => t.type === 'number' && t.text === '42'));
  assert.ok(tokens.some((t) => t.type === 'string' && t.text === '"ok"'));
  assert.ok(tokens.some((t) => t.type === 'func' && t.text === 'print'));
});

test('tokenizes C++ preprocessor directives, types, and keywords accurately', () => {
  const tokens = tokenizeCode('#include "Doriax.h"\nDORIAX_INIT void init() {}', 'cpp');
  assert.ok(tokens.some((t) => t.type === 'preproc' && t.text === '#include'));
  assert.ok(tokens.some((t) => t.type === 'string' && t.text === '"Doriax.h"'));
  assert.ok(tokens.some((t) => t.type === 'keyword' && t.text === 'DORIAX_INIT'));
  assert.ok(tokens.some((t) => t.type === 'func' && t.text === 'init'));
});

test('preserves exact source text when concatenated', () => {
  const sample = 'Scene scene;\nscene.setExposure(1.05f); // HDR';
  const joined = tokenizeCode(sample, 'cpp').map((t) => t.text).join('');
  assert.equal(joined, sample);
});
