// Top bar (NH-572): the top bar, computer row.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';
import { wcagContrast } from 'culori';
import { resolvedThemes } from './build-tokens.mjs';

const read = (p) => readFileSync(new URL(`../project/components/navigation/${p}`, import.meta.url), 'utf8');
const css = read('top-bar.css').replace(/\/\*[\s\S]*?\*\//g, '');
const doc = parseHTML(`<body>${read('top-bar.examples.html')}</body>`).document;
const bars = [...doc.querySelectorAll('.pp-top-bar')];
const rule = (selector) => { const i = css.indexOf(`${selector} {`); assert.ok(i >= 0, `no rule for ${selector}`); return css.slice(i, css.indexOf('}', i)); };

test('each bar has one navigation named "Main", as the side menu does, and any other has its own name', () => {
  assert.match(read('app-shell.examples.html'), /class="pp-side-navigation[^>]*aria-label="Main"/);
  assert.ok(bars.length > 0);
  for (const b of bars) {
    const names = [...b.querySelectorAll('nav')].map((n) => n.getAttribute('aria-label'));
    assert.equal(names.filter((n) => n === 'Main').length, 1);
    assert.ok(names.every(Boolean) && new Set(names).size === names.length);
  }
});

test('every bar is a row and then a band, which holds links in a navigation or plain text', () => {
  for (const b of bars) {
    assert.deepEqual([...b.children].slice(1).map((c) => c.getAttribute('class')), ['pp-top-bar__row', 'pp-top-bar__band']);
    const band = b.querySelector('.pp-top-bar__band');
    assert.deepEqual([...band.querySelectorAll('a')].filter((a) => !a.closest('nav')), []);
    assert.equal(band.querySelector('h1, h2, h3'), null);
  }
  assert.ok(doc.querySelector('.pp-top-bar__places [aria-current="page"]'));
  assert.ok(doc.querySelector('.pp-top-bar__page'));
});

test('the skip link comes first', () => {
  for (const b of bars) assert.equal(b.firstElementChild.getAttribute('class'), 'pp-top-bar__skip');
});

test('words have no icons, and hold their bold width', () => {
  for (const b of bars) for (const a of b.querySelectorAll('a.pp-top-bar__item')) {
    assert.equal(a.querySelector('[data-lucide]'), null);
    const w = a.querySelector('.pp-top-bar__word');
    assert.equal(w.getAttribute('data-word'), w.textContent);
  }
  assert.match(rule('.pp-top-bar__word::after'), /content: attr\(data-word\).*visibility: hidden.*font-weight: var\(--font-weight-bold\)/);
});

test('a link with a number is named "{full name} N waiting", as in the side menu, and zero is never shown', () => {
  let seen = 0;
  for (const c of doc.querySelectorAll('.pp-top-bar__count')) {
    seen += 1;
    assert.notEqual(c.textContent, '0');
    const link = c.closest('a');
    if (!link) continue;
    const word = link.querySelector('.pp-top-bar__word').textContent;
    assert.match(link.getAttribute('aria-label'), new RegExp(`^${word}( [a-z ]+)? ${c.textContent} waiting$`));
  }
  assert.ok(seen > 0);
});

test('search can be a button, with the words and number in its name', () => {
  const b = doc.querySelector('button.pp-top-bar__search');
  assert.equal(b.getAttribute('aria-label'), `${b.querySelector('.pp-top-bar__search-label').textContent}, ${b.querySelector('.pp-top-bar__count').textContent} waiting`);
  assert.equal(b.getAttribute('aria-haspopup'), 'dialog');
});

test('at most one word is current in each navigation', () => {
  for (const n of doc.querySelectorAll('.pp-top-bar nav')) assert.ok(n.querySelectorAll('.pp-top-bar__item[aria-current]').length <= 1);
});

test('More is the last word, a button over plain links', () => {
  for (const b of bars) assert.ok(b.querySelector('.pp-top-bar__list').lastElementChild.querySelector('button.pp-top-bar__more[aria-expanded]'));
  assert.equal(doc.querySelector('.pp-top-bar [role="menu"], .pp-top-bar [role="menuitem"]'), null);
});

test('the company colour is on the line only; numbers stay violet', () => {
  assert.match(rule('.pp-top-bar__item[aria-current]:not([aria-current="false"])'), /border-bottom-color: var\(--_line, var\(--color-text-brand\)\)/);
  assert.doesNotMatch(css, /--_company-header/);
  assert.match(rule('.pp-top-bar__count'), /color: var\(--color-text-accent-violet\)/);
});

test('in the App shell the bar spans the top row', () => {
  assert.match(css, /grid-template-areas: "banner banner" "top top" "sidebar main"/);
});

test('numbers reach 4.5:1 on the bar in both themes', () => {
  for (const [theme, T] of Object.entries(resolvedThemes())) {
    const r = wcagContrast(T['color.text.accent.violet'], T['elevation.surface.raised']);
    assert.ok(r >= 4.5, `${theme}: ${r.toFixed(2)}:1`);
  }
});

test('no phone rows, overflow measuring or hide on scroll in this piece', () => {
  assert.doesNotMatch(css, /overflow-x|IntersectionObserver|position: fixed/);
});
