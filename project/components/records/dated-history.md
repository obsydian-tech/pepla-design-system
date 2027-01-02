---
name: Dated history
group: records
status: ready
classes: pp-dated-history, pp-dated-line, pp-dated-line__range, pp-dated-line__body, pp-dated-line__title, pp-dated-line__meta, pp-dated-line__value, pp-dated-line__status, pp-dated-history--lines
primeng: none (plain Angular template with a line template)
replaces: nothing yet; the employee record screens are new
---

# Dated history

A list of lines that each hold for a stretch of time: the jobs a person has held, the pay they were on. Each line shows its date range, a title, and optionally a quiet second line and a Hidden value. The line that holds today says "Current"; a line that starts later says "Upcoming".

It is not the Timeline. The Timeline says who did what and when. This says what held from when to when.

## Anatomy

1. **List**: an ordered list, named by the screen ("Job history").
2. **Range** (`pp-dated-line__range`): "From 1 Sep 2026" or "1 Mar 2025 to 31 Aug 2026".
3. **Body**: **title** (`pp-dated-line__title`) and an optional **meta** line (`pp-dated-line__meta`): "Sales · Promotion".
4. **Value** (`pp-dated-line__value`, optional): a Hidden value, such as a salary in the Masked field.
5. **Status** (`pp-dated-line__status`): a Lozenge, on the Current and Upcoming lines only.

## Appearances

| Line | Range words | Lozenge |
| --- | --- | --- |
| Holds today, no end date | "From {start}" | Current: success, `circle-check` |
| Holds today, with an end date | "{start} to {end}" | Current: success, `circle-check` |
| Starts after today | "From {start}" | Upcoming: information, `info` |
| Ended before today | "{start} to {end}" | none |

## States

| State | How |
| --- | --- |
| Empty | The screen shows its own empty words; the part draws nothing |
| One future line | At most one Upcoming line is expected; the part shows what it is given |

## Behaviour

- Lines sit newest start date first.
- Dates are written in full with the year: "1 Sep 2026".
- "Today" is the South African date and comes in as an input, so a test can set it.
- At most one line is Current and at most one is Upcoming. The part shows what it is given and does not enforce the data rules.
- A Hidden value keeps the Masked field's Show behaviour, including the note that showing it is recorded.
- Below 600px the range sits above the title.

## Lines

`pp-dated-history--lines`: Current and Upcoming are an icon and a word without a pill.

## Content

- "Current" and "Upcoming" are the only status words.
- Title and meta are the screen's: "Senior Sales Consultant", "Sales · Promotion".
- Never "Present" or "To date" for an open line: "From 1 Sep 2026".

## Accessibility

- The list is an `<ol>` with an accessible name; each line is an `<li>`.
- The status is a word and an icon, never colour alone.
- A Hidden value keeps the Masked field's labels.

## PrimeNG mapping

> **Reference only.** In the Angular app this component is built in `src/app/ds` without PrimeNG.

None. The part is a list and a Lozenge.

## In Naleko People today

The app keeps no job history. A person's job is one line on the onboarding record.

## Do and don't

- **Do** put the newest start first. **Don't** sort by end date.
- **Do** show the range in full. **Don't** shorten to "Sep 26".
- **Do** use the Masked field for pay. **Don't** show a salary in a line.
