---
name: Employee record
device: desktop and phone
order: 41
source: none yet in the app: new screens from employee-record/design-pack/DESIGN-PACK.md part 4 and the v2 screens artifact
---

# Employee record

The screens of a person's record, drawn before any are built: HR's People list and a person's record, the same person on their own My details page, and a change request from the employee to HR.

Sample people are Sunbird Bakery's: Thandi Mokoena (an employee), Pieter van Wyk (her manager) and Naledi Sithole (HR).

## Screens

| Screen | Device | What it shows |
| --- | --- | --- |
| People | desktop, phone | Search and filters, the people table with a status for each person, Add a person, Upload staff, Export |
| Record, Overview | desktop, phone | The person header with a status, four tabs, a request waiting for HR, key facts, recent changes |
| Record, Job and pay | desktop, phone | The current job as a Section card, pay as a Hidden value, the job history as Dated history |
| Record, Documents | desktop, phone | Every document in one list: Batsi's check as the status, HR's decision under the name, one Open button |
| Change job | desktop | The Job and pay tab with the Change job drawer open (on a phone this is the Drawer's full-height sheet) |
| My details | desktop, phone | The employee's own page: an open request first, contact and emergency contacts they can edit, bank, identity, job, documents |
| Change bank account | desktop, phone | The form that sends a bank account change to HR, and what happens after |
| Bank change request | desktop, phone | The request as HR sees it: what it is now, what was asked for, the proof, Approve and Decline |

## Parts these screens use

- New: Section card, Repeat group, Dated history and Request card, and the record statuses on the Lozenge.
- Existing: Person header, Document checklist, Tabs, Table, Search, Select, Field, Textarea, Masked field, Description list, Inline message, Drawer, Breadcrumbs, Button.

## Notes

- The Personal tab is not drawn here. The card that builds it may add it.
- The Overview shows the onboarding panel only until a person is Active, and no panel for a module that is not built yet.
- Every Hidden value uses the Masked field: the number stays hidden until Show, and showing it is recorded.
- The kit draws the Request card's checks slot with one Batsi line. The bank change checks are drawn by the card that builds them.
