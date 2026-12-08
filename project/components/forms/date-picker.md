---
name: Date picker
group: forms
status: ready
classes: pp-date-picker, pp-date-picker__panel, pp-date-picker__panel--with-time, pp-date-picker__calendar, pp-date-picker__times, pp-date-picker__time
primeng: DatePicker (p-datepicker, formerly p-calendar) — reference only (built without PrimeNG) — the app's date picker (`src/app/ds/forms/date-picker/`) is Naleko People's own calendar grid, following the WAI-ARIA date picker dialog pattern, placed with the Angular CDK overlay.
replaces: p-calendar with default theme, input type="date", dates shown as 2026-11-03 or 11/03/2026
---

# Date picker

A date picker takes one date. People can type it or pick it from a calendar. Dates always read like `3 Nov 2026`, never in numbers only, so nobody has to guess which is the day and which is the month.

## Anatomy

1. **Field**: a Text field with the date as text and a `calendar-days` action button at the right edge.
2. **Panel**: an overlay, `--radius-large`, `--elevation-surface-overlay`, `--elevation-shadow-overlay`.
3. **Header**: previous and next month buttons (`chevron-left`, `chevron-right`) around the month and year.
4. **Weekdays**: Monday first, two letters, `--font-body-small` in `--color-text-subtlest`.
5. **Day**: a 40px circle (44px on touch). Today has a ring; the chosen day is violet with white text; days from the next and previous month are dimmed.
6. **Footer** (optional): the rule that limits the dates ("Earliest start is today") and a "Today" link.

## States

| State | How |
| --- | --- |
| Field | All the Text field states: hover, focus, error, disabled, read only |
| Day hover | `--color-background-neutral-subtle-hovered` |
| Today | 1px `--color-border-bold` ring and bold figures, `aria-current="date"` |
| Chosen | `--color-background-brand-bold`, `--color-text-inverse` |
| In range | `pp-date-picker__day--in-range`: `--color-background-selected` between a start and end (leave requests) |
| Outside month | `--color-text-subtlest`; still choosable |
| Unavailable | `disabled`: `--color-text-disabled`. The footer says why. |
| Marked | `pp-date-picker__day--marked`: a dot under a public holiday or approved leave; the day's label says which |

## Behaviour

- Typing is always allowed. Accept `3 Nov 2026`, `3 November 2026`, `3/11/2026`, `03-11-2026` and `2026-11-03`; slashes and dashes are read as day, month, year. On blur, rewrite the value as `3 Nov 2026`.
- The calendar opens from the button, or with Alt + Down arrow in the field. It does not open on focus, so keyboard and screen reader users can just type.
- In the calendar, arrows move by day and week, Page Up and Page Down by month, Home and End to the start and end of the week, Enter chooses, Escape closes and returns focus to the field.
- Help text under the field turns the date into words: "Monday, in 12 days". This catches a wrong year or a weekend.
- Dates of birth are read from the SA ID number when there is one, and shown read only.
- Public holidays come from the person's country of work (South Africa, Zimbabwe or Zambia).
- On phone the panel opens as a bottom sheet.

## Content

- Format: `3 Nov 2026`. With a time: `Tue 17 Nov 2026, 14:30` (24-hour, true weekday). See "Date and time".
- Help says what the date is for and turns it into words: "Monday, in 12 days".
- Errors say what is wrong and show the format: "November has 30 days. Check the date, for example 30 Nov 2026." For a date before the limit: "The start date cannot be in the past. Choose today or later."
- Never put the format in the placeholder alone.

## Accessibility

- The field is a normal text input with a `<label for>`; the calendar is optional.
- The button has `aria-label` naming the field ("Choose start date"), `aria-haspopup="dialog"` and `aria-expanded`.
- The panel is `role="dialog"` labelled by the month title, which is a polite live region so month changes are announced.
- Days are buttons in a `role="grid"` with full labels: "Monday 23 November 2026". Today adds ", today" and `aria-current="date"`; the chosen day has `aria-pressed="true"` (or `aria-selected` on a grid cell).
- Weekday headings use `<abbr title>` with the full name.

## Date and time

One field that takes a day and a time, for things like an interview slot. It is the same Text field and `calendar-days` action; nothing else is added beside it.

**Anatomy.** The panel is the date picker's panel with the modifier `pp-date-picker__panel--with-time`. It holds the calendar (`pp-date-picker__calendar`: header, weekdays, days, optional footer) and a **Time list** (`pp-date-picker__times`): a listbox named "Time" with one option (`pp-date-picker__time`) per time, 24-hour, such as `10:00`. The page gives the list of times, so the part does not decide the steps. On screens wider than 767 px the Time list sits beside the calendar. Up to 767 px the panel is the bottom sheet described above, and the Time list sits under the calendar inside the sheet and scrolls inside itself, so nothing scrolls sideways at 390 px.

**Behaviour.**
- Typing is always allowed. Accept the date forms above, with an optional weekday in front (ignored, so a wrong weekday does not block a correct date) and an optional time after a comma or a space, as `10:00` or `9:30`. On blur, rewrite the value as `Tue 17 Nov 2026, 10:00`.
- The panel opens from the button, or with Alt + Down arrow, as for the date picker. Choosing a day keeps the panel open until a time is chosen; choosing a time keeps it open until a day is chosen. When both are set the panel closes and focus returns to the field. When only one is set, focus moves to the missing part. There is no Done button.
- In the Time list, Up and Down arrows move by one time, Home and End to the first and last, Enter or Space chooses, Escape closes and returns focus to the field.
- The value is a day plus a time (`10:00`), not one date with hours, so a time zone or summer-time shift in the person's browser cannot move the time.
- One message at a time under the field.

**Content.** The text reads `Tue 17 Nov 2026, 10:00`: short weekday, day, month, year, a comma, then the 24-hour time. The weekday is the true weekday of that date. A day with no time yet reads `Tue 17 Nov 2026`. The help text and error lines are written by the page that uses the field.

**Accessibility.** The action's name is "Choose date and time" (the field's label in lower case, as for the date picker), with `aria-haspopup="dialog"` and `aria-expanded`. The Time list is `role="listbox"` with `aria-label="Time"`; each time is `role="option"` with `aria-selected`. The calendar is as described for the date picker.

## PrimeNG mapping

> **Reference only.** The app uses no PrimeNG. Its date picker (`src/app/ds/forms/date-picker/`) is Naleko People's own calendar grid, following the WAI-ARIA date picker dialog pattern, placed with the Angular CDK overlay.

```ts
datepicker: {
  root: { class: 'pp-date-picker' },
  pcInputText: { root: { class: 'pp-text-field__input' } },
  dropdown: { class: 'pp-text-field__action' },
  panel: { class: 'pp-date-picker__panel' },
  header: { class: 'pp-date-picker__header' },
  title: { class: 'pp-date-picker__title' },
  pcPrevButton: { root: { class: 'pp-date-picker__nav' } },
  pcNextButton: { root: { class: 'pp-date-picker__nav' } },
  dayView: { class: 'pp-date-picker__grid' },
  weekDayCell: { class: 'pp-date-picker__weekday' },
  dayCell: { class: 'pp-date-picker__cell' },
  day: ({ context }) => ({
    class: ['pp-date-picker__day', {
      'pp-date-picker__day--today': context.date.today,
      'pp-date-picker__day--outside': context.date.otherMonth,
    }],
  }),
  buttonbar: { class: 'pp-date-picker__footer' },
},
```

Use `dateFormat="d M yy"` (gives `3 Nov 2026`), `firstDayOfWeek="1"`, `[showIcon]="true"` with `iconDisplay="input"`, and `[showOnFocus]="false"`. Wrap the input in a `div.pp-text-field` so it gets the box.

## In Naleko People today

Date inputs appear on the new employee registration form, the offer tab and the admin audit filters. Dates must show as "3 Nov 2026" everywhere, never `11/03/2026`, which South Africans read as 11 March.

## Do and don't

- **Do** show `3 Nov 2026`. **Don't** show `03/11/2026`, which half your readers will misread.
- **Do** let people type. **Don't** force them through the calendar for a date of birth in 1992.
- **Do** say why a date is unavailable. **Don't** grey out days with no reason.
