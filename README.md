# Tharindu & Hashini — Wedding Invitation

Friday, 15 January 2027 · Poruwa ceremony 9.20 AM · Celebration 10 AM – 3 PM · Ramada Hotel, Colombo

All wedding details (names, parents, date, times, venue, English + Sinhala) live in
`src/weddingConfig.ts`. Every section and the `/admin` page read from there.

## Personalised links — `/admin`

Open `/admin`, choose a prefix (Mr., Mrs., Miss, Mr. & Mrs., Family, Dear), type the guest name and
click **Generate Link**. Copy the link alone or the full WhatsApp message. The guest's name appears
on the invitation card ("We cordially invite Mr. Sanjaya to celebrate our special day with us").

## RSVP + Wishes → Google Sheets

Spreadsheet: https://docs.google.com/spreadsheets/d/1rUwwDp-wdimsDfpBfqaI6lD2GUNa9nmwE-Bur2EgASo/edit

The script creates these tabs automatically, with formatted headers:

| Tab     | Columns                                                                   |
| ------- | ------------------------------------------------------------------------- |
| RSVP    | Timestamp · Name · Attendance · Guests · Invited As · Submitted At        |
| Wishes  | Timestamp · Name · Message · Invited As · Submitted At                    |
| Summary | Attending · Total guests · Not attending · Total RSVPs · Wishes received  |

### Setup (once)

1. Open the spreadsheet → **Extensions → Apps Script**.
2. Delete the sample code and paste all of `google-apps-script/code.gs`. Save.
3. Pick `setup` in the function dropdown → **Run** → allow the permissions.
   The RSVP, Wishes and Summary tabs appear with headers.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web app URL ending in `/exec`.
6. Add it as `VITE_GOOGLE_SCRIPT_URL`:
   - locally in `.env`
   - on Vercel: **Settings → Environment Variables**, then redeploy.

```env
VITE_GOOGLE_SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

If you change `code.gs` later, use **Deploy → Manage deployments → Edit → New version**
so the same `/exec` URL keeps working.

## Link previews

Set `VITE_SITE_URL` to your final domain (no trailing slash) so WhatsApp shows
`public/og-invite.jpg`. On Vercel the production domain is used automatically if it is not set.
