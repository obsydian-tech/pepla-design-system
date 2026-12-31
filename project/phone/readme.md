# Naleko People phone app

The look and parts of the iPhone and Android app ([`obsydian-tech/naleko-people-mobile`](https://github.com/obsydian-tech/naleko-people-mobile)), for the first journey: HR asks for a new ID, the new starter photographs it, and HR checks it.

The app is its own product. It keeps the Naleko People colour, and nothing of the web's layout. **The web rules in [`../readme.md`](../readme.md) on fonts, icons, shape, motion, tokens and `pp-*` components do not apply to it, and nothing here applies to the web.**

Sources: the app's `lib/ui/` at commit `c869561` (card NH-521), and the approved prototype (<https://claude.ai/artifact/6Nxt81RZeEd5LBBSfVuw6k>). Each part says whether it is **in the app** or **not built yet**. Values for parts not built yet come from the prototype.

## Rules

1. Home shows the one thing to do now, with one button. When nothing is due, it says so.
2. Three tabs along the bottom: Home, Me, Help. No hamburger menu. HR's first tab is headed "HR".
3. Detail opens in a panel from the bottom, not a new page.
4. Camera first for documents. Check the photo, send, see "Sent".
5. Native on each phone: the phone's own font and its own shapes.
6. Every tap answers. Nothing should move when the phone asks for reduced motion.
7. Text follows the phone's size setting. Only tab names stop growing, at 1.3 times.
8. Anything tappable is at least 44.
9. Short words. Screen words are logged in the app's `docs/PHONE-DECISIONS.md`.
10. The employee does not see Batsi's name or ID checks, apart from the privacy notice, which uses the web's words.

## Colour

Values are in [`tokens/phone.mjs`](../../tokens/phone.mjs). Sizes below are in the phone's points (iPhone pt, Android dp).

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `accent` | `#5b4bd6` | `#5b4bd6` | Primary button, the Home card. The company colour replaces it |
| `background` | `#f2f2f7` | `#000000` | Screen and bottom panel |
| `card` | `#ffffff` | `#1c1c1e` | Cards, lists, tiles, Android tab bar |
| `ink` | `#16132b` | `#f5f5f7` | Words |
| `subtle` | `#6e6c7e` | `#9b99a8` | Second lines, tabs not chosen, chevrons |
| `line` | `#e4e3ea` | `#2c2c2e` | Dividers, the panel's handle |
| `fill` | `#e9e8ef` | `#2c2c2e` | Quiet button, chips, row icon squares, the iPhone tab highlight |
| `warn` | `#c4320a` | `#ff8a65` | Something wrong, with words and an icon |
| `ok` | `#0f7b3f` | `#4cd07d` | Passed or accepted, with words and an icon |
| `glass` | `#ffffffc7` | `#222226c7` | The floating iPhone tab bar, over a blur of 24 |

The same in both: the white button inside the Home card with `#16132b` words; the dimming behind the panel `#00000061`; the tab bar shadow `#00000026` (blur 24, down 8).

**Company colour.** A company changes `accent` only. Words on it are white or `#16132b`, whichever reads better. Where the colour is used as an icon or word on a card (chosen tab on iPhone, row and tile icons), the app lightens it (dark) or darkens it (light) in steps until it reads at 3 to 1.

## Type

The phone's own font: San Francisco on iPhone, Roboto on Android. No font is shipped.

| Name | iPhone | Android | Use |
| --- | --- | --- | --- |
| Title | 34, bold, tracking -0.75, line 1.1 | 30, medium, line 1.1 | Top of a screen, scrolls with it |
| Heading | 20, bold, tracking -0.2 | 20, medium, tracking -0.2 | Panel title |
| Body | 17, line 1.35 | 17, line 1.35 | Text |
| Label | 17, semibold | 17, medium | Button and row names |
| Small | 13, line 1.3, `subtle` | 13, line 1.3, `subtle` | Second lines, chips |

## Shape and space

| Part | iPhone | Android |
| --- | --- | --- |
| Button corners | 16 | 28 (a pill) |
| Card and list corners | 22 | 16 |
| Home card corners | 28 | 16 |
| Bottom panel top corners | 34 | 28 |

Screen edges 18, between blocks 14, inside a card 16.

## Parts in the app

| Part | In code | What it is |
| --- | --- | --- |
| Screen | `AppPage` | Large title that scrolls with the content; room left at the bottom for the tabs |
| Press | `Pressable` | Shrinks to 95% on touch. Buttons and tiles give a small tap feel; list rows do not. Wraps everything tappable |
| Primary button | `BigButton` | Full width, at least 56 high, `accent`. One per screen. Icon 22 optional. Off: 40% strength |
| Quiet button | `BigButton` quiet | `fill` with `ink` words. The second choice |
| Button on the accent | `BigButton` onAccent | White with `#16132b` words |
| Home card | `NowCard` | `accent` fill, padding 22, title 28, icon 34 in a 64 square, one button. Says the one thing to do, or that there is nothing |
| Card | `AppCard` | `card` block, padding 16 |
| Icon tile | `IconTile` | 62 square, corners 22, icon 26, name under it in 13 medium |
| Status chip | `StatusChip` | Pill in `fill`, icon 14 and a word. Never colour alone |
| List and row | `AppList`, `AppListItem` | Rows at least 62 high, icon 19 in a 36 square (corners 11), chevron when it opens, 0.5 `line` between rows |
| Bottom tabs, iPhone | `AppTabBar` | Floating frosted pill, 10 above the bottom edge. Each tab 92 by at least 54, icon 24, name 11 semibold. A `fill` pill slides to the chosen tab |
| Bottom tabs, Android | `AppTabBar` | Full-width `card` bar, icon 24, name 12 medium. A 68 by 30 pill of `accent` at 22% behind the chosen icon |
| Bottom panel | `showAppSheet` | Slides up over a dimmed screen. Handle 38 by 5, sides 18, scrolls when tall |

## Parts not built yet

The cards are the phone app cards in Jira. Change this page in the same piece of work if a build has to differ.

| Part | Card | What it is |
| --- | --- | --- |
| Unlock button | NH-523 | Primary button with the face or fingerprint icon. The password screen stays behind it |
| Text field | NH-524 | At least 54 high, corners 16, `card` fill, 17. Placeholder in `subtle` |
| Camera | NH-524 | `#050507` with white, in light and dark. Close and choose-a-file as 44 rounds of white at 16%. A frame in the shape of an ID card (1.586 wide to 1 high) with 38 corner marks, 4 thick, corners 16, gently pulsing (1.8s; still with reduced motion). Shutter 80 with a 4 white ring and a 62 white centre |
| Photo check | NH-524 | The photo, corners 12, the question, then "Yes, send it" (primary) over "Retake" (quiet) |
| Sending | NH-524 | A 96 ring, 7 thick, `fill` with an `accent` top, turning once in 0.8s, and the word "Sending" |
| Sent | NH-524 | A 120 `accent` circle with a tick, the title "Sent", one line, then "Done" |
| Check rows | NH-526, HR only | A `card` block, corners 22. Each row at least 48: a 26 round (`#0f7b3f` tick or `#c4320a` cross, white mark) and words. A failed row's words are `warn` |
| Two choices | NH-526 | Two buttons side by side, quiet on the left, primary on the right |
| Short notice | NH-526 | A bar above the tabs: `ink` fill with `background` words, corners 16, gone after 2.6s |

The privacy notice (NH-524) uses the web's exact words in the bottom panel.

## Movement

| Moment | Time | Curve | In the app |
| --- | --- | --- | --- |
| Press down | 80ms | spring | Yes |
| Let go | 250ms | spring | Yes |
| iPhone tab highlight slides | 450ms | spring | Yes |
| Android tab pill | 250ms | straight | Yes |
| Changing tab | 250ms fade | straight | Yes |
| Bottom panel opening | 450ms | ease | Yes |
| Bottom panel closing | 200ms | Flutter's own | Yes |
| Sent tick pops in | 600ms | spring | Not yet |

Spring is `cubic-bezier(0.32, 1.35, 0.5, 1)`. Ease is `cubic-bezier(0.32, 0.72, 0, 1)`. With reduced motion every time should be zero and nothing shrinks. On iPhone the app does not do this yet (below).

## Where the app and the prototype differ

The tables above record what the app does. These are open:

| What | Prototype | App or this page |
| --- | --- | --- |
| Icons | Thin line icons | Material icons |
| Android tap | Ripple | Shrinks only |
| Reduced motion on iPhone | Movement stops | The app reads only Flutter's `disableAnimations`, which the iPhone's Reduce Motion setting does not set. From reading the code, not tried on an iPhone |
| Home heading | A greeting with the person's name, and an account button | "Home" or "HR"; sign out is on Me |
| Press | Shrinks and darkens a little | Shrinks only |
| Screen opening | Blocks rise in one after another | No rise |
| iPhone chosen tab | Icon hops | No hop |
| HR tabs | Home, Search, Batsi, Me | Home, Me, Help, the first headed "HR" |
| Sign-in screen | The app's own fields and big button | Plain Material fields and button |
