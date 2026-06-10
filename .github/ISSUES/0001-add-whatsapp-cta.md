# Add WhatsApp CTA for direct messaging

## Summary
Add a clear WhatsApp Call-To-Action (CTA) and direct-message link for the contact phone number +92 334 1944963. This lets users message the business directly from the site via WhatsApp.

## Background
- The site is live at: https://wahcantt-coasters-myey.vercel.app
- The contact number to expose via WhatsApp is: +92 334 1944963
- A temporary WhatsApp link was added in `src/app/contact/ContactContent.tsx` using `https://wa.me/923341944963`.

## Acceptance criteria
- A prominent WhatsApp CTA button appears on the contact page and/or the site header/footer (as agreed).
- The CTA opens WhatsApp (web or app) and starts a chat with the business number.
- Optional: pre-fill a message like "Hello, I want to book transportation for..."
- Links should open in a new tab and have `rel="noopener noreferrer"`.

## Implementation notes
Files to update:
- `src/app/contact/ContactContent.tsx` — add a dedicated CTA button with prefilled message
- Optionally `src/components/Header.tsx` or `FloatingCTA.tsx` to show persistent contact CTA

Example link format:
```
https://wa.me/923341944963
https://wa.me/923341944963?text=Hello%20I%20would%20like%20to%20book%20a%20trip
```

Testing steps:
1. Visit the contact page locally (`npm run dev`) or the deployed site.
2. Click the WhatsApp CTA — it should open WhatsApp Web or the WhatsApp app to start a chat.
3. Verify the prefilled message if provided.

## Priority
Medium — improves conversions and quick contact for customers.

## Notes
I added a local change referencing the WhatsApp link. If you want, I can:
- Add a visible WhatsApp CTA button with a prefilled message in the contact page.
- Add the CTA to the header or floating CTA for site-wide visibility.

---
*Automated note: created by assistant on behalf of the repo owner.*
