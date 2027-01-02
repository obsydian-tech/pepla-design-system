---
name: Calm days
group: site
status: ready
classes: pp-site-calm-days
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm days

One week of leave: the days taken underlined, a public holiday struck through. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

`pp-site-calm-days` > `pp-site-calm-days__day` with its number (`pp-site-calm-days__date`). `pp-site-calm-days__day--on` is a day taken, `pp-site-calm-days__day--holiday` a public holiday.

## States

Taken, holiday, neither.

## Behaviour

It stands still.

## Content

The lines under the week say in words what the marks show.

## Accessibility

The marks are repeated in words beside the week, so colour and line are not the only sign.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Show seven days.
- Don't: Do not build a month picker out of it.
