// NH-609 step A: parts for the plain sign-in page (ink button, lines for fields, message without a box, ticks,
// code, progress), the written rules that change with them, and proof that no old rule moved.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseHTML } from 'linkedom';
import { wcagContrast } from 'culori';
import { resolvedThemes } from './build-tokens.mjs';

const P = fileURLToPath(new URL('../project/', import.meta.url));
const read = (p) => readFileSync(join(P, p), 'utf8');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const doc = (html) => parseHTML(`<!doctype html><html><body>${html}</body></html>`).document;
const words = (el) => el.textContent.replace(/\s+/g, ' ').trim();
const built = read('components.css');
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const has = (text, cls) => new RegExp(`(?<![\\w-])\\.?${cls}(?![\\w-])`).test(text);

// ---- section 1: every part, where it lives (class, doc page and example file under components/)
const PARTS = [
  ['pp-sign-in--plain', 'navigation/sign-in-page'], ['pp-sign-in__sheet', 'navigation/sign-in-page'], ['pp-sign-in__who', 'navigation/sign-in-page'],
  ['pp-sign-in__who-name', 'navigation/sign-in-page'], ['pp-sign-in__who-name--empty', 'navigation/sign-in-page'], ['pp-sign-in__naleko', 'navigation/sign-in-page'],
  ['pp-sign-in__columns', 'navigation/sign-in-page'], ['pp-sign-in__form', 'navigation/sign-in-page'], ['pp-sign-in__links', 'navigation/sign-in-page'],
  ['pp-sign-in__steps', 'navigation/sign-in-page'], ['pp-sign-in__step', 'navigation/sign-in-page'], ['pp-sign-in__step--done', 'navigation/sign-in-page'],
  ['pp-sign-in__step--current', 'navigation/sign-in-page'], ['pp-sign-in__step-state', 'navigation/sign-in-page'], ['pp-sign-in__step-long', 'navigation/sign-in-page'],
  ['pp-sign-in__step-short', 'navigation/sign-in-page'],
  ['pp-button--ink', 'actions/button'], ['pp-section-message--plain', 'messages/section-message'],
  ['pp-text-field--line', 'forms/text-field'], ['pp-text-field--code', 'forms/text-field'], ['pp-text-field__action--word', 'forms/text-field'],
  ['pp-select--line', 'forms/select'], ['pp-password--words', 'forms/password'], ['pp-password-rules', 'forms/password'],
  ['pp-password-rules__item', 'forms/password'], ['pp-password-rules__item--met', 'forms/password'],
];
const NEW = new RegExp(`\\.(?:${PARTS.map(([c]) => c).join('|')})(?![\\w-])`);

for (const [cls, page] of PARTS) test(`row 1: ${cls} is built, documented and shown`, () => {
  assert.ok(has(stripComments(built), cls), 'in components.css');
  assert.ok(has(read(`components/${page}.md`), cls), `in ${page}.md`);
  assert.ok(has(read(`components/${page}.examples.html`), cls), `in an example of ${page}`);
});

test('row 1: sign-in-page.md is wide, has a Plain look section, and every page names its classes in the front matter', () => {
  const md = read('components/navigation/sign-in-page.md');
  assert.match(md.split('\n---\n')[0], /^wide: true$/m);
  assert.match(md, /^## Plain look$/m);
  for (const [cls, page] of PARTS) {
    const classes = read(`components/${page}.md`).split('\n---\n')[0].match(/^classes: (.*)$/m)[1].split(',').map((s) => s.trim());
    assert.ok(classes.includes(cls), `${page}.md front matter names ${cls}`);
  }
  assert.match(read('components/actions/button.md'), /only on the plain Sign-in page/);
});

test('the code spacing is a token', () => {
  assert.match(read('../tokens/foundations.mjs'), /'size\.tracking\.code': '0\.3em'/);
  assert.match(read('tokens/spacing.css'), /--size-tracking-code: 0\.3em;/);
  assert.match(stripComments(built), /\.pp-text-field--code[^{]*\{[^}]*letter-spacing: var\(--size-tracking-code\)/);
});

// ---- row 2: the old CSS is byte for byte the same; only new classes are added after it
const SIX = {
  'navigation/sign-in-page.css': [2021, 'ca1c3313866b56b7809d38317a1e376e55673f9e26eed0773463baf7f5e49374'],
  'forms/text-field.css': [5829, 'f0a8f420e57aa6f81757f4be05c6f1576e7bd161e9667e6829c5b0f9f4f11270'],
  'forms/select.css': [6926, '972a8d33ade84add9567095a703b344856eca93ce897597a4aa16653398cbf46'],
  'forms/password.css': [2594, 'c686beab17cb07ae63e8d2ec56376c781e2197cecae04b51fc765a0acf7dadca'],
  'messages/section-message.css': [2431, 'b20f715587b39f04429101053ab36402a7f3b66ba9d88ee5f5eb7eaffde1d0f9'],
  'actions/button.css': [5109, '21cfcf39744a2795410e6218bbf3aac5cb115c747b105442ba41421dd6cc9dda'],
};
const HASHES = {
  'actions/link.css': '505365823243c87ba9a28aa61faac350c6a38edadf02a42c1984cf9c1afba1ba',
  'forms/checkbox.css': '7bfbfd8f9b374ff36d3b18dc9ba149406aa121fad9efabbc4a1a600613d31390',
  'core/company-logo.css': 'f2bd4255a67ef895f7f939da8b062b3c23519e78e5d6e130a7b7a90b01567a6b',
};
const tailOf = (f) => Buffer.from(read(`components/${f}`)).subarray(SIX[f][0]).toString('utf8');

// the selectors of every rule (also inside @media and @container), without at-rule preludes
function selectorsOf(css) {
  const out = []; let start = 0;
  const text = stripComments(css);
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '{') { const pre = text.slice(start, i).trim(); if (pre && !pre.startsWith('@')) out.push(pre); start = i + 1; }
    else if (c === '}' || c === ';') start = i + 1;
  }
  return out;
}
const splitList = (sel) => { const parts = []; let d = 0, cur = ''; for (const ch of sel) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { parts.push(cur.trim()); cur = ''; } else cur += ch; } parts.push(cur.trim()); return parts; };

for (const f of Object.keys(SIX)) {
  test(`row 2: ${f} starts with its old bytes, and every rule after them holds a new class`, () => {
    const buf = Buffer.from(read(`components/${f}`));
    const hash = createHash('sha256').update(buf.subarray(0, SIX[f][0])).digest('hex');
    assert.equal(hash, SIX[f][1], `${f}: an old rule changed. New rules go at the END of the file. A later card that means to change an old look moves this number in its own child lock.`);
    const tail = tailOf(f);
    assert.ok(tail.trim().length > 0, 'new rules follow the old ones');
    for (const sel of selectorsOf(tail)) for (const one of splitList(sel)) assert.match(one, NEW, `${f}: the selector ${one} holds no new class, so it could reach an old page`);
  });
}

test('row 2: link.css, checkbox.css and company-logo.css are not edited at all', () => {
  for (const f of Object.keys(HASHES)) {
    const h = createHash('sha256').update(read(`components/${f}`)).digest('hex');
    assert.equal(h, HASHES[f], `${f} must stay byte for byte`);
  }
});

// ---- rows 3 and 11
const allMarkup = () => [
  ...walk(join(P, 'components')).filter((f) => f.endsWith('.examples.html')),
  ...walk(join(P, 'ui_kits')).filter((f) => f.endsWith('.html')),
].map((f) => [f, doc(readFileSync(f, 'utf8'))]);
const examples = (page) => doc(read(`components/${page}.examples.html`));
const newClassIn = (el) => [...el.querySelectorAll('[class]'), el].some((n) => [...(n.classList ?? [])].some((c) => PARTS.some(([p]) => p === c)));

test('row 3: the feedback pages and the old Sign in and Link expired examples take no new class', () => {
  assert.equal(newClassIn(doc(read('ui_kits/recruitment.html'))), false, 'recruitment.html');
  const ex = examples('navigation/sign-in-page');
  for (const name of ['Sign in', 'Link expired']) {
    const s = ex.querySelector(`section[data-example="${name}"]`);
    assert.ok(s, name);
    assert.equal(newClassIn(s), false, name);
  }
});

test('row 11: no animation, transition or keyframes in any rule added after the old bytes', () => {
  for (const f of Object.keys(SIX)) assert.doesNotMatch(stripComments(tailOf(f)), /animation|transition|@keyframes/, f);
});

// ---- row 5: the ink button
const themes = resolvedThemes();
test('row 5: pp-button--ink reads the three neutral-bold tokens and no brand token', () => {
  const tail = stripComments(tailOf('actions/button.css'));
  const rules = [...tail.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((m) => /pp-button--ink/.test(m[1]));
  assert.ok(rules.length > 0);
  const body = rules.map((m) => m[2]).join(' ');
  for (const t of ['--color-background-neutral-bold', '--color-background-neutral-bold-hovered', '--color-background-neutral-bold-pressed', '--color-text-inverse']) assert.ok(body.includes(`var(${t})`), t);
  assert.doesNotMatch(body, /brand/);
});

test('row 5: ink is never without --primary and never outside pp-sign-in--plain, in every kit and example', () => {
  let n = 0;
  for (const [f, d] of allMarkup()) for (const b of d.querySelectorAll('.pp-button--ink')) {
    n++;
    assert.ok(b.classList.contains('pp-button--primary'), `${f}: ink without primary`);
    assert.ok(b.closest('.pp-sign-in--plain'), `${f}: ink outside pp-sign-in--plain`);
  }
  assert.ok(n > 0);
});

for (const [theme, T] of Object.entries(themes)) test(`row 5: the ticked box (icon.inverse on neutral.bold) reaches 3:1, ${theme}`, () => {
  const r = wcagContrast(T['color.icon.inverse'], T['color.background.neutral.bold']);
  assert.ok(r >= 3, `${r.toFixed(2)}:1`);
});

// ---- row 7: ticks
test('row 7: each tick says its state in words, a met one has an icon, the list is not live, one separate status line', () => {
  let lists = 0;
  for (const [f, d] of allMarkup()) for (const ul of d.querySelectorAll('.pp-password-rules')) {
    lists++;
    const items = [...ul.querySelectorAll('.pp-password-rules__item')];
    assert.ok(items.length >= 1, f);
    for (const li of items) {
      const hidden = li.querySelector('.pp-visually-hidden');
      assert.ok(hidden, `${f}: a tick without its hidden state word`);
      const met = li.classList.contains('pp-password-rules__item--met');
      assert.match(words(hidden), met ? /^Done:$/ : /^Not yet:$/, f);
      assert.equal(!!li.querySelector('[data-lucide="check"]'), met, `${f}: icon only on a met tick`);
    }
    for (let n = ul; n && n.tagName !== 'BODY'; n = n.parentElement) assert.ok(!n.hasAttribute('aria-live') && !['status', 'alert', 'log'].includes(n.getAttribute('role')), `${f}: live region around the list`);
    assert.equal(ul.querySelectorAll('[aria-live], [role="status"], [role="alert"]').length, 0, `${f}: live region in the list`);
    const field = ul.closest('.pp-field');
    assert.ok(field, f);
    const status = field.querySelectorAll('[role="status"]');
    assert.equal(status.length, 1, `${f}: exactly one status line`);
    assert.ok(status[0].classList.contains('pp-visually-hidden'), 'the status line is hidden words');
    assert.match(words(status[0]), /^\d of \d done$/);
    const input = field.querySelector('input');
    const ids = (input.getAttribute('aria-describedby') ?? '').split(/\s+/);
    assert.ok(ids.includes(ul.id), `${f}: the list is tied to the field`);
    const err = field.querySelector('.pp-field__error[id]');
    if (err) assert.ok(ids.indexOf(err.id) >= 0 && ids.indexOf(err.id) < ids.indexOf(ul.id), `${f}: the list comes after the error`);
  }
  assert.ok(lists >= 2);
});

// ---- row 8: messages
test('row 8: a plain message has an icon, and the right role for its tone', () => {
  let danger = 0, status = 0, standing = 0;
  for (const [f, d] of allMarkup()) for (const m of d.querySelectorAll('.pp-section-message--plain')) {
    assert.ok(m.querySelector('[data-lucide]'), `${f}: a message without an icon`);
    const title = m.querySelector('.pp-section-message__title');
    assert.ok(title && title.tagName === 'P', `${f}: the title is a plain paragraph`);
    assert.notEqual(m.getAttribute('role'), 'region');
    const role = m.getAttribute('role');
    if (m.classList.contains('pp-section-message--danger')) { assert.equal(role, 'alert', f); danger++; }
    else if (role === null) { assert.match(words(title), /^Already set your password\?$/, `${f}: only the standing message may have no role`); standing++; }
    else { assert.equal(role, 'status', f); status++; }
  }
  assert.ok(danger && status && standing);
});

// ---- row 9 and 10
test('row 9: the word button says Show or Hide and keeps its spoken name and aria-pressed', () => {
  let n = 0;
  for (const [f, d] of allMarkup()) for (const b of d.querySelectorAll('.pp-text-field__action--word')) {
    n++;
    const pressed = b.getAttribute('aria-pressed');
    assert.ok(b.closest('.pp-password--words'), `${f}: on a pp-password--words field`);
    assert.match(b.getAttribute('aria-label'), pressed === 'true' ? /^Hide (new )?password$/ : /^Show (new )?password$/, f);
    assert.equal(words(b), pressed === 'true' ? 'Hide' : 'Show', f);
    assert.ok(b.getAttribute('aria-controls'), f);
    assert.ok(d.getElementById(b.getAttribute('aria-controls')), `${f}: aria-controls points at the input`);
  }
  assert.ok(n >= 2);
});

test('row 10: the code is one input with the three attributes, and a line', () => {
  let n = 0;
  for (const [f, d] of allMarkup()) for (const c of d.querySelectorAll('.pp-text-field--code')) {
    n++;
    assert.equal(c.tagName, 'INPUT', `${f}: one input`);
    assert.ok(c.classList.contains('pp-text-field--line'), f);
    assert.equal(c.getAttribute('inputmode'), 'numeric');
    assert.equal(c.getAttribute('autocomplete'), 'one-time-code');
    assert.equal(c.getAttribute('maxlength'), '6');
    assert.equal(c.closest('.pp-field').querySelectorAll('input').length, 1, `${f}: never six boxes`);
  }
  assert.ok(n >= 1);
});

// ---- the look itself: what the reviewer planted
test('the plain page: two columns from 1024px, a met tick without its dash, the bottom line kept down, help at 14px', () => {
  const css = stripComments(tailOf('navigation/sign-in-page.css'));
  assert.match(css, /@container pp-sign-in \(min-width: 1024px\)/);
  assert.doesNotMatch(css, /min-width: 76\dpx/);
  assert.match(css, /\.pp-sign-in\.pp-sign-in--plain\s*\{[^}]*display: flex;[^}]*flex-direction: column/);
  assert.match(css, /\.pp-sign-in__sheet\s*\{[^}]*flex: 1 0 auto/);
  assert.match(css, /\.pp-sign-in--plain \.pp-field__help\s*\{[^}]*font: var\(--font-body\);/);
  assert.match(css, /\.pp-sign-in--plain \.pp-checkbox__input:checked:disabled/);
  assert.match(stripComments(tailOf('forms/password.css')), /\.pp-password-rules__item--met::before\s*\{[^}]*display: none/);
});

// ---- row 12: the written rules
// COPY-START
const COPY = [
  ["readme.md","3. **Violet is for actions, coral is for warmth.** Coral is","3. **Violet is for actions, coral is for warmth.** The one exception is the ink button before sign-in: those pages are not yet anyone's. Coral is"],
  ["readme.md","and the pages opened from that company's email links.","and the pages opened from that company's email links, except the pages before sign-in."],
  ["readme.md","The shared sign-in page shows Naleko People and no company colour. It replaces violet","Before sign-in (sign in, forgotten password, invite, registration) a company's colour never shows. Its name and logo may, from an invite link or from this device, and its name also as it is typed when registering. Naleko People always shows once. The colour replaces violet"],
  ["components/core/company-logo.md","- It is not shown on the shared sign-in page or the public pages.","- Before sign-in it shows only on the plain Sign-in page, when the company is known from an invite link or from this device. The name stands beside it as text, so the picture has an empty text alternative there. With no logo, the name stands alone, without the box. It is not shown on the public pages."],
  ["components/core/company-logo.md","- **Don't** show it on the shared sign-in page: that page shows Naleko People and no company.","- **Do** show it on the plain Sign-in page when the company is known. **Don't** guess a company, and **don't** show a company's colour there."],
  ["components/core/company-logo.md","shown only when there is no logo. One line in the heading font","in the header, shown only when there is no logo (on the plain Sign-in page the name always shows, as text beside the box, and wraps). One line in the heading font"],
  ["components/navigation/sign-in-page.md","It is one narrow card on the sunken background, with the logo above it.","It has two looks: one narrow card with the logo above it, and a plain page without a box."],
  ["components/navigation/sign-in-page.md","The welcome email that carries the invite link uses the same layout, so the email and the page it opens look like one step.","The emails use the card look."],
  ["components/navigation/sign-in-page.md","and at most one link or default button under it.","and, in the card look, at most one link or default button under it. In the plain look the small links stand in a row under it (`pp-sign-in__links`)."],
  ["components/navigation/sign-in-page.md","The card says the link has expired and who can send a new one; the action asks for a new link","The page says the link has expired and who can send a new one. In the card look the action asks for a new link; in the plain look a line offers \"Sign in\" to someone who already set a password"],
  ["components/navigation/sign-in-page.md","- One `h1` per page: the card title.","- One `h1` per page: the title."],
  ["components/navigation/sign-in-page.md","- The primary button is the last control in the form, so Enter submits.","- The primary button is the form's only submit button, so Enter submits. Links may follow it."],
  ["components/navigation/sign-in-page.md","1. **Panel** (`pp-sign-in__panel`)","The first look, a card, is the default and is used by the interview feedback pages. For the plain look see below.\n\n1. **Panel** (`pp-sign-in__panel`)"],
  ["components/navigation/sign-in-page.md","or an inline message above the actions when the whole attempt failed (\"That email and password do not match\")","or a message when the whole attempt failed: above the actions in the card look, above the first field in the plain look (\"Email or password is incorrect.\")"],
  ["components/navigation/sign-in-page.md","password fields use `pp-password` with a Show button.","password fields use `pp-password`: the eye in the card look, the words Show and Hide in the plain look."],
  ["components/navigation/sign-in-page.md","**Don't** add sign-up or marketing links here; the public site has those.","One plain line to registration (\"New company? Get started\") is allowed where registration is switched on. **Don't** add marketing links; the public site has those."],
  ["components/forms/password.md","with an eye button to show it.","with an eye button to show it, or the words Show and Hide on the pages before sign-in."],
  ["components/forms/password.md","32px, 44px hit area on touch, 48px on phone.","32px, 44px hit area on touch, 48px on phone. On the plain Sign-in page the button is the word Show or Hide (`pp-password--words`); its spoken name does not change."],
  ["components/forms/password.md","button labelled \"Show password\" with `eye`,","button labelled \"Show password\" with `eye`, or the word Show on the plain Sign-in page,"],
  ["components/forms/password.md","button labelled \"Hide password\" with `eye-off`,","button labelled \"Hide password\" with `eye-off`, or the word Hide on the plain Sign-in page,"],
  ["components/forms/password.md","3. **Help** (new passwords): the rule, said once:","3. **Help** (new passwords): the rule, said once, as a sentence or as ticks (`pp-password-rules`), never both. The sentence:"],
  ["components/forms/password.md","- Help states the rule once, as a fact:","- Without ticks, help states the rule once, as a fact:"],
  ["components/forms/password.md","**Don't** list symbol and capital rules that make passwords harder to remember and no safer.","**Don't** list a rule without showing whether it is met."],
  ["components/messages/section-message.md","- Use `role=\"region\"` with `aria-labelledby` pointing at the title for messages present on load.","- Use `role=\"region\"` with `aria-labelledby` pointing at the title for messages present on load. On the plain Sign-in page such a message has no role: the page is short and it is read in its place."],
  ["components/messages/section-message.md","- The title is a real heading at the right level for the page (often `h3`).","- The title is a real heading at the right level for the page (often `h3`). On the plain Sign-in page it is a plain paragraph."],
  ["components/actions/button.md","never wrap to two lines.","never wrap to two lines. The one exception is a link button on the plain Sign-in page that holds a company's name."],
  ["components/core/logo.md","| Sign-in page, marketing hero |","| Sign-in page in the card look, marketing hero |"],
];
// COPY-END

test('row 12: every After of section 3 is in its file, and every Before that is not part of its After is gone', () => {
  for (const [file, before, after] of COPY) {
    const text = read(file);
    assert.ok(text.includes(after), `${file}: the new text is missing: ${after.slice(0, 70)}`);
    if (!after.includes(before)) assert.ok(!text.includes(before), `${file}: the old text is still there: ${before.slice(0, 70)}`);
  }
});
