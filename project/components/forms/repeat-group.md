---
name: Repeat group
group: forms
status: ready
classes: pp-repeat-group, pp-repeat-group__item, pp-repeat-group__legend, pp-repeat-group__remove, pp-repeat-group__footer, pp-repeat-group__limit, pp-repeat-group--lines
primeng: none (plain Angular template with an item template)
replaces: nothing yet; the employee record screens are new
---

# Repeat group

The same small set of fields, once or several times: emergency contacts are the first use. The person adds another item or removes one, and the headings keep their numbers in order. The part holds no field of its own; the screen puts its fields in each item.

## Anatomy

1. **Item** (`pp-repeat-group__item`): a `fieldset` with a bordered frame.
2. **Heading** (`pp-repeat-group__legend`): the `legend`, "{item} {n}": "Emergency contact 1".
3. **Remove** (`pp-repeat-group__remove`): a small subtle button with a trash icon, on the heading row, from the second item on.
4. **Fields**: the screen's own Fields (Field, Text field, Form layout rows).
5. **Footer** (`pp-repeat-group__footer`): the **Add another {item}** button, or, at the limit, a line (`pp-repeat-group__limit`) in its place.

## Appearances

| Case | What shows |
| --- | --- |
| One item | The item and Add; no Remove (there is always at least one) |
| Several items | Each with Remove, then Add |
| At the limit | The items, and "You can add up to {max}." instead of Add |

## States

| State | How |
| --- | --- |
| Adding | A new empty item at the end; focus moves to its first field |
| Removing | The item goes; focus moves to the heading of the item before it, or the first item left |
| Renumbering | Headings renumber after a remove: with three items, removing item 2 turns item 3 into "Emergency contact 2" |

## Behaviour

- Items stay in the order they were added.
- Remove's accessible name is "Remove {item} {n}": "Remove emergency contact 2".
- An optional limit (`max`) takes the Add button away when reached and says why.
- Below 600px the Add button is the full width of the group. Remove stays on the heading row.

## Lines

`pp-repeat-group--lines`: no boxes, a thin line between one item and the next; Remove is a link button under the item's number, where the keyboard reaches it first.

## Content

- "Add another emergency contact" says what it adds. "Remove" is one word.
- "You can add up to 2." says why the button went.
- Item words are the screen's: the part only repeats them.

## Accessibility

- Each item is a `fieldset` and its heading is the `legend`, so a screen reader announces the item with every field.
- The group has a name (`aria-label` or `aria-labelledby`).
- The legend takes focus (`tabindex="-1"`) after a remove, so focus never falls to the page.
- Buttons are at least 44px tall on a touch screen.

## PrimeNG mapping

> **Reference only.** In the Angular app this component is built in `src/app/ds` without PrimeNG.

None. The part is plain `fieldset`s and Buttons.

## In Naleko People today

The app has no repeated field group. The onboarding form asks for one emergency contact.

## Do and don't

- **Do** keep at least one item. **Don't** let the last one be removed.
- **Do** say why Add is gone at the limit. **Don't** show it disabled with no reason.
- **Do** move focus after Add and Remove. **Don't** leave it on a button that no longer exists.
