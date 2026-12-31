# Google Form inquiry setup

BharaVahan's inquiry form posts directly to Google Forms (no backend) using a hidden iframe.

**Want minimal effort?** Use **[GOOGLE_FORM_LAZY.md](./GOOGLE_FORM_LAZY.md)** — one Apps Script run creates all questions and prints `site.ts` config.

## 1. Create the form

In [Google Forms](https://forms.google.com), create a form with these fields (short answer unless noted):

| Field label   | Type        |
|---------------|-------------|
| Full name     | Short answer |
| Phone         | Short answer |
| Email         | Short answer |
| Pickup date   | Date        |
| Return date   | Date        |
| Car preference| Dropdown or short answer |
| Trip type     | Dropdown    |
| Message       | Paragraph   |

## 2. Get the form ID

Open the form → **Send** → link. URL shape:

`https://docs.google.com/forms/d/e/`**`FORM_ID`**`/viewform`

Copy `FORM_ID` into `.env` → `VITE_GOOGLE_FORM_ID`.

## 3. Get entry IDs

1. Open the live form in Chrome.
2. Right-click → **View page source**.
3. Search for `entry.` — each question has a name like `entry.123456789`.

Map each to the matching `VITE_GOOGLE_FORM_ENTRY_*` variables in `.env` (see `.env.example`).

## 4. Test

Run `npm run dev`, submit the inquiry form, and confirm a response appears in the form's **Responses** tab.

## Notes

- Required questions in Google Forms must be filled or submission may fail silently.
- Keep field order stable; renaming questions does not change entry IDs.