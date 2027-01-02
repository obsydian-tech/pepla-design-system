---
name: Calm menu
group: site
status: ready
classes: pp-site-calm-menu
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm menu

The list under the top bar, opened by Product on a computer and by Menu on a phone. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

A full width panel (`pp-site-calm-menu`, hidden until asked for) with a list (`pp-site-calm-menu__list`) of entries (`pp-site-calm-menu__entry`): a name (`pp-site-calm-menu__name`) and a few words (`pp-site-calm-menu__hint`). On a phone a second list (`pp-site-calm-menu__list--more`) holds the other menu words and Log in.

## States

Closed (`hidden`) and open. A module with no page is plain words, not a link.

## Behaviour

It opens and closes at once, on a press. Escape, a press outside and following a link close it, and the keyboard goes back to the button that opened it.

## Content

The module names and their one line, as on the site.

## Accessibility

The button says whether it is open (`aria-expanded`) and points at the panel (`aria-controls`).

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Keep each entry to a name and one line.
- Don't: Do not slide, fade or float it, and do not add icons.
