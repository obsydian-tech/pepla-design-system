---
name: Top bar
group: navigation
status: ready
wide: true
classes: pp-top-bar
primeng: reference only (built without PrimeNG) — Menubar (p-menubar)
replaces: nothing yet. It will replace the Side navigation and the Top navigation in the app's frames, one frame at a time
---

# Top bar

One bar across the top that holds the places of the app as plain words, with a number beside a word when something there waits for the person. Under the row is a band with the places of the open group, or the page's name. On a phone the top row is two lines and both rows scroll sideways. Measuring which words fit and hiding on scroll are the page's job; the bar gives them their look.

The Side navigation and the Top navigation stay as they are until every frame has moved.

## Anatomy

1. **Bar** (`pp-top-bar`): two rows that stick to the top as one piece, raised surface, a 1px border below. On a computer 100px and that border: the top row (`pp-top-bar__row`) is 56px (`--layout-topbar-height`) with its own 1px line inside, and the band is 44px. On a phone the top row is 89px and the whole bar 134px.
2. **Skip link** (`pp-top-bar__skip`): "Skip to main content", first in the bar, shown when focused. In an App shell that already has its skip link, keep one of the two.
3. **Logo** (`pp-top-bar__brand`): the company's logo box, linking home. See Company logo. On a computer the company's name may stand beside a picture logo (`pp-top-bar__name`, cut with dots at 180px); it goes before any word does (`pp-top-bar__name--out` keeps it measurable). A company without a picture has its name in the logo box.
4. **Words** (`pp-top-bar__nav`, `__list`, `__item`, `__word`): one navigation landmark named "Main", the same name as the Side navigation, with the same link names. No icons. A word may be shorter than the place's full name ("Documents" for "Documents to check"). `data-word` on the word repeats it, so the bold width is held.
5. **Count** (`pp-top-bar__count`): a plain number beside the word, violet, no pill. On a group word it is the total of its places.
6. **More** (`pp-top-bar__more`): on a computer, always the last word. It opens a Dropdown menu of the places the page has put there.
7. **Search** (`pp-top-bar__search`): an underline field with the "/" hint. Where there is nothing to type into yet and pressing it opens a panel, it is a `<button>` with the same look: its words (`pp-top-bar__search-label`, "Ask Batsi"), a number when something waits, and the hint.
8. **Settings**: one word at the far right of the landmark, drawn like the others.
9. **End** (`pp-top-bar__end`): after the landmark, the person's account (`pp-top-bar__account`, their short name and a chevron). The app's other buttons go here too.

10. **Band** (`pp-top-bar__band`): always there. In a group, a second navigation landmark (`pp-top-bar__places`) named after the group ("Hire"), with plain links drawn as `pp-top-bar__item`. Otherwise plain text with the page's name (`pp-top-bar__page`), or nothing.
11. **Chats** (`pp-top-bar__chats`): on a phone's Ask Batsi page only, a button at the right of the band, 44px high, that opens the chat list (`aria-expanded`, `aria-controls`).

## Phone

Under 768px the bar changes by itself; `pp-top-bar--phone` forces the same rules for docs and previews.

- The page draws the parts in the order they are seen, which is also the Tab order: skip link, logo, Ask Batsi, account, then the words with Settings last, then the band. Ask Batsi stands in `pp-top-bar__end`, outside the navigation "Main".
- First line: the logo (or the company's name, cut with dots), "Ask Batsi" with its number and without "/", and the person's first name. At least 12px between them.
- Second line: the words. There is no More. Both it and the band scroll sideways, with no scroll bar drawn.
- Everything that is tapped is at least 44px high. The logo's box stays 36px; the area to tap is 44px.
- `data-row-hidden="true"` on the bar slides the top row away and leaves the band. A computer ignores it. An inline sample drops the row instead of sliding.
- In an App shell the page's scroll padding at the top is the whole bar (134px), so nothing scrolled into view lands behind it.
- The page does the rest: choosing the space between words (16 to 28px) so the edge cuts a word, sliding the open word into view, hiding on scroll down and showing on scroll up, and keeping the row while keyboard focus or a menu is there.

## States

| State | How |
| --- | --- |
| Current page | `aria-current="page"`: bold, normal text colour, a 2px line under the word |
| Inside a group | The group's word has `aria-current="true"` and looks the same; the open place in the band has `aria-current="page"` |
| Current page is in More | The More button has `aria-current="true"` and the underline; a group listed in More has `aria-current="true"`, and only a place itself has `"page"` |
| Top row hidden (phone) | `data-row-hidden="true"` on the bar |
| Nothing waiting | No number and no hidden text. Never "0" |
| Hover | The word takes the normal text colour |
| Company colour | The line takes `--color-text-brand`, which the app sets to the company's colour only when that colour is safe on the page; otherwise violet. Numbers stay violet. Any company colour, pale ones too, also draws a 4px line along the top of the bar and a 10% tint on the band, from `--_company-header` |

## Behaviour

- The words never move when another becomes current: each holds the width of its bold form.
- From 768px up the words are one line. The page measures them and decides which are words and which are in More.
- The company's name beside the logo goes first. Then words move into More: those without a number from the right, then those with a number from the right. The first word never moves. More shows the sum of its numbers.
- More is a button that shows and hides a list of links (`aria-expanded`). Escape and a click outside close it, and focus goes back to the button.
- `/` focuses search, or presses the search button, from anywhere outside a field.
- The line fades in with `--motion-duration-fast`, which is 0 for people who ask for less motion.
- In an App shell with this bar and no Side navigation, the bar takes the top row across the whole width.
- Under 768px see Phone.

## Content

- A word is the name of the place, or its first word where the full name is long: "Today", "Documents", "People", "Hire".
- A number is the count of things waiting for the person, written in full.
- The account shows a short name; its accessible name is "Your account, {full name}".

## Accessibility

- A `<header>` landmark with one `<nav aria-label="Main">`. The band is a second `<nav>` named after the group only when it holds links; its text is not a heading.
- Tab order is the order on screen: the top row, then the band, then the page.
- A link's accessible name is the one the Side navigation has: the place's full name, then "{N} waiting" when it has a number ("Documents to check 12 waiting", "Offers 2 waiting"). Set it with `aria-label` whenever it differs from the visible word. No number and a full word: no label. Hidden text is not used: browsers put spaces round it.
- The search button is named by its words, or "Ask Batsi, 2 waiting" with a number, as the Top navigation names it, and has `aria-haspopup="dialog"` and `aria-expanded`.
- The current page is marked with `aria-current`, and shown by weight and the line, not by colour alone.
- More holds plain links, not a `role="menu"`, so they stay links to a screen reader.
- The skip link is the first thing Tab reaches.
- Both themes use tokens only.

## PrimeNG mapping

> **Reference only.** In the Angular app this component is built in `src/app/ds` without PrimeNG.

```ts
menubar: {
  root: { class: 'pp-top-bar', role: 'banner' },
  rootList: { class: 'pp-top-bar__list' },
  itemLink: { class: 'pp-top-bar__item' },
}
```

## In Naleko People today

The app has a Side navigation and a Top navigation. The places and who sees them come from the app's navigation table, which this bar reads too.

## Do and don't

- **Do** keep the link words and the landmark name the same as the Side navigation. **Don't** rename a place for the bar.
- **Do** say the number in the word's name. **Don't** use a pill or a coloured dot.
- **Do** keep the company colour to the top line, the band's tint, the line under the word and the logo. **Don't** fill the whole bar with it or colour the numbers.
- **Don't** add page actions to the bar. The page header holds the main button.
