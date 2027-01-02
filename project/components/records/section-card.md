---
name: Section card
group: records
status: ready
classes: pp-section-card, pp-section-card__form, pp-section-card__fields, pp-section-card__message, pp-section-card__actions, pp-section-card__note, pp-section-card--line
primeng: none (plain Angular template); fields are Text field, Select and Date picker
replaces: nothing yet; the employee record screens are new
---

# Section card

One section of a person's record (Contact, Current job) that shows its values and switches, in place, to its fields when someone presses Edit. It is a Card with a Description list in view and a form in edit. No drawer: the person stays on the page and sees what they are changing.

## Anatomy

1. **Header**: the section heading and, on the right, the **Edit** button (`pp-button--default pp-button--small`, a pencil icon).
2. **View**: a Description list of the values. Hidden values use the Masked field.
3. **Edit**: a form with the section's fields (`pp-section-card__fields`) replacing the list.
4. **Message** (`pp-section-card__message`, optional): an Inline message above the fields or the list.
5. **Actions** (`pp-section-card__actions`): **Save** (primary) then **Cancel** (default).
6. **Note** (`pp-section-card__note`, optional): one quiet line under the values; its words are the screen's.

## Appearances

| State | What shows |
| --- | --- |
| Viewing | Heading, Edit button, the list of values |
| Editing | Heading, the fields, Save and Cancel; no Edit button |
| Saving | As editing, with Save in its working state |
| Save failed | As editing, with a danger Inline message at the top (`role="alert"`) |
| Changed elsewhere | As viewing, with a warning Inline message and the latest values |
| Not editable | As viewing, with no Edit button (a person who has left) |

## States

| State | How |
| --- | --- |
| Edit | The Edit button's name is "Edit" plus the heading in lower case, for example "Edit contact" |
| Saving | Save has `aria-busy="true"` and shows the spinner (rule 8); pressing it again does nothing |
| Failed | "This could not be saved. Your changes are still here. Try again." Every typed value stays, Save is usable again |
| Changed elsewhere | "Someone else changed this. Here is the latest." The next Edit starts from the latest values |

## Behaviour

- Edit swaps the list for the fields in the same card and puts focus on the first field.
- Cancel puts the list back, unchanged, and focus on Edit. Nothing is saved.
- Save sends the values once. The screen then reports the outcome: saved (the list comes back with the new values and focus on Edit), failed, or changed elsewhere.
- Only one section of a page is in edit at a time. That is the screen's rule, not the part's.
- A section the person may not edit has no Edit button at all.
- Below 600px Save and Cancel stack, each the full width of the card, Save above Cancel.

## Line

`pp-card pp-section-card pp-section-card--line`: a section of a page about one person, without a box. The heading, then Edit (a link button) under it, on the left; facts or fields on the right; at 599px or less the heading sits above. Put sections straight after each other inside one plain wrapper, so the first takes the strong line. Save is the filled button, Cancel a link button, an error sits under its field, and `pp-section-card__note` says why editing is not allowed. A section with nothing to edit (CV, Documents, Risk check) uses the same part.

## Content

- The heading names the section in plain words: "Contact", "Current job".
- Button words are Edit, Save and Cancel. Never "Update" or "Submit".
- Say what failed and what to do, and that nothing typed is lost.

## Accessibility

- The Edit button's accessible name carries the section: "Edit contact".
- The form has an `aria-label` that is the heading.
- The failure message has `role="alert"` so it is read out when it appears; focus stays where it was.
- Moving focus is part of the behaviour: first field after Edit, Edit after Cancel or a saved change.
- Buttons are at least 44px tall on a touch screen (the Button rule).

## PrimeNG mapping

> **Reference only.** In the Angular app this component is built in `src/app/ds` without PrimeNG. The mapping describes the behaviour to match; it is not a dependency.

None. The part is a Card, a Description list and a form. Inputs and outputs take plain values.

## In Naleko People today

The app has no record screen after onboarding, so there is nothing to replace. HR's onboarding detail page edits through separate dialogs.

## Do and don't

- **Do** edit in place. **Don't** open a drawer for a few fields.
- **Do** keep what the person typed when a save fails. **Don't** clear the form.
- **Do** hide the Edit button when the person may not edit. **Don't** show it disabled.
