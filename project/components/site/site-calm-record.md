---
name: Calm record
group: site
status: ready
classes: pp-site-calm-record
primeng: none (public site only, no PrimeNG)
wide: true
---

# Calm record

The signature of the calm look: time, what happened and who did it. The line that waits for a person is last. Part of the calm public site look Iggie approved on 2 January 2027. The older site parts stay until the last page has moved.

## Anatomy

`pp-site-calm-record` with a thick line on top, a head (`pp-site-calm-record__head`, `pp-site-calm-record__title`, `pp-site-calm-record__note`) and lines (`pp-site-calm-record__list`, `pp-site-calm-record__line`: `pp-site-calm-record__time`, `pp-site-calm-record__what`, `pp-site-calm-record__who`).

## States

`pp-site-calm-record__line--batsi` shows Batsi in green. `pp-site-calm-record__line--wait` is the line that waits for a person, set apart by a dark line.

## Behaviour

It stands still. Under 1024px the name of who did it moves under what was done.

## Content

Sample data only: John Doe, Jane Smith, "Candidate 3".

## Accessibility

Each time is a `time` element. Batsi is named in words, not only in colour.

## PrimeNG mapping

None. The public site does not use PrimeNG.

## In Naleko People today

Not on the site yet. The pages move over one card at a time.

## Do and don't

- Do: Put the waiting line last.
- Don't: Do not animate it here. The home page adds its one movement later, on this markup.
