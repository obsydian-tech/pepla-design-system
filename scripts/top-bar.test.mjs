// Top bar (NH-572, NH-574): the computer row, the phone rows and the hidden state.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';
import { wcagContrast } from 'culori';
import { resolvedThemes } from './build-tokens.mjs';

const read = (p) => readFileSync(new URL(`../project/components/navigation/${p}`, import.meta.url), 'utf8');
const css_ = (p) => read(p).replace(/\/\*[\s\S]*?\*\//g, '');
const css = css_('top-bar.css');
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

const isPhone = (b) => b.classList.contains('pp-top-bar--phone');

test('on a computer More is the last word, a button over plain links; a phone has no More', () => {
  for (const b of bars) {
    const last = b.querySelector('.pp-top-bar__list').lastElementChild;
    if (isPhone(b)) assert.equal(b.querySelector('.pp-top-bar__more'), null);
    else assert.ok(last.querySelector('button.pp-top-bar__more[aria-expanded]'));
  }
  assert.equal(doc.querySelector('.pp-top-bar [role="menu"], .pp-top-bar [role="menuitem"]'), null);
});

test('More open: one thing is the open page, the group in More is marked and shows its number', () => {
  const section = doc.querySelector('section[data-example^="More open"]');
  assert.equal(section.querySelectorAll('[aria-current="page"]').length, 1);
  const group = section.querySelector('.pp-dropdown-menu__item[aria-current="true"]');
  const n = group.querySelector('.pp-dropdown-menu__end--count').textContent;
  assert.equal(group.getAttribute('aria-label'), `${group.firstChild.textContent} ${n} waiting`);
  const more = section.querySelector('button.pp-top-bar__more');
  assert.equal(more.getAttribute('aria-current'), 'true');
  assert.equal(more.querySelector('.pp-top-bar__count').textContent, n);
  assert.equal(more.getAttribute('aria-label'), `More ${n} waiting`);
  const menu = css_('../overlays/dropdown-menu.css');
  assert.match(menu, /\.pp-dropdown-menu__item\[aria-current="page"\], \.pp-dropdown-menu__item\[aria-current="true"\] \{/);
});

test('the company colour is a top line, a soft band tint and the word line, never a fill; numbers stay violet', () => {
  assert.match(rule('.pp-top-bar__item[aria-current]:not([aria-current="false"])'), /border-bottom-color: var\(--_line, var\(--color-text-brand\)\)/);
  assert.match(rule('.pp-top-bar::before'), /height: var\(--space-050\); background: var\(--_company-header, transparent\)/);
  assert.match(rule('.pp-top-bar__band'), /background: color-mix\(in srgb, var\(--_company-header, transparent\) 10%, transparent\)/);
  assert.equal(css.match(/--_company-header/g).length, 2);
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

// The phone rows are written twice: under 768px for the app, and under .pp-top-bar--phone for docs and previews
const rulesIn = (text) => [...text.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim().replace(/\s+/g, ' '), m[2].trim()]);
const media = css.match(/@media \(max-width: 767px\) \{\n([\s\S]*?)\n\}/)?.[1] ?? '';
const forced = read('top-bar.css').match(/\/\* forced phone \*\/\n([\s\S]*?)\/\* end forced phone \*\//)?.[1] ?? '';
const phone = (selector) => { const r = rulesIn(media).find(([s]) => s.split(', ').includes(selector)); assert.ok(r, `no phone rule for ${selector}`); return r[1]; };

test('under 768px and in the forced phone sample the rules are the same', () => {
  const a = rulesIn(media).map(([s, body]) => [s.replace(/\.pp-top-bar(?![\w-])/g, '.pp-top-bar--phone'), body]);
  assert.ok(a.length > 10);
  assert.deepEqual(rulesIn(forced.replace(/\/\*[\s\S]*?\*\//g, '')), a);
});

test('phone: two lines in the top row, each row scrolls sideways with no scroll bar drawn', () => {
  assert.match(phone('.pp-top-bar .pp-top-bar__row'), /flex-wrap: wrap;.*column-gap: var\(--space-150\)/);
  assert.match(phone('.pp-top-bar .pp-top-bar__nav'), /flex: 0 0 100%/);
  for (const row of ['.pp-top-bar .pp-top-bar__list', '.pp-top-bar .pp-top-bar__places']) {
    assert.match(phone(row), /flex-wrap: nowrap;.*overflow-x: auto;.*scrollbar-width: none/);
    assert.match(phone(`${row}::-webkit-scrollbar`), /display: none/);
  }
});

test('phone: everything that is tapped has 44px, and the logo keeps its 36px box', () => {
  for (const s of ['.pp-top-bar .pp-top-bar__item', '.pp-top-bar .pp-top-bar__account', '.pp-top-bar .pp-top-bar__end .pp-top-bar__search', '.pp-top-bar .pp-top-bar__brand']) assert.match(phone(s), /min-height: var\(--size-touch-target\)/);
  assert.match(phone('.pp-top-bar .pp-top-bar__brand > a::after'), /height: var\(--size-touch-target\)/);
  assert.doesNotMatch(css, /\.pp-company-logo[^{]*\{[^}]*(?<!-)height:/);
});

test('phone: the hidden state is an attribute, it leaves the band and its line, and a computer never hides', () => {
  assert.match(phone('.pp-top-bar[data-row-hidden="true"]'), /transform: translateY\(calc\(-100% \+ var\(--size-touch-target\) \+ var\(--border-width\)\)\)/);
  assert.match(phone('.pp-top-bar'), /transition: transform var\(--motion-duration-medium\) var\(--motion-easing-standard\)/);
  assert.doesNotMatch(css.replace(media, '').replace(/[^{}]*--phone[^{}]*\{[^}]*\}/g, '').replace(/[^{}]*--inline[^{}]*\{[^}]*\}/g, ''), /data-row-hidden/);
});

test('from 768px up the words are one line with no max-width: the page measures', () => {
  assert.match(rule('.pp-top-bar__list'), /flex-wrap: nowrap/);
  for (const [s, body] of rulesIn(css.replace(media, ''))) if (/__list/.test(s)) assert.doesNotMatch(body, /max-width: calc/, s);
});

test('the phone samples are drawn in the order they are seen', () => {
  const phones = bars.filter(isPhone);
  assert.equal(phones.length, 3);
  for (const b of phones) {
    const row = b.querySelector('.pp-top-bar__row');
    assert.deepEqual([...row.children].map((c) => c.getAttribute('class')), ['pp-top-bar__brand', 'pp-top-bar__end', 'pp-top-bar__nav']);
    assert.ok(row.querySelector('.pp-top-bar__end > button.pp-top-bar__search + button.pp-top-bar__account'));
    assert.equal(b.querySelector('.pp-top-bar__list').lastElementChild.textContent.trim(), 'Settings');
  }
  const chats = doc.querySelectorAll('.pp-top-bar__chats');
  assert.equal(chats.length, 1);
  assert.equal(chats[0].parentElement.getAttribute('class'), 'pp-top-bar__band');
  assert.equal(chats[0].getAttribute('aria-controls'), 'pp-side-navigation');
  assert.ok(chats[0].hasAttribute('aria-expanded'));
  assert.ok(doc.querySelector('.pp-top-bar--phone[data-row-hidden="true"]'));
});

test('the bar height on a phone is one value, and only the app frame sets the scroll padding', () => {
  const shell = css_('app-shell.css');
  assert.match(shell, /html:has\(\.pp-app-shell:not\(\.pp-app-shell--inline\) > \.pp-top-bar:not\(\.pp-top-bar--inline\)\) \{ --_top-bar-height: calc\(3 \* var\(--size-touch-target\) \+ 2 \* var\(--border-width\)\); scroll-padding-top: var\(--_top-bar-height\); \}/);
});
