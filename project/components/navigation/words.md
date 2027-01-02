---
name: Filter words
group: navigation
status: ready
classes: pp-words, pp-words__word, pp-words__text, pp-words__count
primeng: none (plain Angular template)
replaces: filter chips and boxed number tiles above a list
---

# Filter words

Words with numbers above a list made of lines: "All 12, Needs a look 4". Each narrows the list. One is open at a time.

## Anatomy

1. **Row**: one line with a thin line under it.
2. **Word**: `pp-words__text`. Repeat the word in `data-word`: it holds the bold width, so nothing moves when another word opens.
3. **Number** (optional): `pp-words__count`, any text, such as "2 000+". Leave the element out when there is no number.

## States

| State | How |
| --- | --- |
| Open | `aria-pressed="true"` on a button, `aria-current="true"` on a link, or `aria-selected="true"` on a tab: bold, with a 2px line in the company's safe colour |
| Hover | Full-strength text |
| Focus | The ring, drawn inside the word so the row does not cut it |
| Numbers still loading | The word without a number |
| Too many for the row | The row scrolls sideways, without a scrollbar |

## Behaviour

- Exactly one word is open. Opening a word updates the list and the address.
- The page brings the open word into view when the row scrolls.
- Every word is 44px high and at least 44px wide.

## Content

- One to three plain words. The first is "All", or the group people need first.
- A number too big to count is capped: "2 000+".

## Accessibility

- The row is `role="group"` with a name that says what it narrows: "Show documents". For the tabs of a record use `role="tablist"` and `role="tab"`.
- Bold and the line mark the open word, not colour alone.

## PrimeNG mapping

None. Plain markup.

## In Naleko People today

Lists use tabs, drop-down filters and number boxes. They keep them until their page moves to lines.

## Do and don't

- **Do** use one row of words per page. **Don't** add a second row: make it a plain choice (Select) beside the search.
- **Do** leave a number out when the app does not count it. **Don't** show 0 while it loads.
