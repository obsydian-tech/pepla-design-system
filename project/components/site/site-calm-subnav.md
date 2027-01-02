---
name: Calm links within a page
group: site
status: ready
classes: pp-site-calm-subnav
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm links within a page

The row of links to the parts of a product page. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

A `nav` (`pp-site-calm-subnav`) with a row (`pp-site-calm-subnav__list`) of links (`pp-site-calm-subnav__link`).

## States

The part being read has `aria-current="true"`: bold with a violet line.

## Behaviour

On a phone the row scrolls sideways. The page script marks the current link.

## Content

A few words each, as on the site.

## Accessibility

The `nav` is named "On this page".

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Link in the order of the page.
- Don't: Do not pin it with a blur or a pill behind the current link.
