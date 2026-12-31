# Naleko People phone app

The look and parts of the iPhone and Android app ([`obsydian-tech/naleko-people-mobile`](https://github.com/obsydian-tech/naleko-people-mobile)).

The app is its own product. It keeps the Naleko People colour, and nothing of the web's layout. **The web rules in [`../readme.md`](../readme.md) on fonts, icons, shape, motion, tokens and `pp-*` components do not apply to it, and nothing here applies to the web.**

**The approved prototype is the source: <https://claude.ai/artifact/6Nxt81RZeEd5LBBSfVuw6k>.** This page writes it down. Where a build differs, the build is wrong unless the difference is listed at the end. Each part is in the app's own package, `packages/phone_parts` (card NH-540). Most screens that use the parts come with later cards. To see them all, open "See the parts" in a test build, or run `lib/dev/gallery.dart` in a browser.

## Rules

1. Home shows the one thing to do now, with one button. When nothing is due it says "You're all set for today".
2. Bottom tabs, no hamburger menu. Employees: Home, Me, Help. HR: Home, Search, Batsi, Me.
3. The three-circle mark is top left on Home. Employees have their initials top right on every tab; they open the account panel. HR Home has a + there.
4. Detail opens in a panel from the bottom, not a new page.
5. Camera first for documents. HR signs out on Me, where Auto, Light and Dark also sit (decided 31 December; the prototype had no HR sign-out).
6. Native on each phone: the phone's own font and its own shapes. iPhone buttons press in, Android buttons also ripple.
7. Every tap answers. Nothing moves when the phone asks for reduced motion.
8. Text follows the phone's size setting. Only tab names stop growing, at 1.3 times.
9. Anything tappable is at least 44.
10. Screens use the parts below and never draw their own button, field or card.
11. Short words. Screen words are logged in the app's `docs/PHONE-DECISIONS.md`.
12. A tab or button with nothing behind it yet says "This is coming soon."
13. The employee does not see Batsi's name or ID checks, apart from the privacy notice, which uses the web's words.
14. No product name on the opening or sign-in screens.

## Colour

Values are in [`tokens/phone.mjs`](../../tokens/phone.mjs). Sizes below are in the phone's points (iPhone pt, Android dp).

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `accent` | `#5b4bd6` | `#5b4bd6` | Fills: the Home card, main button, your chat bubble, the chosen pill, tick box, avatar, the middle circle of the mark. The company colour replaces it (stepped only if too faint, see below) |
| `background` | `#f2f2f7` | `#000000` | Screen and bottom panel |
| `card` | `#ffffff` | `#1c1c1e` | Cards, lists, tiles, Android tab bar |
| `ink` | `#16132b` | `#f5f5f7` | Words |
| `subtle` | `#6e6c7e` | `#9b99a8` | Second lines, tabs not chosen, chevrons |
| `line` | `#e4e3ea` | `#2c2c2e` | Dividers, the panel's handle |
| `fill` | `#e9e8ef` | `#2c2c2e` | Quiet button, chips, row icon squares, the iPhone tab highlight |
| `warn` | `#c4320a` | `#ff8a65` | Something wrong, with words and an icon |
| `ok` | `#0f7b3f` | `#4cd07d` | Passed or accepted, with words and an icon |
| `glass` | `#ffffffc7` | `#222226c7` | The floating iPhone tab bar, over a blur of 24 |

The same in both: the button inside the Home card, white with `#16132b` words (see Big button for pale colours); the dimming behind the panel `#00000061`; the tab bar shadow `#00000026` (blur 24, down 8).

**Company colour.** After sign-in the app takes the company's saved colour (the web's `colour.light.header`, the same in light and dark). Four names carry it; a colour that already passes is never changed. "Step" means mix 5% towards black in light, towards white in dark, until the rule holds.

| Name | Used for | Rule |
|---|---|---|
| `accent` | Fills (see the `accent` row) | The company's colour, stepped until at least 1.5 to 1 against `background` and `card` |
| `onAccent` | Words and icons on `accent` | White or `#16132b`, whichever reads better; if neither reaches 4.5 to 1, black |
| `accentInk` | Icons, rings, lines, dashes, the typing cursor | Stepped until at least 3 to 1 against `background`, `card` and `fill` |
| `accentWords` | The chosen iPhone tab's name and its icon | Stepped until at least 4.5 to 1 against `background`, `card` and `fill` |

Until someone is known (opening circles, sign-in, forgot password) the app is Naleko purple, and after "Sign out" or "Use password" it goes back to purple.

## Type

The phone's own font: San Francisco on iPhone, Roboto on Android. No font is shipped.

| Name | iPhone | Android | Use |
| --- | --- | --- | --- |
| Title | 34, bold, tracking -0.75, line 1.1 | 30, medium, line 1.1 | Top of a screen, scrolls with it |
| Heading | 20, bold, tracking -0.2 | 20, medium, tracking -0.2 | Panel title |
| Body | 17, line 1.35 | 17, line 1.35 | Text |
| Button | 17, semibold | 17, medium | Words on buttons |
| Strong | 17, semibold | 17, semibold | Row names, choices |
| Small | 13, line 1.3, `subtle` | 13, line 1.3, `subtle` | Second lines, chips |

## Shape and space

| Part | iPhone | Android |
| --- | --- | --- |
| Button corners | 16 | 28 (a pill) |
| Card and list corners | 22 | 16 |
| Home card corners | 28 | 16 |
| Bottom panel top corners | 34 | 28 |

Screen edges 18 (sign-in 22), between blocks 14, inside a card 16.

**Icons** are Lucide's thin line icons, stroke 1.9, 22 unless a part says otherwise. The app ships only the ones it uses, as a small font.

## Parts

| Part | In code | What it is |
| --- | --- | --- |
| Mark | `BrandMark` | Three circles of 46: `#ff7a59`, the accent, `#2bb3a3`. 42 wide at the top of a screen, 96 on sign-in |
| Opening | `SplashScreen` | The mark at 1.5 times. The circles grow from one spot and part, 1.6s |
| Screen | `AppPage` | Mark and account button, then the large title, scrolling with the content. Room left at the bottom for the tabs |
| Press | `Pressable` | Shrinks to 95% and darkens a little; on Android it also ripples. Buttons and tiles give a small buzz. Wraps everything tappable |
| Big button | `BigButton` | Full width, at least 56 high, `accent`. Icon 22 optional, may pulse. Off: 40% strength. Quiet: `fill` with `ink` words. On the accent: white with `#16132b` words; when white is under 1.5 to 1 against the accent (a pale colour in dark) it is `#16132b` with white words. Only on the Home card; the camera's button stays white |
| Quiet link | `QuietLink` | `subtle` words, centred, such as "Forgot password?" |
| Input | `AppField` | At least 54 high, corners 16, `card` fill, 17. The name sits inside in `subtle`; an `accent` line of 2 when typing |
| Tick box | `AppCheckbox` | A 28 box, words semibold, row at least 52 |
| Switch of three | `AppSegments` | Track `fill`, corners 12, padding 3. The chosen one is `card`, corners 10, with a light shadow. Auto, Light, Dark |
| Home card | `NowCard` | `accent` fill, padding 22, title 28, icon 34 in a 64 square top left, a chip top right, one button |
| Card | `AppCard` | `card` block, padding 16 |
| Tile | `IconTile` | 62 square, corners 22, icon 26, name under it in 12.5 medium. Four across |
| Chip | `StatusChip` | Pill in `fill`, icon 14 and a word. Never colour alone. On the Home card the chip's fill is black at 20% when the words are white, white at 20% when they are dark |
| List and row | `AppList`, `AppListItem` | Rows at least 62 high, icon 19 in a 36 square (corners 11), chevron 18 or a chip at the end, 0.5 `line` between rows |
| Bottom tabs, iPhone | `AppTabBar` | Floating frosted pill, 10 above the bottom edge. Each tab 92 wide, 80 when there are four, 54 high, icon 22, name 11 semibold. A `fill` pill slides to the chosen tab and its icon hops. The chosen tab's name and icon use `accentWords` |
| Bottom tabs, Android | `AppTabBar` | Full-width `card` bar, icon 22, name 12 semibold. A 68 by 30 pill of `accent` at 22% behind the chosen icon |
| Bottom panel | `showAppSheet` | Slides up over a dimmed screen. Handle 38 by 5, sides 18, scrolls when tall |
| Account panel | `AccountPanel` | Initials, name, second line, Auto/Light/Dark, Sign out |
| Toast | `showAppToast` | A bar 92 above the bottom: `ink` fill with `background` words, corners 16, gone after 2.6s |
| Camera screen | `CameraLayout` | `#050507` with white, in light and dark. Close and choose-a-file as 44 rounds of white at 16%. A frame 1.586 wide to 1 high, 26 from the sides, with 38 corner marks, 4 thick, corners 16, gently pulsing. Shutter 80 with a 4 white ring and a 62 white centre |
| Photo card | `PhotoCard` | The photo at 1.586 to 1, corners 12. While checking, an `accent` beam passes down it |
| Check ticks | `CheckList` | A `card` block, corners 22. Each row at least 48: a small spinner, then a 26 round (`#0f7b3f` tick or `#c4320a` cross, white mark). A failed row's words are `warn` |
| Spinner | `AppSpinner`, `SendingView` | A 96 ring, 7 thick, `fill` with an `accentInk` top, one turn in 0.8s |
| Sent | `SentView` | A 120 `accent` circle; the tick draws itself |
| Labelled field | `LabelledField` | `card` block, corners 16, a small name above the value, which is 17 semibold |
| Long answer | `LongAnswer` | `card` block, corners 22, at least 110 high, padding 16 |
| Search box | `SearchBox` | `fill`, corners 14, at least 46 high, a search icon first |
| Reason buttons | `ChoicePills` | Pills in `card`, 15 medium, wrapping, 8 apart. Chosen: `accent` |
| HR row | `ActionRow` | `card` block, corners 22, padding 14: icon square, name, second line, and a `fill` pill button of 44 at the end. When done it slides off to the right, 0.4s |
| Two buttons | `ButtonPair` | Side by side, 8 apart, or 1 to 1.4 when the right one is the main one |
| Progress ring | `ProgressRing`, `ProgressCard` | 52, stroke 4.5, `accent` arc from the top, filling in 1s |
| Progress dashes | `ProgressDashes` | Equal bars 5 high, 6 apart. Done: `accentInk` (on the camera, the dark look's `accentInk`). On the camera the rest are white at 25% |
| Score buttons | `ScoreButtons` | Five squares of 56, corners 18, `card`, bold 20. Chosen: `accent` |
| Chat bubble | `ChatBubble`, `TypingBubble` | At most 80% wide, corners 22, padding 11 by 15. Theirs `card` on the left, yours `accent` on the right. Three hopping dots while waiting |
| Message box | `MessageBox`, `AskBox` | A pill field at least 48 high and a 48 round `accent` send button |
| Batsi answer | `AnswerText` | Plain words with no bubble, 17, line 1.5 |
| Thinking line | `ThinkingLine` | The three circles turning in a 30 square, and words with a light passing over them |
| Suggestion card | `SuggestionCard` | `card` block with a 1.5 line of the accent at 45%; two buttons, the main one first and wider |
| Chat drawer | `showChatDrawer`, `ChatDrawer` | From the left, 84% wide. Past chats in rows of at least 46, the open one in `fill`. Swipe left to close |
| Going back | `openScreen`, `BackBar` | A 44 round with a back arrow. On iPhone, swipe from the left edge. Swipe a panel down to close it |

## Movement

| Moment | Time | Curve |
| --- | --- | --- |
| Press down | 80ms | spring |
| Let go | 250ms | spring |
| Android ripple | 550ms | ease out |
| iPhone tab highlight slides | 450ms | spring |
| Chosen tab's icon hops | 500ms | spring |
| Android tab pill | 250ms | straight |
| Changing tab | 250ms fade | straight |
| Blocks rise in, 60ms apart | 500ms | ease |
| Bottom panel opening | 450ms | ease |
| Sent tick pops in | 600ms | spring |
| Tick draws | 500ms after 300ms | ease |
| Camera corners pulse | 1.8s, repeating | straight |

Spring is `cubic-bezier(0.32, 1.35, 0.5, 1)`. Ease is `cubic-bezier(0.32, 0.72, 0, 1)`. When the phone asks for reduced motion every time is zero and nothing shrinks.

## Agreed differences from the prototype

| What | Prototype | App |
| --- | --- | --- |
| HR sign-out | None | On HR's Me tab, with Auto, Light and Dark |
| "All four corners in view" tick | Shown while checking a photo | Left out for now, because no such check runs |
| Alert words | Give the reason | No reason shown |
| Main button's icon pulse | Repeats | Three times, then stops |
| Switch of three | 38 high | 44 high, so it is easy to tap |
| Colour swatches, iPhone or Android switch, "Journeys" button | Shown | Not built; they were for review |
