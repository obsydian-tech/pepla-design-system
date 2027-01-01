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

One bar across the top that holds the places of the app as plain words, with a number beside a word when something there waits for the person. Under the row is a band with the places of the open group, or the page's name. This is the computer layout. The phone rows, measuring which words fit, and hiding on scroll are not part of it yet.

The Side navigation and the Top navigation stay as they are until every frame has moved.

## Anatomy

1. **Bar** (`pp-top-bar`): two rows that stick to the top as one piece, raised surface, a 1px border below. 100px and that border. The top row (`pp-top-bar__row`) is 56px (`--layout-topbar-height`) with its own 1px line inside; the band is 44px.
2. **Skip link** (`pp-top-bar__skip`): "Skip to main content", first in the bar, shown when focused. In an App shell that already has its skip link, keep one of the two.
3. **Logo** (`pp-top-bar__brand`): the company's logo box, linking home. See Company logo.
4. **Words** (`pp-top-bar__nav`, `__list`, `__item`, `__word`): one navigation landmark named "Main", the same name as the Side navigation, with the same link names. No icons. A word may be shorter than the place's full name ("Documents" for "Documents to check"). `data-word` on the word repeats it, so the bold width is held.
5. **Count** (`pp-top-bar__count`): a plain number beside the word, violet, no pill. On a group word it is the total of its places.
6. **More** (`pp-top-bar__more`): always the last word. It opens a Dropdown menu of the places the page has put there.
7. **Search** (`pp-top-bar__search`): an underline field with the "/" hint. Where there is nothing to type into yet and pressing it opens a panel, it is a `<button>` with the same look: its words (`pp-top-bar__search-label`, "Ask Batsi"), a number when something waits, and the hint.
8. **Settings**: one word at the far right of the landmark, drawn like the others.
9. **End** (`pp-top-bar__end`): after the landmark, the person's account (`pp-top-bar__account`, their short name and a chevron). The app's other buttons go here too.

10. **Band** (`pp-top-bar__band`): always there. In a group, a second navigation landmark (`pp-top-bar__places`) named after the group ("Hire"), with plain links drawn as `pp-top-bar__item`. Otherwise plain text with the page's name (`pp-top-bar__page`), or nothing.

## States

| State | How |
| --- | --- |
| Current page | `aria-current="page"`: bold, normal text colour, a 2px line under the word |
| Inside a group | The group's word has `aria-current="true"` and looks the same; the open place in the band has `aria-current="page"` |
| Current page is in More | The More button has `aria-current="true"` |
| Nothing waiting | No number and no hidden text. Never "0" |
| Hover | The word takes the normal text colour |
| Company colour | The line takes `--color-text-brand`, which the app sets to the company's colour only when that colour is safe on the page; otherwise violet. Numbers stay violet |

## Behaviour

- The words never move when another becomes current: each holds the width of its bold form.
- The page decides which places are words and which are in More. The bar measures nothing.
- A place with a number is not put in More.
- More is a button that shows and hides a list of links (`aria-expanded`). Escape and a click outside close it, and focus goes back to the button.
- `/` focuses search, or presses the search button, from anywhere outside a field.
- The line fades in with `--motion-duration-fast`, which is 0 for people who ask for less motion.
- In an App shell with this bar and no Side navigation, the bar takes the top row across the whole width.
- Below the computer widths the words wrap to a second line, so none is cut off. The phone layout is a later piece of work.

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
- **Do** keep the company colour to the line and the logo in this bar. **Don't** colour the whole bar or the numbers with it.
- **Don't** add page actions to the bar. The page header holds the main button.
