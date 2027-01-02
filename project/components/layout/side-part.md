---
name: Side part
group: layout
status: ready
classes: pp-side, pp-side__grid, pp-side__main, pp-side__aside, pp-side__section, pp-side__heading
primeng: none (plain Angular template)
replaces: a page made of stacked boxes
---

# Side part

A page with its main part on the left, a thin line down the middle, and short sections on the right.

## Anatomy

1. **Root** (`pp-side`) and **grid** (`__grid`).
2. **Main** (`__main`): a strong line on top, then the page's own content.
3. **Side** (`__aside`, an `aside` with a name): sections.
4. **Section** (`__section`): a heading (`__heading`), a few lines of text, at most one or two links.

## States

| State | How |
| --- | --- |
| Wide | Side part 272px on the right of a thin line |
| 759px or narrower (the part's own width) | Side part below the main part, under a strong line |

## Behaviour

- Reading and tab order is the main part, then the sections, on every width.

## Content

- A heading is a few words. Keep a section to what a person looks up while doing the main thing.

## Accessibility

- The side part is an `aside` with an `aria-label`. Section headings are real headings.
- Links and buttons in a section are 44px high by touch.

## PrimeNG mapping

None. Plain markup.

## In Naleko People today

The Question page stacks boxes. It moves to this with its page card.

## Do and don't

- **Do** put the most useful section first. **Don't** put the page's main button in the side part.
