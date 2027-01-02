// Lists made of lines (NH-575): the parts are in the bundle, the second looks leave the old looks alone,
// every mark has its icon and a word, and the kit screens hold no boxes.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';
import { wcagContrast } from 'culori';

const read = (p) => readFileSync(new URL(`../project/${p}`, import.meta.url), 'utf8');
const built = read('components.css');
const kit = parseHTML(`<!doctype html><html><body>${read('ui_kits/list-pages.html')}</body></html>`).document;
const examples = (p) => parseHTML(`<!doctype html><html><body>${read(`components/${p}.examples.html`)}</body></html>`).document;
const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();

// [class, its doc page and examples]
const PARTS = [
  ['pp-words', 'navigation/words'], ['pp-mark', 'status/mark'], ['pp-lines', 'data/lines'], ['pp-lines--second', 'data/lines'], ['pp-line', 'data/lines'],
  ['pp-line--task', 'data/lines'], ['pp-tools', 'data/lines'], ['pp-page-header--lines', 'navigation/page-header'], ['pp-dl--lines', 'data/description-list'],
  ['pp-search--line', 'forms/search'], ['pp-select--plain', 'forms/select'], ['pp-pagination--line', 'navigation/pagination'],
  ['pp-empty-state--line', 'messages/empty-state'], ['pp-empty-state--failed', 'messages/empty-state'],
];
for (const [cls, page] of PARTS) test(`${cls} is built, documented and shown`, () => {
  assert.match(built, new RegExp(`\\.${cls}(?![\\w-])`), 'in components.css');
  assert.match(read(`components/${page}.md`), new RegExp(`${cls}(?![\\w-])`), 'in its doc page');
  assert.ok(examples(page).querySelector(`.${cls}`) || kit.querySelector(`.${cls}`), 'in an example or a kit screen');
});

const ICONS = { late: 'clock-alert', soon: 'clock', wrong: 'octagon-alert', notice: 'door-open' };
test('every mark has the icon of its meaning and a word', () => {
  const seen = new Set();
  for (const doc of [kit, examples('status/mark'), examples('data/lines')]) for (const m of doc.querySelectorAll('.pp-mark')) {
    const tone = Object.keys(ICONS).find((t) => m.classList.contains(`pp-mark--${t}`));
    seen.add(tone ?? 'plain');
    assert.equal(m.querySelector('[data-lucide]')?.getAttribute('data-lucide'), tone ? ICONS[tone] : 'lock');
    assert.ok(words(m), 'a mark says it in words');
  }
  assert.deepEqual([...seen].sort(), ['late', 'notice', 'plain', 'soon', 'wrong']);
});

test('list screens: no boxes, at most one filled button, none while paused', () => {
  const screens = [...kit.querySelectorAll('section[data-screen]')];
  assert.ok(screens.length >= 18);
  for (const s of screens) {
    const name = s.getAttribute('data-screen');
    for (const box of ['table', '.pp-card', '.pp-stat', '.pp-lozenge', '.pp-tag', '.pp-bar-chart', '.pp-section-message']) assert.equal(s.querySelectorAll(box).length, 0, `${name}: ${box}`);
    const filled = s.querySelectorAll('.pp-button--primary').length;
    assert.ok(name.startsWith('Company paused') ? filled === 0 : filled <= 1, `${name}: ${filled} filled buttons`);
  }
});

test('each line has at most one link that opens it, each row of words has one open', () => {
  for (const doc of [kit, examples('data/lines')]) for (const l of doc.querySelectorAll('.pp-line')) {
    const own = [...l.querySelectorAll('.pp-line__open')].filter((o) => o.closest('.pp-line') === l);
    assert.ok(own.length <= 1);
    if (l.classList.contains('pp-line--task')) assert.equal(own.length, 0, 'a waiting line opens nothing itself');
  }
  for (const doc of [kit, examples('navigation/words')]) for (const w of doc.querySelectorAll('.pp-words')) {
    assert.equal(w.querySelectorAll('[aria-pressed="true"]').length, 1);
    for (const t of w.querySelectorAll('.pp-words__text')) assert.equal(t.getAttribute('data-word'), words(t), 'the held width is the word itself');
  }
});

test('every choice and search keeps a spoken name', () => {
  for (const s of kit.querySelectorAll('.pp-select--plain > select')) assert.ok(s.getAttribute('aria-label'));
  for (const i of kit.querySelectorAll('.pp-search--line input')) assert.ok(words(kit.querySelector(`label[for="${i.id}"]`)));
});

test('marks and quiet text read on the page ground, light and dark', () => {
  const css = read('tokens/colors.css');
  const themes = [css.slice(0, css.indexOf('--color-text:', css.indexOf('--color-text:') + 1)), css.slice(css.indexOf('--color-text:', css.indexOf('--color-text:') + 1))];
  for (const t of themes) {
    const v = (n) => t.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`))[1];
    for (const fg of ['color-text', 'color-text-subtle', 'color-text-warning', 'color-text-danger', 'color-link']) assert.ok(wcagContrast(v(fg), v('elevation-surface')) >= 4.5, fg);
  }
});

test('the dot between facts has a space on both sides', () => {
  // CSS drops the one space straight after the code, so the second space is the one people see
  assert.ok(built.includes(String.raw`content: " \0000b7  "`));
});

test('the end of a line keeps its padding inside its width, so a time in front does not push a phone page wider', () => {
  assert.match(built, /\.pp-line__end \{ box-sizing: border-box;/);
});

test('a long name in the words of a group or under the title does not push a phone page wider, and stacked buttons keep the Tab order', () => {
  assert.match(built, /\.pp-lines__text \{[^}]*overflow-wrap: anywhere;/);
  assert.match(built, /\.pp-page-header--lines \.pp-page-header__description \{[^}]*overflow-wrap: anywhere;/);
  assert.ok(built.includes('.pp-lines__text .pp-button-group--stack-phone { flex-direction: column; }'));
});
