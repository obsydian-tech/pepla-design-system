---
name: Sign-in and invite
device: desktop
order: 0
source: features/login, lambda/createEmployee (welcome email), Cognito
---

# Sign-in and invite

The screens a person sees before they are inside Naleko People, each at desktop and phone size, built on the Sign-in page layout. HR signs in with an email and password; any address works, Gmail included. A new employee gets a welcome email with a link, sets their own password, and goes straight to their onboarding. A used or old link shows a page that says who can send a new one.

## Screens

Every page screen is drawn in the plain look, at desktop and phone size, and every one keeps its name. The five emails and "Set up two-step sign-in" keep today's card look: an email cannot use these parts, the card is about pages, and the two-step page is not drawn and not in the app yet. The interview feedback screens in the recruitment kit are not touched. Light and dark are the theme button of this page.

- **Sign in**. First time: no company is known, so "Naleko People" is at the top. Email and password, "Forgot your password?", and "New company? Get started" at the bottom. Uses sign-in page, field, text field, password, button, link.
- **Sign in, company known**. The company's logo and name at the top, "Sign in to Mokoena Logistics", and "Not Mokoena Logistics?" at the bottom. Uses sign-in page, company logo, field, text field, password, button, link.
- **Sign in, wrong password**, **Sign in, too many tries** and **Sign in, no connection**. The same page with one message above the first field. Uses sign-in page, section message, field, text field, password, button, link.
- **Sign in, use your invite link**. A neutral message: "Use the link in your invite email to set your password." Uses sign-in page, section message, field, text field, password, button, link.
- **Sign in, long company name**, **Sign in, wide logo**, **Sign in, tall logo** and **Sign in, no logo**. Samples that show a name of 100 letters wrapping, a logo scaled inside its box, and a name with no box. Uses sign-in page, company logo, button, link.
- **Reset your password**. The email, "Send code" and "Back to sign in". A second screen shows the "Too many attempts" message. Uses sign-in page, section message, field, text field, button, link.
- **Enter the code**. The 6-digit code as one input, a new password with its five ticks, "Send a new code (24s)" waiting, and "Use a different email". Further screens show a wrong code, an expired code, a new code sent (the neutral message), and a password that breaks a rule (ticks plus the field error). Uses sign-in page, field, text field, password, section message, button, link.
- **Sign in after reset**. Sign in with a success message that the password is changed. Uses sign-in page, section message, field, text field, password, button, link.
- **Create your company account**. The top says "Your company" until a name is typed, and the progress list shows Now, Next, Next, Next. Company name, country, your name, email, the terms tick, a place for the person check, and "Send me a code". Six more screens: with errors, company name not allowed, sign-up full for today, too many attempts, person check failed, something went wrong. Uses sign-in page, field, text field, select, checkbox, link, section message, button.
- **Sign-up code**. "Enter the code" for sign-up, progress Done, Now, Next, Next. Six more screens: wrong code (4 tries left), one try left, locked, code expired, already in use, something went wrong. Uses sign-in page, field, text field, section message, button, link.
- **Set your password, new company**. The last step of registering, progress Done, Done, Now, Next: the email read-only and a new password with its ticks. Uses sign-in page, field, text field, password, button.
- **Set your password**. The invited employee: the email filled in and read-only, a new password with its ticks. Uses sign-in page, field, text field, password, button.
- **Link expired**. No form; who can send a new link, and a line that offers "Sign in" to someone who already set a password. Uses sign-in page, section message, link.
- **Invite email**. The welcome email Ayanda Zulu gets, with one button to set a password, who sent it and when the link expires. Card look. Uses sign-in page, logo, button.
- **Company ready email**. The email the company's first Admin gets after Naleko switches the company on. Card look. Uses sign-in page, logo, button.
- **Set up two-step sign-in**. The first sign-in for an Admin: scan a code with an authenticator app, then enter the 6-digit code it shows, with the setup key as text. Card look. Uses sign-in page, QR code, field, text field, button.
- **Reset code email**, **Sign-up code email** and **Already have an account email**. The code emails (1 hour, and 15 minutes) and the email sent when the address already has an account, with a Sign in button. Card look. Uses sign-in page, logo, button.

Words in these screens were approved by Iggie on 28 Dec 2026. The new visible words were seen by Iggie on 2 Jan 2027.

## Where the redraw changes today's app

- **No password by email (onboarding improvement 4).** Today createEmployee makes a permanent password and the welcome email carries it. The redraw sends a one-time link that expires after 7 days, and HR can resend it.
- **One layout for every page before sign-in.** Today's login page has its own colours and layout; it now uses the Sign-in page component.
- **The emails keep the card look.** The pages before sign-in have the plain look.
- **Two-step sign-in for Admins.** Both user pools have it off today. The redraw makes every Admin set it up before the Admin area opens; the code is drawn on the page with the QR code component.
- **No work-email rule.** The email field is labelled "Email" and accepts any address, including Gmail and other personal addresses.
- **Reset your own password.** Today only an Admin can send a new link. The redraw lets anyone with a password reset it from Sign in with a code sent by email. The page says the same thing whether or not the email has an account, and a reset signs the person out everywhere else.
