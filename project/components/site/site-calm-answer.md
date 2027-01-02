---
name: Calm question and answer
group: site
status: ready
classes: pp-site-calm-ask
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm question and answer

Pick a question to Batsi, read the answer, then the step that waits for a person. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

`pp-site-calm-ask` on the section: questions (`pp-site-calm-ask__questions`, `pp-site-calm-ask__question`) and answers (`pp-site-calm-ask__answers`, `pp-site-calm-ask__answer`). An answer is a record with lines and, under them, `pp-site-calm-ask__confirm` with the question to HR (`pp-site-calm-ask__prompt`) and one small button.

## States

The chosen question is bold (`aria-pressed="true"`), the others underlined. One answer shows.

## Behaviour

A press shows that answer at once. The first answer is in the page, also without script. Nothing changes by itself.

## Content

The questions and answers on the site today.

## Accessibility

The answers sit in an `aria-live="polite"` region. The questions are a named group of toggle buttons.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: End an answer with the step a person decides.
- Don't: Do not type the answer out letter by letter or show a loading dot.
