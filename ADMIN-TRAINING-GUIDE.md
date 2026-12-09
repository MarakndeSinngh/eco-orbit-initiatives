# Eco-Orbit Initiatives — Website Admin & Launch Guide

## Website pages
- Home: `/`
- Services: `/services.html`
- Certifications & Compliance: `/compliance.html`
- Book a Pickup / Contact: `/pickup.html`
- About the Founder: `/founder.html`

## Before announcing the pickup form
The form UI is ready, but email + Google Sheets delivery is not active until the Google Apps Script connection is configured.

### Google Sheets + email setup
1. Sign in to the Google account that should own the pickup register.
2. Open https://script.google.com and create a standalone Apps Script project.
3. Copy the contents of `scripts/GoogleAppsScript.gs` into `Code.gs`.
4. Run `setup()` once and approve Google Sheets and Mail permissions. This creates a spreadsheet named **Eco-Orbit Pickup Requests**. The execution log shows its URL.
5. In Apps Script: Project Settings → Script Properties, add:
   - `API_TOKEN`: the private token supplied by the website administrator.
6. Deploy → New deployment → Web app:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Copy the Web app URL ending in `/exec`.
8. In Vercel → Project → Settings → Environment Variables, add:
   - `GOOGLE_APPS_SCRIPT_URL`: the Web app URL
   - `GOOGLE_APPS_SCRIPT_TOKEN`: the same private token used in Script Properties
   Add to Production (and Preview if required), save, then redeploy.
9. Submit a test pickup request. Confirm the row appears in the sheet and the notification arrives at **ecoorbitinitiatives@gmail.com**.

Do not put the API token in frontend HTML or JavaScript. Do not share the public Google Sheet with website visitors. Give sheet access only to authorised staff.

## Compliance documents
Upload only current documents that the named organisation or processing partner is legally entitled to display. For each file, verify:
- Legal entity / certificate holder
- Issuing authority
- Authorization / certificate number
- Covered activity and waste category
- Site / state / jurisdiction
- Issue and expiry dates
- Whether the document permits public display

The compliance page currently shows “Document awaited” placeholders. Replace them only after the relevant PDFs and details are supplied and verified.

## Impact counter
Do not replace the “—” values with estimates. Publish weights, counts and outcomes only when supported by dated weighment slips, recycler acknowledgements, collection records or other auditable evidence. Keep a source and reporting period for every figure.

## Routine content edits
- Home page content and navigation: `src/main.jsx`
- Home page styling: `src/styles.css`
- Services page: `public/services.html`
- Compliance page: `public/compliance.html`
- Pickup form and contact map: `public/pickup.html`
- Shared inner-page styles: `public/pages.css`
- Founder profile: `public/founder.html`

## Suggested 20-minute admin handover call
1. 5 min — navigate the five pages and check mobile layout.
2. 5 min — update a heading, paragraph and contact detail.
3. 5 min — replace a resource / certificate document and verify the link.
4. 5 min — submit a test pickup request and check the Google Sheet + email.

## Operational note
The website describes coordination and support pathways. Do not imply that Eco-Orbit itself holds a CPCB/SPCB authorization, operates a recycling plant, or performs certified data destruction unless current documentation supports that claim. Identify the actual authorised downstream partner and service scope in each proposal.
