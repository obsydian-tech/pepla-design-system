---
name: Mark
group: status
status: ready
classes: pp-mark, pp-mark--late, pp-mark--soon, pp-mark--wrong, pp-mark--notice
primeng: none (plain Angular template)
replaces: coloured labels at the end of a table row
---

# Mark

An icon and a few words in plain text, for a list made of lines. It says the same as a Lozenge without the pill.

## Anatomy

1. **Icon**: 16px, from the vocabulary.
2. **Words**: always there, next to the icon.

## Appearances

| Class | Icon | Use |
| --- | --- | --- |
| `pp-mark--late` | `clock-alert` | Late or over time: "Late by 2 days", "19 days over" |
| `pp-mark--soon` | `clock` | Due soon: "Due in 1 day", "Reply today" |
| `pp-mark--wrong` | `octagon-alert` | Something does not match |
| `pp-mark--notice` | `door-open` | A person on notice |
| (default) | `lock` | Only some people can see it: "Limited" |

For a deadline in a card or a table use the Deadline chip, which is red when late. Use a mark only in a list made of Lines.

## States

| State | How |
| --- | --- |
| On track | No mark: plain words |
| Long words | They wrap beside the icon |

## Behaviour

- A mark does nothing when tapped. The line around it opens the item.

## Content

- Say the time in words: "Late by 2 days". Never a colour or a date alone.

## Accessibility

- Late and due soon have different icons and different words, so colour is never the only sign.
- The icon is decorative; the words are read.

## PrimeNG mapping

None. Plain markup.

## In Naleko People today

Tables use a Lozenge. They keep it until their page moves to lines.

## Do and don't

- **Do** use one mark at the end of a line. **Don't** mix marks and lozenges in one list.
- **Do** leave a line that is on track unmarked. **Don't** mark everything.
