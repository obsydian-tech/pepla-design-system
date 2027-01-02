---
name: Sign-in page
group: navigation
status: ready
wide: true
classes: pp-sign-in, pp-sign-in--plain, pp-sign-in__sheet, pp-sign-in__who, pp-sign-in__who-name, pp-sign-in__who-name--empty, pp-sign-in__naleko, pp-sign-in__columns, pp-sign-in__form, pp-sign-in__links, pp-sign-in__steps, pp-sign-in__step, pp-sign-in__step--done, pp-sign-in__step--current, pp-sign-in__step-state, pp-sign-in__step-long, pp-sign-in__step-short
primeng: none (plain Angular template)
replaces: the old login page (features/login) and its hand-made layout
---

# Sign-in page

The sign-in page is the layout for every screen a person sees before they are inside Naleko People: signing in, setting a password from an invite link, and a link that has expired. It has two looks: one narrow card with the logo above it, and a plain page without a box. The emails use the card look.

## Anatomy

The first look, a card, is the default and is used by the interview feedback pages. For the plain look see below.

1. **Panel** (`pp-sign-in__panel`): a column up to 400px wide, centred.
2. **Logo**: the Naleko People lockup (`pp-logo`), or the company's own logo when it has one, above the card.
3. **Card** (`pp-sign-in__card`): the heading, the form or message, and the actions.
4. **Heading** (`pp-sign-in__heading`): the title (`pp-sign-in__title`), and a lead line (`pp-sign-in__lead`) or the company name (`pp-sign-in__company`).
5. **Actions** (`pp-sign-in__actions`): one primary button at full width, and, in the card look, at most one link or default button under it. In the plain look the small links stand in a row under it (`pp-sign-in__links`).
6. **Person check slot** (`pp-sign-in__check`, optional): a dashed 65px box that only holds the place of the check provider's widget on the sign-up form. The real widget draws its own box; this part is never shown in the app.
7. **Footer** (`pp-sign-in__footer`): who sent the link, when it expires, or how to get help. Outside the card.

## Plain look

`pp-sign-in--plain` on `pp-sign-in`: a white page with no box, one dark button, and the company's name ahead of ours. It is the look of every page before sign-in: sign in, forgotten password, invite, registration. A page that does not ask for it stays as it is.

The page follows its own width, not the window's: `pp-sign-in--plain` is the container (`container-type: inline-size`). Below 1024px it is one column, at most 560px, left aligned. From 1024px it is two columns: the heading on the left, the form on the right (420px, a gap of 96px, content up to 1040px). `pp-sign-in--phone` is not needed with the plain look.

### Anatomy

1. **Sheet** (`pp-sign-in__sheet`): holds the top, the middle and the bottom.
2. **Who** (`pp-sign-in__who`): whose page it is. A known company: its logo in the white `pp-company-logo` box, then its name as text (`pp-sign-in__who-name`), which wraps and is never cut. No logo: the name alone, without an empty box. While someone registers, before a name is typed, the name is "Your company" (`pp-sign-in__who-name--empty`). With no company known, the top holds "Naleko People" (`pp-sign-in__naleko`), the mark and the words as one small line.
3. **Heading** (`pp-sign-in__heading`, `pp-sign-in__title`, `pp-sign-in__lead`): the title and a line under it. Two columns: the title is `--font-display`. One column: `--font-heading-xxlarge`.
4. **Progress** (`pp-sign-in__steps`): one list that shows two ways, while someone registers. Each item is `pp-sign-in__step`, with `--done` or `--current` (and `aria-current="step"` on the current one), the state word (`pp-sign-in__step-state`: Now, Next, Done), the long words (`pp-sign-in__step-long`) and the short word (`pp-sign-in__step-short`). Two columns: a strong line on top, then the state word and the long words, four lines. One column: only the short words in a row, with the current one underlined, and a small check on a done one. The state word stays for screen readers.
5. **Message** (`pp-section-message--plain`): a message without a box, see Section message. Above the first field.
6. **Form** (`pp-sign-in__columns`, `pp-sign-in__form`): the two columns, and the form side. Fields use `pp-text-field--line`, `pp-select--line` and `pp-password--words`. The new password shows its rule as ticks (`pp-password-rules`). The 6-digit code is one input (`pp-text-field--code`).
7. **Actions** (`pp-sign-in__actions`): one large ink button at full width: `pp-button pp-button--primary pp-button--ink pp-button--large`.
8. **Links** (`pp-sign-in__links`): a row of small links under the button.
9. **Footer** (`pp-sign-in__footer`): one line at the bottom. It holds "Naleko People" (`pp-sign-in__naleko`) when a company is known, and the plain line to registration or back to sign in.

"Naleko People" shows exactly once per page: at the top when no company is known, otherwise at the bottom.

### What is different from the card look

- Links and the ticked box are ink, not violet. They are styled by rules under `pp-sign-in--plain`, with no new class: `pp-link` and `pp-button--link` in text colour and underlined, the ticked `pp-checkbox__input` in ink. A waiting link ("Send a new code (24s)") stays quiet and is not underlined. A link button may wrap here, because it can hold a company's name.
- The focus line is violet, like every focus ring.
- Nothing moves by itself: no animation and no new transition.
- The emails keep the card look.

## States

| State | How |
| --- | --- |
| Default | The form with its fields and one primary button |
| Error | A field error under the field, or a message when the whole attempt failed: above the actions in the card look, above the first field in the plain look ("Email or password is incorrect.") |
| Link expired | No form. The page says the link has expired and who can send a new one. In the card look the action asks for a new link; in the plain look a line offers "Sign in" to someone who already set a password |
| Phone | `pp-sign-in--phone`: less space above the panel and a smaller card padding |

## Behaviour

- Sign-in asks only for the email and password, then the second step when the account has one. Any email address works, including Gmail; the product never asks for a work email. Admins always have a second step, and set it up before they reach the Admin area (see the Set up two-step sign-in screen in the Sign-in and invite kit).
- An invite link opens Set your password with the email filled in and read-only. The link works once and expires after 7 days (a company setting).
- After the password is set, the person goes straight into Naleko People: HR to Today, a new employee to their own home.
- An expired or used link shows the Link expired state. It never shows a form that will fail.

## Content

- Titles say the task: "Sign in", "Set your password", "This link has expired".
- The footer names the person who sent the link and the date it expires, with the date written out ("16 Nov 2026").
- Never put a password in an email or on a screen.
- Use "Naleko People" for the product, and the company's own name where the person knows it better.

## Accessibility

- One `h1` per page: the title.
- Fields use `pp-field` with visible labels; password fields use `pp-password`: the eye in the card look, the words Show and Hide in the plain look.
- Errors are announced: field errors are tied with `aria-describedby`, a whole-form error uses `role="alert"`.
- The primary button is the form's only submit button, so Enter submits. Links may follow it.

## PrimeNG mapping

> **Reference only.** In the Angular app this layout is built in `src/app/ds` without PrimeNG. The app uses no PrimeNG at all (see `docs/verify-design-angular.md`).

None. It is a plain template around Field, Text field, Password and Button.

## In Naleko People today

The old app has one login page (`features/login`) with its own layout and colours, and no page for setting a password: today the new employee gets a permanent password by email. This layout replaces the login page and adds the invite link screens.

## Do and don't

- **Do** keep one primary button per card. One plain line to registration ("New company? Get started") is allowed where registration is switched on. **Don't** add marketing links; the public site has those.
- **Do** say who sent an invite and when it expires. **Don't** show the password, even masked.
- **Do** use the Link expired state for a used or old link. **Don't** let the person fill a form that cannot work.
