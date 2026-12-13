import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const jsFiles = ['data-unit3.js', 'data-unit4.js', 'data-unit5.js', 'data-practice.js', 'data-hinglish.js', 'app.js'];
for (const f of jsFiles) execFileSync(process.execPath, ['--check', f], { stdio: 'inherit' });

globalThis.window = { CLOUD_DATA: {} };
for (const f of jsFiles.slice(0, 5)) (0, eval)(readFileSync(f, 'utf8'));

const D = globalThis.window.CLOUD_DATA;
const topics = [...D.unit3.topics, ...D.unit4.topics, ...D.unit5.topics];
assert.equal(topics.length, 24, `expected 24 topics, got ${topics.length}`);

for (const t of topics) {
  assert.ok(D.hinglish.topics[t.id], `missing Hinglish entry for ${t.id}`);
  assert.ok(t.exam?.twoMark && t.exam?.fiveMark && t.exam?.tenMark, `missing exam answers for ${t.id}`);
}
console.log(`check.mjs OK: ${jsFiles.length} JS files, ${topics.length} topics + Hinglish synced.`);
