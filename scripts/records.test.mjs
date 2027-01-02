// Pages about one person (NH-591): the second looks are in the bundle, documented and shown,
// the record screens hold no boxes, and the stages and hidden values say their state in words.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';

const read = (p) => readFileSync(new URL(`../project/${p}`, import.meta.url), 'utf8');
const built = read('components.css');
const doc = (html) => parseHTML(`<!doctype html><html><body>${html}</body></html>`).document;
const kit = doc(read('ui_kits/record-pages.html'));
const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();
const screen = (name) => kit.querySelector(`section[data-screen="${name}"]`);

const PARTS = [
  ['pp-page-header--record', 'navigation/page-header'], ['pp-progress-tracker--line', 'status/progress-tracker'], ['pp-section-card--line', 'records/section-card'],
  ['pp-scorecard--lines', 'records/evaluation-score'], ['pp-dated-history--lines', 'records/dated-history'], ['pp-file-upload--line', 'forms/file-upload'], ['pp-file--line', 'forms/file-upload'],
  ['pp-repeat-group--lines', 'forms/repeat-group'], ['pp-section-message--line', 'messages/section-message'], ['pp-lines--days', 'data/lines'], ['pp-tabs--lines', 'navigation/tabs'],
];
for (const [cls, page] of PARTS) test(`${cls} is built, documented and shown`, () => {
  assert.match(built, new RegExp(`\\.${cls}(?![\\w-])`), 'in components.css');
  assert.match(read(`components/${page}.md`), new RegExp(`${cls}(?![\\w-])`), 'in its doc page');
  assert.ok(kit.querySelector(`.${cls}`), 'in the kit screens');
});

test('record screens: no boxes or pills, at most one filled button', () => {
  const screens = [...kit.querySelectorAll('section[data-screen]')];
  assert.ok(screens.length >= 20);
  for (const s of screens) {
    const name = s.getAttribute('data-screen');
    assert.equal(s.querySelectorAll('table, .pp-stat, .pp-badge, .pp-tag, .pp-bar-chart').length, 0, name);
    for (const c of s.querySelectorAll('.pp-card')) assert.ok(c.classList.contains('pp-section-card--line'), `${name}: a card`);
    for (const l of s.querySelectorAll('.pp-lozenge')) assert.ok(l.closest('.pp-dated-history--lines'), `${name}: a lozenge`);
    for (const m of s.querySelectorAll('.pp-section-message')) assert.ok(m.classList.contains('pp-section-message--line'), name);
    assert.ok(s.querySelectorAll('.pp-button--primary').length <= 1, `${name}: filled buttons`);
  }
});

test('stages say where the person is, and mark nothing for someone not hired', () => {
  const states = (name) => [...screen(name).querySelectorAll('.pp-progress-tracker__step')].map((s) => (s.className.match(/__step--(\w+)/) ?? [, 'none'])[1]);
  assert.deepEqual(states('One candidate'), ['done', 'done', 'current', 'none', 'none']);
  assert.deepEqual(states('A candidate who was not hired'), ['none', 'none', 'none', 'none', 'none']);
  assert.deepEqual(states('A finished onboarding'), ['done', 'done', 'done', 'done']);
  assert.equal(screen('A candidate who was not hired').querySelectorAll('[aria-current="step"], .pp-progress-tracker__state').length, 0);
  assert.match(words(screen('A finished onboarding').querySelector('.pp-progress-tracker__meta')), /^Done \d/);
  for (const s of kit.querySelectorAll('.pp-progress-tracker__step--current')) { assert.equal(s.getAttribute('aria-current'), 'step'); assert.ok(words(s).startsWith('Current step: ')); }
});

test('a hidden value is shown hidden, revealed and failed', () => {
  assert.ok(kit.querySelector('.pp-masked--revealed .pp-masked__notice[role="status"]'));
  assert.match(words(kit.querySelector('.pp-masked--revealed')), /Hide ?Shown to you, .+ Hides again in 2 minutes\./);
  assert.match(words(kit.querySelector('.pp-masked__notice--error[role="alert"]')), /stays hidden/);
});

test('a section with Edit names what it edits', () => {
  const edits = [...screen('Personal details').querySelectorAll('.pp-section-card--line .pp-card__aside button')];
  assert.deepEqual(edits.map((b) => b.getAttribute('aria-label')), ['Edit contact', 'Edit emergency contacts']);
});

test('every loading screen says what is loading', () => {
  for (const file of ['record-pages', 'stage-pages', 'list-pages']) {
    const busy = [...doc(read(`ui_kits/${file}.html`)).querySelectorAll('[aria-busy="true"]')].filter((b) => b.querySelector('.pp-skeleton'));
    assert.ok(busy.length >= 1, file);
    for (const b of busy) assert.match(words(b.querySelector('.pp-visually-hidden')), /^Loading /, file);
  }
});
