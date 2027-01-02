---
name: Pipeline board
group: records
status: ready
classes: pp-pipeline, pp-pipeline--lines, pp-pipeline__move, __more, __card-note, __alert-wide, __alert-narrow, pp-pipeline__card-actions, pp-pipeline__picker, __board, __column, __column--current, __column--drop-target, __column-header, __column-name, __column-alert, __column-alert--warning, __cards, __card, __card--dragging, __handle, __card-body, __placeholder, __empty
primeng: none for the board; Angular CDK drag and drop (cdkDropList, cdkDrag); Menu (p-menu) for the move menu
replaces: the pipeline page's kanban view
---

# Pipeline board

A kanban board of hiring stages for one role. Each column is a stage with a count and a warning when people wait too long; each card is a candidate. People move a card by dragging it or with the "Move" button. On a phone the board becomes a stage picker and one list.

## Anatomy

1. **Board** (`__board`): an `<ol>` of columns, in stage order. It scrolls sideways when the columns do not fit.
2. **Column** (`__column`): header with the stage name, a `pp-badge` count and, when needed, an alert line (`__column-alert`): "1 interview feedback overdue", "1 waiting over 5 days".
3. **Cards** (`__cards`): a `<ul>` of candidate cards, or an empty line "No one yet".
4. **Card** (`__card`): a drag handle (`grip-vertical`), `pp-person` with the name as a link and one meta line, at most one lozenge (a deadline, a status, or an agent lozenge), a "Move" icon button (`arrow-right-left`, named "Move {first name}") and, when the page gives the board a card menu, a "More actions" icon button (`ellipsis`, named "More actions for {first name}") beside it. Both sit in `__card-actions`.
5. **Stage picker** (`__picker`, phone only): a select listing each stage with its count.
6. **Live region**: a hidden `aria-live="polite"` element that announces moves.

## States

| State | How |
| --- | --- |
| Column at rest | `__column`: the column is white (the surface colour) with a 1px border like the cards; on a phone the list has no background and no border |
| Card at rest | Raised surface, 1px border; hover darkens the border |
| Dragging | `__card--dragging`: selected border and overlay shadow (use as `cdkDragPreviewClass`) |
| Placeholder | `__placeholder`: dashed box where the card will land (`*cdkDragPlaceholder`) |
| Drop target | `__column--drop-target`: selected border and wash on the column under the card (`cdk-drop-list-receiving`) |
| Column warning | `__column-alert` (danger, `clock-alert`) when something is overdue; `--warning` (`clock`) when people wait longer than the stage's limit |
| Empty column | `__empty`: "No one yet" |
| Phone | Below 480px: the picker shows; only `__column--current` shows, as a plain list; handles hide |

## Behaviour

- **Drag**: pick a card up by its handle or body and drop it in another column. A drop never moves the card: the card stays where it was and the Move dialog opens with the column it was dropped on in "Move to". The card moves only when a reason is given and the screen saves the move.
- **Move button** (keyboard and phone): opens the same Move dialog, "Move {first name}", with "Move to" on the card's own stage. Cancel, Close and Escape leave the card where it was and return focus to the button.
- **Move dialog**: "Move to" (every stage, in order) and "Why? (required)" with the help "Saved with your name and the time." Moving to an earlier stage adds "Moving back a stage needs a reason too." The Move button stays off until there is a reason and a different stage.
- **More actions** (optional, per card): the page gives the board the menu items for a card (an id and a label each) and the board shows the button only when it has them. The button opens a Dropdown menu named "More actions for {first name}", aligned to the end. Picking an item closes the menu, returns focus to the button and reports the pick to the page (`cardAction`, with the card and the item's id). The board runs nothing itself: the page opens its own dialog, for example "Not hired" or "Cancel". With no items the button is not shown. The menu follows the Dropdown menu rules: Up and Down move, Escape closes, a danger item is last.
- The board asks the screen to move the card (`moveRequested`, with the reason) and the screen updates the stages after it saves. The board never changes them itself in this mode.
- Some moves need more: moving to Offer opens the offer form; moving to "Not hired" has its own dialog. The screen opens those after the Move dialog.
- Batsi never moves a card (rule 2). It may book interviews or chase interview feedback; those show as agent lozenges on the card.
- Every move is audited with who, when, from and to (rule 7).
- The stage picker on phone keeps the chosen stage when the person comes back.

## Content

- Stage names are short nouns: "Applied", "Interview", "Offer", "Hired".
- Column alerts count people and say the problem: "1 interview feedback overdue". Never "SLA breach".
- Menu items come from the page, in the page's words: verb plus object, sentence case ("Not hired", "Cancel"). The board has no words of its own for them.
- Card meta is one fact: "Applied 4 Nov", "Interviewed 3 Nov", or the place.
- One lozenge per card: the most urgent thing.

## Accessibility

- The board is an `<ol>` labelled with the role; each column is labelled by its heading.
- Dragging is never the only way: every card has a "Move" button named with the person ("Move Bongani"). The menu button is named the same way ("More actions for Bongani"). The Move dialog is a modal dialog named by its title; focus starts inside it and returns to the card's Move button on close.
- Counts have words for screen readers: the badge's hidden label (`pp-badge__label`, " candidates"), as on every badge.
- The live region announces each applied move.
- The phone picker is a real `<select>` with a visible label.

## PrimeNG mapping

PrimeNG has no board. Build it with Angular CDK drag and drop:

```html
<ol class="pp-pipeline__board" cdkDropListGroup>
  <li class="pp-pipeline__column" [class.pp-pipeline__column--drop-target]="receiving">
    <ul class="pp-pipeline__cards" cdkDropList [cdkDropListData]="stage.candidates" (cdkDropListDropped)="move($event)">
      <li class="pp-pipeline__card" cdkDrag cdkDragPreviewClass="pp-pipeline__card--dragging">
        <li *cdkDragPlaceholder class="pp-pipeline__placeholder"></li>
```

The Move dialog is a Modal dialog with a Select and a Textarea. The phone picker is a native select, or `p-select` with the Select pass-through.

## Lines look (`pp-pipeline--lines`)

The same board made of thin lines and space, for the new Pipeline page. Drag, the Move dialog, More actions and the spoken message after a move are unchanged.

| Part | Rule |
| --- | --- |
| Stages | Side by side, a thin line between them, one strong line on top. Each is at least 180px; when they do not fit, the board scrolls sideways. Works with five stages and with four |
| Header | Name and plain number. When people are over time, a line in words (`__column-alert--warning`). `__alert-wide` is the computer's words, `__alert-narrow` the phone's; give both or neither |
| Person | Name, facts, then a Mark: `pp-mark--late` or `pp-mark--soon`, icon and words. No avatar, grip or lozenge |
| Waiting decision | `__card-note`, one sentence on its own row |
| Actions | `__move`, the word "Move", named "Move {first name}". The other actions stay behind the ellipsis button beside it |
| Show all | `__more`. The page shows three people, longest wait first, then "Show all {n}". After that the column lists everyone and grows downward, and the line says "Show first 3". A person who was just moved is always shown, even as a fourth, so focus can return to their Move button |
| Above | Filter words, then `pp-tools`: search, and List and Board as links with the current one marked `aria-current="page"` (or buttons with `aria-pressed`) |
| Phone (the board 599px or less) | One stage at a time. The stages are `pp-words` in `__picker`, not a drop-down. The open stage has `aria-current="true"`, not `aria-pressed`: it chooses a view and is not a second row of filters |

In Angular, set `cdkDragPreviewContainer="parent"` on each card in this look, or the dragged preview leaves the board and shows the boxed card.

## In Naleko People today

- `pipeline-page.component.html` has a List and Kanban view toggle (list is the default). The kanban has 4 phase columns: Interview & Evaluation, Offer Stage, Accepted and Pre-Onboarding, each with a label, a sub-label and a count that turns to an alert style when a card is urgent.
- The comment in the template says "no drag-and-drop", and no file in `src/app` uses the CDK drag and drop module.
- Each kanban card is a `div` with `role="button"`, `tabindex="0"` and a click handler (no key handler in the template). It shows initials, name, role, a stage sub-label, sentiment and health pills, and an SLA bar coloured by `slaStatus`.
- The page header shows "{n} SLA breaches".

## Do and don't

- **Do** give every card a "Move" button. **Don't** make drag the only way to move.
- **Do** say what is late in the column header. **Don't** colour a whole column red.
- **Do** keep one lozenge per card. **Don't** stack health, sentiment and SLA pills.
