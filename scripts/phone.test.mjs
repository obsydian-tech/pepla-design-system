// The phone app's written look (project/phone/readme.md) must say what tokens/phone.mjs says,
// and its words must be readable in light and dark.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wcagContrast } from 'culori';
import { colour, fixed } from '../tokens/phone.mjs';

const doc = readFileSync(new URL('../project/phone/readme.md', import.meta.url), 'utf8');

test('phone colour table matches tokens/phone.mjs', () => {
  const table = doc.split('## Colour')[1].split('\n## ')[0];
  const rows = Object.fromEntries([...table.matchAll(/^\| `(\w+)` \| `(#[0-9a-f]+)` \| `(#[0-9a-f]+)` \|/gm)].map((m) => [m[1], { light: m[2], dark: m[3] }]));
  assert.deepEqual(rows, colour);
});

test('every colour written on the phone page is a phone value', () => {
  const known = new Set([...Object.values(colour).flatMap((c) => [c.light, c.dark]), ...Object.values(fixed)]);
  for (const [hex] of doc.matchAll(/#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/g)) assert.ok(known.has(hex), `${hex} is not in tokens/phone.mjs`);
});

for (const look of ['light', 'dark']) {
  test(`phone words read in ${look}`, () => {
    const c = Object.fromEntries(Object.entries(colour).map(([k, v]) => [k, v[look]]));
    const atLeast = (fg, bg, min) => assert.ok(wcagContrast(fg, bg) >= min, `${fg} on ${bg} is under ${min} to 1`);
    for (const bg of [c.background, c.card]) for (const fg of [c.ink, c.subtle, c.warn, c.ok]) atLeast(fg, bg, 4.5);
    atLeast(c.ink, c.fill, 4.5);
    atLeast(fixed.white, c.accent, 4.5);
    atLeast(fixed.inkOnWhite, fixed.white, 4.5);
  });
}
