// Stages side by side and the side part (NH-576): built, documented, shown, and no boxes on the screens.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';

const read = (p) => readFileSync(new URL(`../project/${p}`, import.meta.url), 'utf8');
const built = read('components.css');
const kit = parseHTML(`<!doctype html><html><body>${read('ui_kits/stage-pages.html')}</body></html>`).document;

const PARTS = {
  'records/pipeline-board': ['pp-pipeline--lines', 'pp-pipeline__move', 'pp-pipeline__more', 'pp-pipeline__card-note', 'pp-pipeline__alert-wide', 'pp-pipeline__alert-narrow'],
  'layout/side-part': ['pp-side', 'pp-side__grid', 'pp-side__main', 'pp-side__aside', 'pp-side__section', 'pp-side__heading'],
};
for (const [page, classes] of Object.entries(PARTS)) for (const cls of classes) test(`${cls} is built, documented and shown`, () => {
  assert.match(built, new RegExp(`\\.${cls}(?![\\w-])`), 'in components.css');
  assert.ok(read(`components/${page}.md`).includes(cls.replace(/^pp-pipeline(?=__)/, '')), 'in its doc page');
  assert.ok(kit.querySelector(`.${cls}`), 'on a kit screen');
});

test('the screens hold no boxes and at most one filled button', () => {
  const screens = [...kit.querySelectorAll('section[data-screen]')];
  assert.equal(screens.length, 7); // five screens and the two loading screens (NH-591)
  for (const s of screens) {
    const name = s.getAttribute('data-screen');
    for (const box of ['table', '.pp-card', '.pp-stat', '.pp-lozenge', '.pp-tag', '.pp-avatar', '.pp-section-card', '.pp-pipeline__handle']) assert.equal(s.querySelectorAll(box).length, 0, `${name}: ${box}`);
    assert.ok(s.querySelectorAll('.pp-button--primary').length <= 1, `${name}: filled buttons`);
  }
});

test('over time and due soon differ in icon and say it in words; Move names the person', () => {
  const icon = (t) => new Set([...kit.querySelectorAll(`.pp-mark--${t}`)].map((m) => m.querySelector('[data-lucide]').getAttribute('data-lucide')));
  assert.deepEqual([...icon('late')], ['clock-alert']);
  assert.deepEqual([...icon('soon')], ['clock']);
  for (const m of kit.querySelectorAll('.pp-mark')) assert.ok(m.textContent.trim());
  for (const b of kit.querySelectorAll('.pp-pipeline__move')) assert.match(b.getAttribute('aria-label'), /^Move \S+/);
});

test('one board has five stages and one has four, each with one current', () => {
  const counts = new Set();
  for (const b of kit.querySelectorAll('.pp-pipeline__board')) {
    if (b.closest('[aria-busy="true"]')) continue; // loading: no stage is known yet
    counts.add(b.querySelectorAll('.pp-pipeline__column').length);
    assert.equal(b.querySelectorAll('.pp-pipeline__column--current').length, 1);
  }
  assert.deepEqual([...counts].sort(), [4, 5]);
});

test('the board in lines holds its hidden words while it scrolls, so the page beside it does not get wider', () => {
  assert.match(built, /\.pp-pipeline--lines \.pp-pipeline__board \{ position: relative;/);
});
