import test from 'node:test';
import assert from 'node:assert/strict';
import { parseImportedDocs } from './importer';

test('parses valid JSON API snapshot array and marks source as imported', () => {
  const json = JSON.stringify([
    {
      name: 'AudioEmitter3D',
      category: 'core-ecs',
      whatItIs: 'Spatial 3D audio source backed by SoLoud.',
      luaCode: 'local s = AudioEmitter3D(scene)\ns:play()',
      cppCode: 'AudioEmitter3D s(&scene);\ns.play();',
      parameters: [{ name: 'volume', type: 'float', defaultValue: '1.0', meaning: 'Gain multiplier.' }],
    },
  ]);

  const result = parseImportedDocs(json);
  assert.equal(result.format, 'json');
  assert.equal(result.warnings.length, 0);
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].name, 'AudioEmitter3D');
  assert.equal(result.entries[0].source, 'imported');
  assert.equal(result.entries[0].parameters[0].name, 'volume');
});

test('parses Markdown docs snapshot with fenced Lua and C++ blocks', () => {
  const md = `## ParticleEmitter
GPU-instanced particle burst system for 2D and 3D scenes.

\`\`\`lua
local p = ParticleEmitter(scene)
p:emit(32)
\`\`\`

\`\`\`cpp
ParticleEmitter p(&scene);
p.emit(32);
\`\`\``;

  const result = parseImportedDocs(md);
  assert.equal(result.format, 'markdown');
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].name, 'ParticleEmitter');
  assert.match(result.entries[0].luaCode, /emit\(32\)/);
  assert.match(result.entries[0].cppCode, /emit\(32\)/);
});

test('parses HTML docs snapshot safely stripping tags', () => {
  const html = `<html><body><h2>CameraRig</h2><p>Smooth spring camera follow.</p><pre><code>cam:follow(target)</code></pre></body></html>`;
  const result = parseImportedDocs(html);
  assert.equal(result.format, 'html');
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].name, 'CameraRig');
  assert.equal(result.entries[0].luaCode, 'cam:follow(target)');
});

test('returns clear warning on invalid JSON input', () => {
  const result = parseImportedDocs('{ invalid json');
  assert.equal(result.entries.length, 0);
  assert.ok(result.warnings[0].includes('Invalid JSON'));
});
