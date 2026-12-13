// Pipeline board column colour (NH-402): the five Board columns are white like the page, with the same 1px edge as the cards.   npm test
// A white column on a white page needs its edge; the drop-target wash and the phone list are not changed; the dark theme follows the tokens.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../project/${p}`, import.meta.url), 'utf8');
const source = read('components/records/pipeline-board.css');
const built = read('components.css');
const colors = read('tokens/colors.css');
const shape = read('tokens/shape.css');
const spec = read('components/records/pipeline-board.md');

const COLUMN = '.pp-pipeline__board > .pp-pipeline__column';
const DROP = '.pp-pipeline__board > .pp-pipeline__column--drop-target';

// Style rules at the top level of a stylesheet (or directly inside the at-rule that starts with `inside`), found by counting braces.
function rules(css, inside = null) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = [];
  const walk = (text, wanted) => {
    let i = 0;
    while (i < text.length) {
      const open = text.indexOf('{', i);
      if (open < 0) break;
      const head = text.slice(i, open).trim();
      let depth = 1, j = open + 1;
      while (j < text.length && depth) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; j++; }
      const body = text.slice(open + 1, j - 1);
      if (head.startsWith('@')) { if (inside && head.startsWith(inside) && wanted === false) walk(body, true); else if (!inside || wanted === false) { /* skip other at-rules */ } }
      else if ((inside ? wanted === true : wanted === false)) out.push({ sels: head.split(',').map((x) => x.trim()), body });
      i = j;
    }
  };
  walk(css, false);
  return out;
}
function rule(css, selector, { inside = null } = {}) {
  const out = {};
  let found = 0;
  for (const r of rules(css, inside)) {
    if (!r.sels.includes(selector)) continue;
    found++;
    for (const d of r.body.split(';')) {
      const i = d.indexOf(':');
      if (i > 0) out[d.slice(0, i).trim()] = d.slice(i + 1).trim();
    }
  }
  assert.ok(found > 0, `a rule for ${selector} exists${inside ? ` inside ${inside}` : ''}`);
  return out;
}
const squash = (v) => v.replace(/\s+/g, ' ');

test('column: the background is the white surface, not the beige sunken one', () => {
  const col = rule(source, COLUMN);
  assert.equal(col.background, 'var(--elevation-surface)');
});

test('column: a 1px edge in the same colour as the cards, so a white column shows on a white page', () => {
  const col = rule(source, COLUMN);
  assert.equal(squash(col.border), 'var(--border-width) solid var(--color-border)');
  const card = rule(source, '.pp-pipeline__card');
  assert.equal(squash(card.border), squash(col.border), 'column and card use the same edge');
  assert.match(shape, /--border-width:\s*1px\s*;/);
});

test('column: the other column rules are as they were (padding, radius, snap, transition)', () => {
  const col = rule(source, COLUMN);
  assert.equal(col.padding, 'var(--space-150)');
  assert.equal(col['border-radius'], 'var(--radius-large)');
  assert.equal(col['scroll-snap-align'], 'start');
  assert.match(col.transition, /border-color[\s\S]*background-color/);
});

test('column: only tokens, no raw colour, and the beige token is not used by the Board columns any more', () => {
  const col = rule(source, COLUMN);
  for (const [k, v] of Object.entries(col)) assert.doesNotMatch(v, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/, `${k} has a raw colour`);
  assert.doesNotMatch(col.background + col.border, /sunken/);
});

test('drop target: still the selected edge and wash, and still after the column rule so it wins', () => {
  const drop = rule(source, DROP);
  assert.equal(drop['border-color'], 'var(--color-border-selected)');
  assert.equal(drop.background, 'var(--color-background-selected)');
  assert.ok(source.indexOf(DROP) > source.indexOf(COLUMN + ' {'), 'drop target comes later than the column rule');
});

test('phone: below 480px the column has no background and no border (a plain list), as before', () => {
  const phone = rule(source, COLUMN, { inside: '@container (max-width: 479px)' });
  assert.equal(phone.background, 'none');
  assert.equal(phone.border, '0');
  assert.equal(phone.padding, '0');
  assert.equal(phone.display, 'none');
});

test('cards inside: still the raised white surface with the 1px edge', () => {
  const card = rule(source, '.pp-pipeline__card');
  assert.equal(card.background, 'var(--elevation-surface-raised)');
  assert.equal(squash(card.border), 'var(--border-width) solid var(--color-border)');
});

test('tokens: the light page and column are both white; the sunken beige token itself is unchanged', () => {
  const light = colors.split('[data-theme="dark"]')[0];
  assert.match(light, /--elevation-surface:\s*#ffffff\s*;/);
  assert.match(light, /--elevation-surface-sunken:\s*#f3eee5\s*;/);
});

test('dark theme: the column follows the tokens, page colour with a visible edge (accepted, NH-402 D-402.3)', () => {
  const dark = colors.split('[data-theme="dark"]')[1].split('@media')[0];
  assert.match(dark, /--elevation-surface:\s*#110e29\s*;/);
  assert.match(dark, /--color-border:\s*#352f63\s*;/);
  assert.notEqual(dark.match(/--elevation-surface:\s*(#\w+)/)[1], dark.match(/--color-border:\s*(#\w+)/)[1], 'the edge differs from the column');
  const auto = colors.split('@media (prefers-color-scheme: dark)')[1];
  assert.match(auto, /--elevation-surface:\s*#110e29\s*;/);
  assert.match(auto, /--color-border:\s*#352f63\s*;/);
});

test('built bundle: project/components.css carries the same column rule as the source (rebuilt)', () => {
  const col = rule(built, COLUMN);
  assert.equal(col.background, 'var(--elevation-surface)');
  assert.equal(squash(col.border), 'var(--border-width) solid var(--color-border)');
  const phone = rule(built, COLUMN, { inside: '@container (max-width: 479px)' });
  assert.equal(phone.background, 'none');
  assert.equal(phone.border, '0');
});

test('public site: the Board mock on the site keeps its beige columns (a different class, NH-402 D-402.3)', () => {
  const site = rule(read('site.css'), '.pp-site-board__col');
  assert.match(site.background, /elevation-surface-sunken/);
});

test('spec: pipeline-board.md says the column is white with a 1px edge and the phone list has neither', () => {
  assert.match(spec, /^[^\n]*\bcolumn\b[^\n]*\bwhite\b[^\n]*\b1px\b[^\n]*$/im, 'one line names the column, white and the 1px edge');
  assert.match(spec, /^[^\n]*\bphone\b[^\n]*\b(no|without)\b[^\n]*\b(background|edge|border)\b[^\n]*$/im, 'one line says the phone list has no background or edge');
});
