---
name: Calm section
group: site
status: ready
classes: pp-site-calm, pp-site-calm-wrap, pp-site-calm-section, pp-site-calm-facts
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm section

A heading with its lines beside it. This file also holds the white ground every calm part sits on (`pp-site-calm`) and the content width (`pp-site-calm-wrap`). Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

`pp-site-calm-section` > `pp-site-calm-wrap` > `pp-site-calm-section__grid`: the heading side (`pp-site-calm-section__head`, `pp-site-calm-section__title`, `pp-site-calm-section__text`, a link) and the body (`pp-site-calm-section__body`). `pp-site-calm-section__grid--stacked` puts the body under the heading for wide content. Short facts go in `pp-site-calm-facts` > `pp-site-calm-facts__fact` (`pp-site-calm-facts__name`, `pp-site-calm-facts__text`).

## States

Side by side, or stacked.

## Behaviour

One column under 1024px. The parts follow the width of `pp-site-calm`, not the window, so a phone sized frame lays out as a phone.

## Content

A heading says what the section shows, in one sentence.

## Accessibility

Each section heading is an `h2`, each fact an `h3`.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Use space and a line to separate things.
- Don't: Do not put a section or a fact in a box, and do not add a small label above a heading.
