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

// =====================================================================================================
// Step B: the Sign-in and invite kit, redrawn with the plain parts (rows 12 (B lines), 13, 14, 15)
const KIT = doc(read('ui_kits/sign-in-and-invite.html'));
const kitMd = read('ui_kits/sign-in-and-invite.md');
const shown = (name) => KIT.querySelector(`section[data-screen="${name}"]`);
const E = 'thandeka@mokoena-logistics.co.za';
const CODE_LEAD = `If ${E} has a Naleko People account, a 6-digit code is on its way. It works for 1 hour.`;
const REG_CODE_LEAD = `We sent a code to ${E}. If you already have an account, we emailed you about that instead.`;
// [screen, heading, lead, message, button, small links (in the form side), bottom line link]
const THIRTEEN = [
  ['Sign in', 'Sign in', '', '', 'Sign in', ['Forgot your password?'], ['Get started']],
  ['Sign in, company known', 'Sign in to Mokoena Logistics', '', '', 'Sign in', ['Forgot your password?'], ['Not Mokoena Logistics?']],
  ['Sign in, wrong password', 'Sign in to Mokoena Logistics', '', 'Email or password is incorrect.', 'Sign in', ['Forgot your password?'], ['Not Mokoena Logistics?']],
  ['Sign in, too many tries', 'Sign in to Mokoena Logistics', '', 'Too many attempts. Try again in a few minutes.', 'Sign in', ['Forgot your password?'], ['Not Mokoena Logistics?']],
  ['Sign in, no connection', 'Sign in to Mokoena Logistics', '', "We can't reach Naleko People. Check your connection and try again.", 'Sign in', ['Forgot your password?'], ['Not Mokoena Logistics?']],
  ['Reset your password', 'Reset your password', "Enter the email you sign in with. We'll send you a 6-digit code.", '', 'Send code', ['Back to sign in'], ['Not Mokoena Logistics?']],
  ['Enter the code', 'Enter the code', CODE_LEAD, '', 'Change password', ['Send a new code (24s)', 'Use a different email'], []],
  ['Sign in after reset', 'Sign in to Mokoena Logistics', '', 'Your password is changed. Sign in with your new password.', 'Sign in', ['Forgot your password?'], ['Not Mokoena Logistics?']],
  ['Create your company account', 'Create your company account', "We'll email you a 6-digit code.", '', 'Send me a code', [], ['Sign in']],
  ['Sign-up code', 'Enter the code', REG_CODE_LEAD, '', 'Create my company', ['Send a new code (24s)', 'Use a different email'], []],
  ['Set your password, new company', 'Set your password', '', '', 'Set password and continue', [], []],
  ['Set your password', 'Set your password', 'Starts 18 Jan 2027', '', 'Set password and continue', [], []],
  ['Link expired', 'This link has expired', 'Links work once and for 7 days. Thandeka Dlamini at Mokoena Logistics can send you a new one.', 'Already set your password? Sign in', '', [], []],
];
const SAMPLES = ['Sign in, use your invite link', 'Sign in, long company name', 'Sign in, wide logo', 'Sign in, tall logo', 'Sign in, no logo'];
const REDRAWN_STATES = [
  'Reset your password, too many attempts', 'Enter the code, wrong code', 'Enter the code, code expired', 'Enter the code, new code sent', 'Enter the code, password rule not met',
  'Create your company account, with errors', 'Create your company account, company name not allowed', 'Create your company account, sign-up full for today',
  'Create your company account, too many attempts', 'Create your company account, person check failed', 'Create your company account, something went wrong',
  'Sign-up code, wrong code', 'Sign-up code, one try left', 'Sign-up code, locked', 'Sign-up code, code expired', 'Sign-up code, already in use', 'Sign-up code, something went wrong',
];
// D-609.15: these keep today's look, and the kit page says so
const OLD_LOOK = ['Invite email', 'Company ready email', 'Set up two-step sign-in', 'Reset code email', 'Sign-up code email', 'Already have an account email'];
const bothSizes = (names) => names.flatMap((n) => [`${n} (desktop)`, `${n} (phone)`]);

test('row 13: all 13 screens, desktop and phone, with their exact words', () => {
  for (const [name, h1, lead, message, button, links, bottom] of THIRTEEN) for (const size of ['desktop', 'phone']) {
    const s = shown(`${name} (${size})`);
    assert.ok(s, `missing screen ${name} (${size})`);
    assert.equal(s.getAttribute('data-device'), size);
    assert.equal(words(s.querySelector('h1')), h1, name);
    assert.equal(s.querySelector('.pp-sign-in__lead') ? words(s.querySelector('.pp-sign-in__lead')) : '', lead, `${name}: lead`);
    assert.equal([...s.querySelectorAll('.pp-section-message--plain')].map((m) => [...m.querySelectorAll('.pp-section-message__title, .pp-section-message__body')].map(words).join(' ')).join(' | '), message, `${name}: message`);
    assert.equal([...s.querySelectorAll('.pp-sign-in__actions .pp-button')].map(words).join('|'), button, `${name}: button`);
    assert.deepEqual([...s.querySelectorAll('.pp-sign-in__links > *')].map(words), links, `${name}: links`);
    assert.deepEqual([...s.querySelectorAll('.pp-sign-in__footer .pp-link, .pp-sign-in__footer .pp-button--link')].map(words), bottom, `${name}: bottom line`);
  }
});

test('row 13: the new screens are all there, desktop and phone', () => {
  for (const n of bothSizes([...SAMPLES, ...REDRAWN_STATES])) assert.ok(shown(n), n);
  assert.equal(words(shown('Sign in, use your invite link (desktop)').querySelector('.pp-section-message--plain')), 'Use the link in your invite email to set your password.');
});

const redrawnNames = () => bothSizes([...THIRTEEN.map((t) => t[0]), ...SAMPLES, ...REDRAWN_STATES]);

test('row 14: every redrawn screen is in the plain look, with nothing of the card look left', () => {
  for (const n of redrawnNames()) {
    const s = shown(n);
    assert.ok(s.querySelector('.pp-sign-in.pp-sign-in--plain'), `${n}: pp-sign-in--plain`);
    assert.equal(s.querySelectorAll('.pp-sign-in__card, .pp-sign-in__panel, .pp-sign-in__company, .pp-logo, .pp-sign-in--phone').length, 0, `${n}: card look`);
    assert.equal(s.querySelectorAll('[data-lucide="eye"], [data-lucide="eye-off"], .pp-password-strength, .pp-inline-message').length, 0, `${n}: eye, strength hint or inline message`);
    for (const f of s.querySelectorAll('.pp-text-field')) assert.ok(f.classList.contains('pp-text-field--line'), `${n}: a field without a line`);
    for (const f of s.querySelectorAll('.pp-select')) assert.ok(f.classList.contains('pp-select--line'), `${n}: a list without a line`);
    for (const m of s.querySelectorAll('.pp-section-message')) assert.ok(m.classList.contains('pp-section-message--plain'), `${n}: a message with a box`);
    for (const p of s.querySelectorAll('.pp-password')) assert.ok(p.classList.contains('pp-password--words'), `${n}: a password with an eye`);
    assert.equal(s.querySelectorAll('h1').length, 1, `${n}: one h1`);
    assert.equal(s.querySelectorAll('.pp-sign-in__naleko').length, 1, `${n}: "Naleko People" shows exactly once`);
    const filled = s.querySelectorAll('.pp-button--primary');
    assert.ok(filled.length <= 1, `${n}: filled buttons`);
    for (const b of filled) assert.ok(b.classList.contains('pp-button--ink'), `${n}: the filled button is ink`);
    for (const pw of s.querySelectorAll('input[autocomplete="new-password"]')) assert.ok(pw.closest('.pp-field').querySelector('.pp-password-rules'), `${n}: a new password shows its ticks`);
  }
});

test('row 14: a company is known at the top with its logo, otherwise the name alone, and our name is at the top only when no company is known', () => {
  const top = (n) => shown(n).querySelector('.pp-sign-in__who');
  assert.ok(top('Sign in (desktop)').querySelector('.pp-sign-in__naleko'), 'no company: Naleko People on top');
  assert.ok(shown('Sign in, company known (desktop)').querySelector('.pp-sign-in__footer .pp-sign-in__naleko'));
  assert.ok(top('Sign in, company known (desktop)').querySelector('.pp-company-logo[data-theme="light"]'));
  assert.equal(top('Sign in, no logo (desktop)').querySelector('.pp-company-logo'), null, 'no logo: no empty box');
  assert.ok(words(top('Sign in, no logo (desktop)')).length > 0);
  for (const n of ['Create your company account (desktop)']) assert.equal(words(top(n)), 'Your company', 'before a name is typed');
  assert.ok(top('Create your company account (desktop)').querySelector('.pp-sign-in__who-name--empty'));
  assert.equal(top('Sign in, long company name (desktop)').textContent.trim().length, 100, 'a name of 100 letters');
  assert.match(words(top('Sign in, long company name (desktop)')), /^[A-Za-z]{100}$/);
  assert.doesNotMatch(words(top('Sign in, long company name (desktop)')), /^[A-Z]+$/);
  assert.ok(shown('Sign in, long company name (desktop)').querySelector('.pp-sign-in__title').textContent.includes(words(top('Sign in, long company name (desktop)'))));
});

test('row 14: only the emails and the two-step page keep the old look, and the kit page says so', () => {
  for (const n of OLD_LOOK) for (const s of KIT.querySelectorAll('section[data-screen]')) {
    if (!s.getAttribute('data-screen').startsWith(`${n} (`)) continue;
    assert.ok(s.querySelector('.pp-sign-in__card, .pp-sign-in__panel'), `${n}: keeps the card look`);
    assert.equal(s.querySelectorAll('.pp-sign-in--plain').length, 0, n);
  }
  for (const n of OLD_LOOK) assert.ok(shown(`${n} (desktop)`), n);
  assert.match(kitMd, /keep(s)? today's look|keep the card look/);
  for (const n of ['five emails', 'Set up two-step sign-in']) assert.ok(kitMd.includes(n), `the kit page names ${n}`);
  const all = [...KIT.querySelectorAll('section[data-screen]')].map((s) => s.getAttribute('data-screen').replace(/ \((desktop|phone)\)$/, ''));
  for (const n of new Set(all)) if (!OLD_LOOK.includes(n)) assert.ok(redrawnNames().includes(`${n} (desktop)`), `${n} is redrawn and named in the test`);
});

test('row 14: the person check stays on the registration screens', () => {
  for (const n of bothSizes(['Create your company account', ...REDRAWN_STATES.filter((x) => x.startsWith('Create your company account'))])) assert.ok(shown(n).querySelector('.pp-sign-in__check[data-slot="person-check"]'), n);
});

test('row 15: progress says now-next, done-now-next, done-done-now, with one aria-current', () => {
  const states = (n) => [...shown(n).querySelectorAll('.pp-sign-in__step')].map((s) => (s.className.match(/__step--(\w+)/) ?? [, 'next'])[1]);
  const stateWords = (n) => [...shown(n).querySelectorAll('.pp-sign-in__step-state')].map(words);
  const byScreen = [
    ['Create your company account', ['Now', 'Next', 'Next', 'Next']], ['Sign-up code', ['Done', 'Now', 'Next', 'Next']], ['Set your password, new company', ['Done', 'Done', 'Now', 'Next']],
  ];
  for (const [name, w] of byScreen) for (const size of ['desktop', 'phone']) {
    assert.deepEqual(stateWords(`${name} (${size})`), w, name);
    assert.equal(shown(`${name} (${size})`).querySelectorAll('[aria-current="step"]').length, 1, name);
    assert.equal(states(`${name} (${size})`).filter((x) => x === 'current').length, 1);
  }
  for (const n of redrawnNames()) {
    const has = shown(n).querySelectorAll('.pp-sign-in__steps').length;
    const isReg = /^(Create your company account|Sign-up code|Set your password, new company)/.test(n);
    assert.equal(has, isReg ? 1 : 0, `${n}: progress only while registering`);
    assert.equal(shown(n).querySelectorAll('[aria-current]').length, isReg ? 1 : 0, n);
  }
  assert.deepEqual([...shown('Create your company account (desktop)').querySelectorAll('.pp-sign-in__step-short')].map(words), ['Company', 'Code', 'Password']);
});

test('the sample logos: two drawn pictures, with width and height, starting %3Csvg, no hex colour', () => {
  const imgs = [...KIT.querySelectorAll('.pp-company-logo__image')];
  const srcs = new Set(imgs.map((i) => i.getAttribute('src')));
  assert.equal(srcs.size, 2, 'one wide and one tall');
  for (const src of srcs) {
    assert.ok(src.startsWith('data:image/svg+xml,%3Csvg'), 'starts %3Csvg');
    assert.match(decodeURIComponent(src), /<svg[^>]*\swidth='\d+'[^>]*\sheight='\d+'|<svg[^>]*\sheight='\d+'[^>]*\swidth='\d+'/, 'width and height');
    assert.doesNotMatch(src, /%23|#[0-9a-f]{3}/i, 'no hex colour');
  }
  for (const i of imgs) assert.equal(i.getAttribute('alt'), '', 'an empty text alternative: the name stands beside it');
  for (const n of ['Sign in, wide logo', 'Sign in, tall logo']) assert.ok(shown(`${n} (desktop)`).querySelector('.pp-company-logo__image'), n);
});

// row 12, step B lines, and the kit page
const COPY_B = [
  ['components/core/company-logo.md', 'because the design system draws no raw images.', 'because the design system draws no raw images. The one exception is the Sign-in and invite kit, which has two drawn sample pictures, one wide and one tall, to show the fit.'],
  ['ui_kits/sign-in-and-invite.md', '- **The email matches the page it opens.** The welcome email uses the same layout, so the step reads as one.', '- **The emails keep the card look.** The pages before sign-in have the plain look.'],
];
test('row 12: the step B lines are written, and the kit page keeps its approval line', () => {
  for (const [file, before, after] of COPY_B) {
    const text = read(file);
    assert.ok(text.includes(after), `${file}: the new text is missing`);
    if (!after.includes(before)) assert.ok(!text.includes(before), `${file}: the old text is still there`);
  }
  assert.match(kitMd, /The new visible words were seen by Iggie on 2 Jan 2027\./);
  for (const n of [...THIRTEEN.map((t) => t[0]), ...SAMPLES]) assert.ok(kitMd.includes(`**${n}**`) || kitMd.includes(`"${n}"`), `the kit page lists ${n}`);
});

// ---- words nobody else guards: the sentences of the redrawn states, and the five tick names
const STATE_WORDS = {
  'Reset your password, too many attempts': ['Too many attempts. Try again in a few minutes.'],
  'Enter the code, wrong code': ['That code is not right. Check the email and try again.'],
  'Enter the code, code expired': ['That code has expired. Send a new code.'],
  'Enter the code, new code sent': ['A new code is on its way.'],
  'Enter the code, password rule not met': ['Use at least 12 characters.'],
  'Create your company account, with errors': ['Enter the company name.', 'Enter a full name.', 'Enter an email address, such as name@example.com.', 'Agree to continue.'],
  'Create your company account, company name not allowed': ["This company name can't be used to sign up. If it is your registered name, please contact Naleko."],
  'Create your company account, sign-up full for today': ['Sign-up is full for today. Please try again tomorrow.'],
  'Create your company account, too many attempts': ['Too many attempts. Please wait an hour, then try again.'],
  'Create your company account, person check failed': ["We couldn't confirm you're a person. Please try the check again."],
  'Create your company account, something went wrong': ['Something went wrong. Please try again.'],
  'Sign-up code, wrong code': ['That code is not right. 4 tries left.'],
  'Sign-up code, one try left': ['That code is not right. 1 try left.'],
  'Sign-up code, locked': ['Too many tries. Please wait, then send a new code.'],
  'Sign-up code, code expired': ['This code has expired.'],
  'Sign-up code, already in use': ['You already have an account. Sign in, or reset your password.'],
  'Sign-up code, something went wrong': ['Something went wrong. Please try again.'],
};
test('row 13: the sentence on every redrawn state is the one approved', () => {
  for (const [name, said] of Object.entries(STATE_WORDS)) for (const size of ['desktop', 'phone']) {
    const s = shown(`${name} (${size})`);
    const got = [...s.querySelectorAll('.pp-field__error, .pp-section-message--plain .pp-section-message__title')].map(words);
    assert.deepEqual(got, said, `${name} (${size})`);
  }
});

test('row 7: the five ticks say these words, in this order, on every screen that has them', () => {
  let n = 0;
  for (const s of KIT.querySelectorAll('section[data-screen]')) for (const ul of s.querySelectorAll('.pp-password-rules')) {
    n++;
    assert.deepEqual([...ul.children].map((li) => words(li).replace(/^(Done|Not yet): /, '')), ['12 characters', 'Upper case letter', 'Lower case letter', 'Number', 'Symbol'], s.getAttribute('data-screen'));
  }
  assert.ok(n >= 10);
});

test('row 14: "Naleko People" is not written a second time as plain text on a redrawn screen', () => {
  for (const n of redrawnNames()) {
    const s = shown(n);
    const mine = words(s.querySelector('.pp-sign-in__naleko'));
    const all = words(s).split('Naleko People').length - 1;
    const allowed = all - 1; // the lines that use the product's name in a sentence, the same on every page
    const inSentences = [...s.querySelectorAll('.pp-sign-in__lead, .pp-section-message__title, .pp-field__error, .pp-sign-in__footer > span:not(.pp-sign-in__naleko)')].map(words).join(' ').split('Naleko People').length - 1;
    assert.equal(mine, 'Naleko People');
    assert.equal(allowed, inSentences, `${n}: an extra "Naleko People" outside a sentence`);
  }
});

test('row 13: on "Sign in, no connection" the password stays filled, as drawn', () => {
  for (const size of ['desktop', 'phone']) assert.ok(shown(`Sign in, no connection (${size})`).querySelector('input[type="password"]').getAttribute('value'));
});
