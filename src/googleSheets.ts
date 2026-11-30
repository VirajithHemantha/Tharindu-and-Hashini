export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Apps Script Web App "/exec" URL (see google-apps-script/code.gs).
// Writes to https://docs.google.com/spreadsheets/d/1rUwwDp-wdimsDfpBfqaI6lD2GUNa9nmwE-Bur2EgASo
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxbQVvKAy2td8FeW7OtAWoDlMVhUTKsuc3EtykHUcjHuPzMCFDJ3GF3_RTTsjIlDP-0/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Sheets is not connected: missing GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // Apps Script web apps don't send CORS headers on POST, so we use no-cors.
  // The request is still delivered; the response is just opaque to the browser.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: body.toString(),
  });
}
