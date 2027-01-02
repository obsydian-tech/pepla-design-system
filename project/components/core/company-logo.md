---
name: Company logo
group: core
status: ready
classes: pp-company-logo
primeng: none
replaces: nothing: the first place a company's own logo is drawn in the frame
---

# Company logo

A company's own logo in a small white box. It leads the header of a company's frame, in the side menu on a desktop and in the top bar on a phone. If the company has not added a logo, the box shows the company's name as text instead.

## Anatomy

1. **Box** (`pp-company-logo`): a white box with a 1px border (`--color-border`) and `--radius-medium` corners. It is white in both themes: it carries `data-theme="light"` so a logo drawn for a white page stays readable in dark theme.
2. **Image** (`pp-company-logo__image`): the company's one logo, scaled to fit inside the box without stretching and never cropped (`object-fit: contain`). Its text alternative is "{company name} logo".
3. **Name** (`pp-company-logo__name`, with `pp-company-logo--text`): in the header, shown only when there is no logo (on the plain Sign-in page the name always shows, as text beside the box, and wraps). One line in the heading font, weight 800; a long name ends in an ellipsis, and the full name is in a `title`.
4. **Sample mark** (`pp-company-logo__mark`): only in these docs and the kits, where a Lucide icon stands in for a company's picture, because the design system draws no raw images. The one exception is the Sign-in and invite kit, which has two drawn sample pictures, one wide and one tall, to show the fit. `--_mark` gives a sample its own colour.

## Sizes

| Class | Box | Use |
| --- | --- | --- |
| (default) | 36px high, up to 180px wide, 4px by 8px padding | The header: side menu and top bar |
| `pp-company-logo--large` | 48px high, up to 240px wide, 6px by 10px padding | Set-up and preview pages |

The sizes are the same on a phone and on a desktop.

## States

| State | How |
| --- | --- |
| With a logo | The image, centred in the box |
| No logo | `pp-company-logo--text`: the company name as text |
| Link | When the box links to the person's home, the link's name is "{company name} home". Hover does not change its colour; focus shows the standard ring |

## Behaviour

- It links to the person's home page, as the Naleko mark did before, when it sits in the top bar on a phone. In the side menu it is part of the company switcher.
- It never grows: a long name or a wide picture stays inside the box.
- Before sign-in it shows only on the plain Sign-in page, when the company is known from an invite link or from this device. The name stands beside it as text, so the picture has an empty text alternative there. With no logo, the name stands alone, without the box. It is not shown on the public pages.

## Content

- The image's text alternative is "{company name} logo"; the link's name is "{company name} home".
- No words are drawn on the box other than the company's own name.

## In Naleko People today

The app draws no company logo anywhere in its frame today: the side menu shows the Naleko People mark, the wordmark and the company name, and the phone top bar shows the mark. The company's own logo is only an upload on the Admin branding card.

## Do and don't

- **Do** show one logo only. **Don't** put a second logo or a Naleko mark beside it after sign-in.
- **Do** ask for PNG or JPG, up to 1 MB. **Don't** accept other file types.
- **Do** keep the box white in both themes. **Don't** colour the box or stretch the picture to fill it.
- **Do** show the company's name as text when there is no logo. **Don't** draw a placeholder picture.
- **Do** show it on the plain Sign-in page when the company is known. **Don't** guess a company, and **don't** show a company's colour there.

## Accessibility

- The image has the text alternative "{company name} logo". Where the box links home, the link is named "{company name} home" and the image's alternative stays "{company name} logo".
- The name text (no logo) is plain text, so it is read as it is shown.

## PrimeNG mapping

None. Use the markup from the examples in an Angular component.

```html
<a class="pp-company-logo" href="/" data-theme="light" aria-label="Mokoena Logistics home">
  <img class="pp-company-logo__image" src="{logo address}" alt="Mokoena Logistics logo">
</a>
```
