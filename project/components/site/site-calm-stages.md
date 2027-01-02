---
name: Calm stages
group: site
status: ready
classes: pp-site-calm-stages
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm stages

Hiring stages, side by side on a computer and one under the other on a phone. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

`pp-site-calm-stages` > `pp-site-calm-stages__stage`: a name with its count (`pp-site-calm-stages__name`, `pp-site-calm-stages__count`) and people (`pp-site-calm-stages__card`, `pp-site-calm-stages__detail`).

## States

`pp-site-calm-stages__detail--late` marks someone who needs a follow up.

## Behaviour

One column under 1024px, the stage name on the left. A stage with nobody keeps its name and count.

## Content

Stage names as in the app.

## Accessibility

Each stage name is a heading. The late mark is words.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Show the count beside the name.
- Don't: Do not draw columns as boxes, and do not allow dragging.
