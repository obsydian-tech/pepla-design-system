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
  // CSS property names and functions are not case sensitive, and a vendor prefix does the same thing.
  let css = raw.replace(/\/\*[\s\S]*?\*\//g, '').toLowerCase().replace(/(?<=^|[\s;{@])-(?:webkit|moz|ms|o)-/g, '');
  const out = [];
  if (file === ALLOWED_MOVEMENT.file) {
    for (const n of ALLOWED_MOVEMENT.names) {
      // The record writes itself once: its keyframes may only move and fade in, and it may not repeat.
      css = css.replace(new RegExp(`@keyframes\\s+${n}\\s*\\{(?:[^{}]|\\{[^{}]*\\})*\\}`, 'g'), (k) => (/(?:shadow|gradient|filter|border|background)/.test(k) ? k : ''));
      css = css.replace(new RegExp(`animation(?:-name)?\\s*:\\s*${n}(?![\\w-])[^;,}]*(?=[;}])`, 'g'), (d) => (/infinite|alternate/.test(d) ? d : ''));
    }
    if (/iteration-count\s*:/.test(css)) out.push('movement');
  }
  const rules = [
    ['movement', /@keyframes|(?<![\w-])(?:animation|transition)(?:-[a-z]+)*\s*:|scroll-behavior\s*:\s*smooth|view-timeline|scroll-timeline/],
    ['shadow', /(?:box|text)-shadow\s*:|drop-shadow\(/],
    ['colour fade or glow', /gradient\(|background-image\s*:|url\(/],
    ['blur or filter', /(?<![\w-])(?:backdrop-)?filter\s*:/],
    ['box', /(?<![\w-])(?:border|outline-style|border-image)\s*:(?!\s*(?:0[;\s}]|none))/],
  ];
  for (const [what, re] of rules) if (re.test(css)) out.push(what);
  // A border on all four sides draws a box, however it is written.
  for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
    const has = (side) => new RegExp(`(?<![\\w-])border-${side}(?:-width|-style|-color)?\\s*:(?!\\s*(?:0[;\\s]|0$|none))`).test(body);
    const down = has('block') || ((has('top') || has('block-start')) && (has('bottom') || has('block-end')));
    const across = has('inline') || ((has('left') || has('inline-start')) && (has('right') || has('inline-end')));
    if (/(?<![\w-])border-(?:width|style)\s*:(?!\s*(?:0[;\s]|0$|none))/.test(body) || (down && across)) out.push('box');
  }
  return [...new Set(out)];
}

// A selector stays inside the calm parts when it starts at one, and anything beside it (+ or ~) is a calm part too.
export function reachesOutside(selector) {
  const s = selector.trim();
  if (!/^(?::where\()?\.pp-site-calm(?![a-z0-9])/.test(s)) return true;
  return s.split(/\s*[+~](?![^()]*\))\s*/).slice(1).some((next) => !/^[a-z]*\.pp-site-calm(?![a-z0-9])/.test(next));
}

test('there are sixteen calm parts', () => assert.equal(parts.length, 16));

for (const p of parts) {
  test(`${p.file}: still and flat`, () => assert.deepEqual(faults(p.file, p.css), []));
  test(`${p.file}: every rule stays inside pp-site-calm`, () => {
    const css = p.css.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, sel] of css.matchAll(/(?:^|[{}])\s*([^{}@]+?)\s*\{/g)) {
      // Commas inside :where() or :not() do not separate selectors.
      for (const s of sel.split(/,(?![^()]*\))/)) assert.ok(!reachesOutside(s), `"${s.trim()}" reaches outside the calm parts`);
    }
  });
}

test('the check catches movement, shadows, fades, blurs and boxes', () => {
  const bad = {
    movement: ['.a { -webkit-transition: opacity 1s; }', '.a { -webkit-animation: x 1s; }', '.a { TRANSITION: opacity 1s; }', '.a { transition: opacity 1s; }', '.a { animation-name: x; }', '@keyframes x { to { opacity: 0; } }', '.a { scroll-behavior: smooth; }'],
    shadow: ['.a { Box-Shadow: var(--x); }', '.a { box-shadow: var(--x); }', '.a { text-shadow: 0 0 1px; }'],
    'colour fade or glow': ['.a { background: LINEAR-GRADIENT(red, blue); }', '.a { background: url(glow.svg); }', '.a { background: linear-gradient(red, blue); }', '.a { background-image: url(x); }'],
    'blur or filter': ['.a { backdrop-filter: blur(2px); }'],
    box: ['.a { border: var(--border-width) solid var(--color-border); }', '.a { border-width: 1px; }', '.a { border-inline: 1px solid; border-block: 1px solid; }', '.a { border-top: 1px solid; border-right: 1px solid; border-bottom: 1px solid; border-left: 1px solid; }'],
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

test('a selector that reaches a part that exists today is caught', () => {
  for (const s of ['.pp-site-hero', '.pp-site-calm ~ .pp-site-hero', '.pp-site-calm-bar + div', 'body .pp-site-calm']) assert.ok(reachesOutside(s), s);
  for (const s of ['.pp-site-calm h1', ':where(.pp-site-calm *)::before', '.pp-site-calm-footer__links + .pp-site-calm-footer__heading']) assert.ok(!reachesOutside(s), s);
});

test('the preview script of the calm kit pages animates nothing', () => {
  assert.doesNotMatch(readFileSync(new URL('./preview/site-calm.js', import.meta.url), 'utf8'), /\.animate\(|\.style\b|requestAnimationFrame|setInterval|setTimeout/);
});

test('the calm kit pages are made only of calm parts', () => {
  const kits = new URL('../project/ui_kits/', import.meta.url);
  const pages = readdirSync(kits).filter((f) => f.startsWith('site-calm-') && f.endsWith('.html'));
  assert.equal(pages.length, 4);
  for (const f of pages) for (const [, , list] of readFileSync(new URL(f, kits), 'utf8').matchAll(/class=(["'])(.*?)\1/g)) {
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

test('Leave and Compliance say Coming soon on the home and product pages', () => {
  for (const page of ['home', 'onboarding']) {
    const html = readFileSync(new URL(`../project/ui_kits/site-calm-${page}.html`, import.meta.url), 'utf8');
    for (const name of ['Leave Management', 'Compliance Management']) {
      for (const part of ['menu__name', 'footer__link']) {
        const all = [...html.matchAll(new RegExp(`pp-site-calm-${part}"[^>]*>${name}(.{0,60})`, 'g'))];
        assert.ok(all.length, `${page}: no ${part} for ${name}`);
        for (const [, after] of all) assert.match(after, /^ <span class="pp-site-calm-soon">Coming soon</, `${page}: ${part} ${name}`);
      }
    }
  }
});
