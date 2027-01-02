---
name: Lines
group: data
status: ready
classes: pp-lines, pp-lines--second, pp-line, pp-line--task, pp-tools, pp-lines--days
primeng: none (plain Angular template)
replaces: tables, cards and number tiles on the list pages
---

# Lines

A list made of lines and space: no boxes, no column headings. Each line is a name, a few words about it, and one thing at the end. Groups put what needs doing first.

## Anatomy

1. **List**: `pp-lines`. It follows its own width, not the window: below 600px it takes the phone look.
2. **Group** (optional): `pp-lines__group` with `pp-lines__side` (a heading and a short note) and `pp-lines__body`. The body holds lines, a Description list (`pp-dl--lines`), or words and buttons in `pp-lines__text`. On a computer the heading stands on the left; on a phone it stands above the lines.
3. **Line**: `pp-line` in a `pp-lines__items` list, with `pp-line__main` and, optionally, `pp-line__end`.
4. **Name**: `pp-line__name`, and a Mark beside it when there is something to say about it ("Limited").
5. **Facts**: one or more `pp-line__facts`, each holding `pp-line__fact`. On a computer they run on with a dot between. On a phone each `pp-line__facts` starts a new row.
6. **Link that opens the item**: `pp-line__open`, once per line. Its tap area is the whole line.
7. **Second link** (optional): `pp-line__also`. It stands in the name's place above the link that opens the line (a document: the person's name, then the document), or in the last row of facts.
8. **Show all**: `pp-lines__more` under the lines.
9. **Row over the list**: `pp-tools` with a Search (`pp-search--line`) in `pp-tools__search`, Selects (`pp-select--plain`), and `pp-tools__links` at the right.

## Appearances

| Class | Use |
| --- | --- |
| `pp-lines` | The first list on a page. A strong line on top |
| `pp-lines--second` | A second list on the same page. A thin line on top |
| `pp-line--task` | Something that waits for the person: what waits, one sentence, one plain button. `pp-line__time` can stand in front, and `pp-line__under` holds single items, each with its own link |

## States

| State | How |
| --- | --- |
| Hover | The link that opens the line is underlined |
| Focus | The ring goes around the whole line |
| Loading | The same lines with Skeleton inside, and hidden words that say what loads |
| Nothing found, nothing yet, could not load | Empty state with `pp-empty-state--line`, in place of the list, or in the body of one group when only that group could not load |
| Company paused | The filled button and every button that changes something are left out. Lines, filters, search and pages still work |

## Behaviour

- A phone shows every fact a computer shows. Nothing is cut: long words wrap.
- By touch the second link is 44px high and never covers the link that opens the line.
- On a narrow list the button of a waiting line goes under its words.
- A `pp-line--task` opens nothing itself: its button or the links under it do.

## Days

`pp-lines--days`: history by day. Each date is a small heading beside what happened that day.

## Content

- The name is what people look for: a person, a question, a document.
- The end holds one thing: a date, a status in words, or a Mark.
- A group note is one short sentence.

## Accessibility

- Groups are `<section>` with an `<h2>`; lines are list items.
- Use one real link or button to open a line, never a button around the whole line.
- Tab order is the order seen.
- A link that only says "Open" gets a name that says what it opens, starting with "Open".

## PrimeNG mapping

None. Plain markup.

## In Naleko People today

List pages use Table, Card and Stat card. They keep them until their page moves to lines.

## Do and don't

- **Do** put what needs doing in the first group. **Don't** add column headings.
- **Do** keep one filled button, in the page header. **Don't** put a filled button in a line.
- **Do** keep every fact on a phone. **Don't** hide one to save a row.
