---
name: Request card
group: records
status: ready
classes: pp-request-card, pp-request-card--compact, pp-request-card__checks, pp-request-card__notes, pp-request-card__decide, pp-request-card__actions, pp-request-card__reason, pp-request-card__line
primeng: none (plain Angular template); Reason is a Textarea, buttons are Buttons
replaces: nothing yet; the employee record screens are new
---

# Request card

A change request that HR decides and the employee follows: "Thandi Mokoena asked to change the bank account". HR sees what it is now, what was asked for and the proof, and approves or declines. The employee sees the same request, smaller, with where it stands.

It is not the Agent proposal card. That one is Batsi's; a request comes from a person.

## Anatomy

**Full** (HR: Today, the record's Overview)

1. **Title** (`pp-card__title`): who asked to change what.
2. **Status** (`pp-lozenge`, in `pp-card__aside`): see Appearances.
3. **Line** (`pp-card__subtitle`): "Asked 10 Dec 2026, 18:40 · from My details". The part adds no words to the source; with no source the " · from …" is left out.
4. **Details**: a Description list with **Now**, **Asked for** and **Proof** (a Document row link). Values can be Masked fields.
5. **Checks** (`pp-request-card__checks`): a slot for Verification result and later check lines.
6. **Notes** (`pp-request-card__notes`): a slot for one note.
7. **Decide** (`pp-request-card__decide`, only when HR may decide): **Reason, if you decline** (Textarea), then **Approve** and **Decline**.

**Compact** (`pp-request-card--compact`: Today list, top of My details)

1. Title and status.
2. One line (`pp-request-card__line`).
3. Actions (`pp-request-card__actions`): one the screen names ("Open", "View") and optionally "Cancel request".

## Appearances

| Status | Lozenge | Icon |
| --- | --- | --- |
| Waiting for HR | information | `info` |
| Approved | success | `circle-check` |
| Declined | neutral | `circle-x` |
| Cancelled | neutral | `circle-slash` |

No request status is ever red. A decline is an answer, not an error.

## States

| State | How |
| --- | --- |
| Decide | Approve and Decline show only when HR may decide; otherwise there are no actions |
| Deciding | The pressed button is in its working state (`aria-busy="true"`) and neither emits again until the screen answers |
| Failed | "This could not be saved. Your changes are still here. Try again." The reason typed stays |
| No reason | "Write a reason to decline." under the Reason box; nothing is sent |
| Declined | A line "Reason: {reason}" |

## Behaviour

- Decline with an empty or spaces-only reason sends nothing and shows the line under the box. With a reason it sends the trimmed text.
- Approve sends once.
- Both buttons work until the screen answers that the decision is done or failed.
- Below 600px Now and Asked for stack, and Approve and Decline stack, each the full width, Approve first.
- The compact card's actions send once each.

## Content

- Words: "Waiting for HR", "Approved", "Declined", "Cancelled", "Now", "Asked for", "Proof", "Reason, if you decline", "Reason: {reason}", "Approve", "Decline", "Cancel request".
- Dates are in full: "10 Dec 2026, 18:40".
- Never "Pending". Say who it is waiting for.

## Accessibility

- The card is labelled by its title.
- The status is a word and an icon, never colour alone.
- The Reason box has a visible label, and the error is linked to it.
- The failure message has `role="alert"`.
- Buttons are at least 44px tall on a touch screen.

## PrimeNG mapping

> **Reference only.** In the Angular app this component is built in `src/app/ds` without PrimeNG.

None. The part is a Card, a Description list, a Textarea and Buttons.

## In Naleko People today

The app has no change requests. Today shows Batsi's proposals in the Agent proposal card.

## Do and don't

- **Do** show what it is now next to what was asked for. **Don't** make HR open the record to compare.
- **Do** ask for a reason when declining. **Don't** let a decline go with none.
- **Don't** use this card for something Batsi proposes.
