// The calm public site parts (project/components/site/site-calm-*):   npm test
// - no part moves by itself, and none has a box, shadow, colour fade, glow or blur
// - every rule stays inside pp-site-calm, so no part that exists today can change
// - the kit pages are made only of these parts
// - every text colour reads on its ground
// One movement is allowed later, by name: the home page record writing itself once (SITE-22). Nothing else.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { wcagContrast } from 'culori';
import { resolvedThemes } from './build-tokens.mjs';

const dir = new URL('../project/components/site/', import.meta.url);
const parts = readdirSync(dir).filter((f) => f.startsWith('site-calm-') && f.endsWith('.css'))
  .map((f) => ({ file: f, css: readFileSync(new URL(f, dir), 'utf8') }));

export const ALLOWED_MOVEMENT = { file: 'site-calm-record.css', names: ['pp-site-calm-record-write', 'pp-site-calm-record-rule'] };

export function faults(file, raw) {
  let css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = [];
  if (file === ALLOWED_MOVEMENT.file) {
    for (const n of ALLOWED_MOVEMENT.names) {
      css = css.replace(new RegExp(`@keyframes\\s+${n}\\s*\\{(?:[^{}]|\\{[^{}]*\\})*\\}`, 'g'), '');
      css = css.replace(new RegExp(`animation(?:-name)?\\s*:\\s*${n}(?![\\w-])[^;,}]*(?=[;}])`, 'g'), '');
    }
  }
  const rules = [
    ['movement', /@keyframes|(?<![\w-])(?:animation|transition)(?:-[a-z]+)?\s*:|scroll-behavior\s*:\s*smooth|view-timeline|scroll-timeline/],
    ['shadow', /(?:box|text)-shadow\s*:|drop-shadow\(/],
    ['colour fade or glow', /gradient\(|background-image\s*:/],
    ['blur or filter', /(?<![\w-])(?:backdrop-)?filter\s*:/],
    ['box', /(?<![\w-])(?:border|outline-style)\s*:(?!\s*(?:0[;\s}]|none))/],
  ];
  for (const [what, re] of rules) if (re.test(css)) out.push(what);
  // A border on all four sides draws a box, however it is written.
  for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
    if (/border-(?:width|style)\s*:/.test(body) || ['top', 'right', 'bottom', 'left'].every((s) => new RegExp(`border-${s}\\s*:(?!\\s*0)`).test(body))) out.push('box');
  }
  return [...new Set(out)];
}

test('there are sixteen calm parts', () => assert.equal(parts.length, 16));

for (const p of parts) {
  test(`${p.file}: still and flat`, () => assert.deepEqual(faults(p.file, p.css), []));
  test(`${p.file}: every rule stays inside pp-site-calm`, () => {
    const css = p.css.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, sel] of css.matchAll(/(?:^|[{}])\s*([^{}@]+?)\s*\{/g)) {
      // Commas inside :where() or :not() do not separate selectors.
      for (const s of sel.split(/,(?![^()]*\))/)) assert.match(s.trim(), /^(?::where\()?\.pp-site-calm(?![a-z0-9])/, `"${s.trim()}" reaches outside the calm parts`);
    }
  });
}

test('the check catches movement, shadows, fades, blurs and boxes', () => {
  const bad = {
    movement: ['.a { transition: opacity 1s; }', '.a { animation-name: x; }', '@keyframes x { to { opacity: 0; } }', '.a { scroll-behavior: smooth; }'],
    shadow: ['.a { box-shadow: var(--x); }', '.a { text-shadow: 0 0 1px; }'],
    'colour fade or glow': ['.a { background: linear-gradient(red, blue); }', '.a { background-image: url(x); }'],
    'blur or filter': ['.a { backdrop-filter: blur(2px); }'],
    box: ['.a { border: var(--border-width) solid var(--color-border); }', '.a { border-width: 1px; }', '.a { border-top: 1px solid; border-right: 1px solid; border-bottom: 1px solid; border-left: 1px solid; }'],
  };
  for (const [what, list] of Object.entries(bad)) for (const css of list) assert.ok(faults('x.css', css).includes(what), `${css} was not caught as ${what}`);
});

test('only the record\'s one movement gets through, by name and only in its file', () => {
  const move = '@keyframes pp-site-calm-record-write { from { opacity: 0; } to { opacity: 1; } } .a { animation: pp-site-calm-record-write 1s both; }';
  assert.deepEqual(faults(ALLOWED_MOVEMENT.file, move), []);
  assert.deepEqual(faults('site-calm-lines.css', move), ['movement']);
  assert.deepEqual(faults(ALLOWED_MOVEMENT.file, '.a { animation: other 1s; }'), ['movement']);
  assert.deepEqual(faults(ALLOWED_MOVEMENT.file, '.a { animation: pp-site-calm-record-write-more 1s; }'), ['movement']);
});

test('the calm kit pages are made only of calm parts', () => {
  const kits = new URL('../project/ui_kits/', import.meta.url);
  const pages = readdirSync(kits).filter((f) => f.startsWith('site-calm-') && f.endsWith('.html'));
  assert.equal(pages.length, 4);
  for (const f of pages) for (const [, list] of readFileSync(new URL(f, kits), 'utf8').matchAll(/class="([^"]*)"/g)) {
    for (const c of list.split(/\s+/).filter(Boolean)) assert.ok(/^pp-site-calm($|[-_])/.test(c) || c === 'pp-visually-hidden', `${f} uses ${c}`);
  }
});

test('every calm text colour reads on its ground', () => {
  const T = resolvedThemes().light;
  const pairs = [
    ...['color.text', 'color.text.subtle', 'color.text.agent', 'color.text.danger', 'color.text.warning'].map((fg) => [fg, 'elevation.surface.raised']),
    ['color.text.inverse', 'color.background.neutral.bold'], // the button and the ending
    ['color.text', 'elevation.surface.raised'], // the white button on the ink ending
  ];
  for (const [fg, bg] of pairs) {
    const r = wcagContrast(T[fg], T[bg]);
    assert.ok(r >= 4.5, `${fg} on ${bg} is ${r.toFixed(2)}:1`);
  }
});
