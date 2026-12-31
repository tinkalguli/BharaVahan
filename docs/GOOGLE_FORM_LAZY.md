# Google Form — lazy setup (~2 minutes)

There is **no** real one-click form from the website (Google needs **your** account). This is the fastest path.

## Option A — Run a script (recommended)

Sign in with **tinkalmunu@gmail.com** (or the account that should own the form).

1. Open **[Google Apps Script](https://script.google.com)** → **New project**.
2. Delete the sample code. Paste everything from **`scripts/CreateBharaVahanGoogleForm.gs`** in this repo.
3. Save. Choose function **`createBharaVahanInquiryForm`** → **Run**.
4. **Authorize** when asked (Google account only).
5. **View → Logs** (or Executions → your run → Logs). Copy the `formId` and `entries` block.
6. Paste into **`src/config/site.ts`** under `googleForm`.
7. In the log, open the **form edit URL** → if you see **Publish**, publish the form so it accepts responses.
8. Run `npm run dev`, submit the site inquiry form once, check **Responses** in Google Forms.

Done. No manual “add 8 questions” or “view source for entry IDs”.

## Option B — Even lazier (no form yet)

Use **WhatsApp only** — already wired with your number. The inquiry section still works; the yellow config notice disappears once Option A is done.

## Option C — Manual

See [GOOGLE_FORM_SETUP.md](./GOOGLE_FORM_SETUP.md) if you prefer building the form by hand in [forms.google.com](https://forms.google.com).