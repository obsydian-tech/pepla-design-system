---
name: Reply address
device: desktop and phone
order: 43
source: none yet in the app: new screens from the multi-company journey 10 (the Administrator's reply address and the public confirmation page), card NH-394 step C
---

# Reply address

Two pages, each at desktop and phone size (390 wide): the Administrator's Reply address page at `/admin/reply-address`, and the public page at `/reply-address` that the confirmation email opens. Drawn before the live pages are built. Sample company: Mokoena Logistics. Uses card, icon tile, text field, lozenge, inline message, button, page header, side navigation and top navigation, and the sign-in page layout.

## Screens

| Screen | Device | What it shows |
| --- | --- | --- |
| Reply address | desktop, phone | Journey 10 step 1. The card with the note, the "Reply address" field and "Send confirmation link" |
| Reply address, none yet | desktop, phone | Journey 10 step 4. "No reply address yet.", the email footer line and "Add a reply address" |
| Reply address, waiting for confirmation | desktop, phone | Journey 10 step 3. The "Waiting for confirmation" lozenge and "Until it is confirmed, replies are not read." |
| Reply address, confirmed | desktop, phone | Journey 10 step 3. The "Confirmed 12 Dec 2026" lozenge |
| Confirm your reply address | desktop, phone | The public page: the company name, one button "Confirm this address", no menu |
| Confirm your reply address, link expired | desktop, phone | The public page when the link has expired: no button |

"Reply address" is also a new item in the Administrator's Admin menu, after Company and branding. The menu item is shown to Administrators only.

## Words

- **Drawn by the project lead (journey 10, still to confirm):** the page heading, menu item, card heading and field label "Reply address"; the card note; "Send confirmation link"; "Waiting for confirmation"; "Until it is confirmed, replies are not read."; "Confirmed {date}"; "No reply address yet."; the footer line; "Add a reply address".
- **Proposed (Q-394.3, recommended wording, not yet approved):** on the public page, the heading "Confirm your reply address" and the button "Confirm this address" (reused from the confirmation email), and for an expired link "This link has expired" and "Links work once and for 7 days." (today's link-expired words, without the line about asking someone for a new one).
- **No wording yet (Q-394.3, Q-394.4), so not drawn:** the public page for a link already used or not available, the page after a successful confirmation, the remove button, changing an address while the old one stays in use, a bad address, the daily limit and a send that failed.
- "Until it is confirmed, replies are not read." and the email footer line show on the live page only once the emails change (card NH-394 step B is in develop).

## Where this changes today's app

- **A new page.** Today the app has no Reply address page or route.
- **The public page uses the sign-in page layout.** The company's own logo box is not drawn on it: the company logo part says it is not shown on public pages. The company shows as its name under the title, as on Set your password. The company colour on this page's button is left to the card that reads the company's look.
