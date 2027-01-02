---
name: Calm top bar
group: site
status: ready
classes: pp-site-calm-bar
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm top bar

The bar at the top of every public page in the calm look. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

A white bar (`pp-site-calm-bar`) with a line under it. Inside, a row (`pp-site-calm-bar__row`): the logo (`pp-site-calm-bar__logo`), the menu words (`pp-site-calm-bar__nav`, `pp-site-calm-bar__item`), Log in (`pp-site-calm-bar__login`), one small button (`pp-site-calm-bar__go`) and, on a phone, the word Menu (`pp-site-calm-bar__menu-button`).

## States

Product pressed (`aria-expanded="true"`) is bold with a violet line under it. Focus shows the violet ring.

## Behaviour

It scrolls away with the page. Under 1024px the menu words and Log in move into the Menu. Under 360px the button moves out as well.

## Content

"Product", "Ask Batsi", "Integrations", "Resources", "Company", "Log in", "Book a demo" and "Menu".

## Accessibility

A `header` with a `nav` named "Main". Every control is at least 44px high.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Use it once, at the top of the page.
- Don't: Do not add a second button, a shadow or a blur, and do not pin it to the screen.
