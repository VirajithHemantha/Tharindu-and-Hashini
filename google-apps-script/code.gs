/**
 * Tharindu & Hashini — Wedding RSVP + Wishes → Google Sheets
 *
 * Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1rUwwDp-wdimsDfpBfqaI6lD2GUNa9nmwE-Bur2EgASo/edit
 *
 * Tabs are created automatically, with formatted and frozen header rows:
 *   • RSVP     – one row per RSVP
 *   • Wishes   – one row per wish
 *   • Summary  – live totals (attending, guests, declines, wishes)
 * They are created the first time a guest submits a form, or straight away
 * when you run setup() once from the Apps Script editor.
 *
 * Deploy: Deploy → New deployment → Web app
 *         Execute as: Me   ·   Who has access: Anyone
 * Then copy the /exec URL into VITE_GOOGLE_SCRIPT_URL (see README.md).
 */

const SPREADSHEET_ID = '1rUwwDp-wdimsDfpBfqaI6lD2GUNa9nmwE-Bur2EgASo';
const TIME_ZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attendance', 'Guests', 'Invited As', 'Submitted At (Guest Device)'],
    color: '#F4E8C8',
    widths: [160, 220, 130, 80, 220, 200],
    row: function (p) {
      const attending = String(p.status || '').toLowerCase() === 'accepts';
      return [
        new Date(),
        sanitize(p.name),
        attending ? 'Attending' : 'Not Attending',
        attending ? toNumber(p.guests) : 0,
        sanitize(p.invitedAs),
        sanitize(p.submittedAt),
      ];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Message', 'Invited As', 'Submitted At (Guest Device)'],
    color: '#FBF3DC',
    widths: [160, 200, 460, 220, 200],
    wrapColumn: 3,
    row: function (p) {
      return [
        new Date(),
        sanitize(p.name),
        sanitize(p.message),
        sanitize(p.invitedAs),
        sanitize(p.submittedAt),
      ];
    },
  },
};

const SUMMARY_SHEET = 'Summary';

/* ------------------------------------------------------------------ */
/* Web app endpoints                                                   */
/* ------------------------------------------------------------------ */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // stop two submissions racing for the same row

    const req = readRequest(e);
    const config = SHEETS[req.sheet];
    if (!config) {
      return jsonResponse({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wishes".' });
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getOrCreateSheet(ss, config);
    ensureSummary(ss);

    sheet.appendRow(config.row(req.payload));

    return jsonResponse({ ok: true, sheet: config.name });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const action = String((e && e.parameter && e.parameter.action) || '').toLowerCase();
  if (action === 'health') {
    return jsonResponse({ ok: true, service: 'wedding-forms', timestamp: new Date().toISOString() });
  }
  return jsonResponse({ ok: true, message: 'POST with sheet=rsvp|wishes and payload=<json>' });
}

/**
 * Accepts both form-encoded bodies (sheet=…&payload=<json>, what the website sends)
 * and raw JSON bodies ({ "sheet": "rsvp", "payload": { … } }) for manual testing.
 */
function readRequest(e) {
  const params = (e && e.parameter) || {};
  let sheet = params.sheet;
  let payload = params.payload;

  if (!sheet && e && e.postData && e.postData.type === 'application/json') {
    const body = JSON.parse(e.postData.contents || '{}');
    sheet = body.sheet;
    payload = body.payload;
  }

  if (typeof payload === 'string') payload = JSON.parse(payload || '{}');
  return { sheet: String(sheet || '').toLowerCase(), payload: payload || {} };
}

/* ------------------------------------------------------------------ */
/* Run once manually from the editor to create every tab right away.   */
/* ------------------------------------------------------------------ */

function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  ss.setSpreadsheetTimeZone(TIME_ZONE);
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet(ss, SHEETS[key]);
  });
  ensureSummary(ss);

  // Remove the empty default tab ("Sheet1") if it is still there and unused.
  const blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
}

/* ------------------------------------------------------------------ */
/* Sheet creation + headers                                            */
/* ------------------------------------------------------------------ */

function getOrCreateSheet(ss, config) {
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  ensureHeaders(sheet, config);
  return sheet;
}

function ensureHeaders(sheet, config) {
  const width = config.headers.length;
  const current = sheet.getLastRow() > 0 ? sheet.getRange(1, 1, 1, width).getValues()[0] : [];
  const matches = current.length === width && config.headers.every(function (h, i) {
    return String(current[i]) === h;
  });
  if (matches) return;

  // Row 1 holds guest data rather than a header row: move it down first.
  if (sheet.getLastRow() > 0 && String(current[0]) !== config.headers[0]) {
    sheet.insertRowBefore(1);
  }

  const header = sheet.getRange(1, 1, 1, width);
  header
    .setValues([config.headers])
    .setFontWeight('bold')
    .setFontColor('#5E4A22')
    .setBackground(config.color)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 32);

  sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
  config.widths.forEach(function (w, i) {
    sheet.setColumnWidth(i + 1, w);
  });
  if (config.wrapColumn) {
    sheet.getRange(2, config.wrapColumn, sheet.getMaxRows() - 1, 1).setWrap(true).setVerticalAlignment('top');
  }
}

function ensureSummary(ss) {
  if (ss.getSheetByName(SUMMARY_SHEET)) return;
  const sheet = ss.insertSheet(SUMMARY_SHEET);

  const rows = [
    ['Tharindu & Hashini — Responses', ''],
    ['Attending (responses)', '=COUNTIF(RSVP!C2:C,"Attending")'],
    ['Total guests attending', '=SUMIF(RSVP!C2:C,"Attending",RSVP!D2:D)'],
    ['Not attending', '=COUNTIF(RSVP!C2:C,"Not Attending")'],
    ['Total RSVPs', '=COUNTA(RSVP!B2:B)'],
    ['Wishes received', '=COUNTA(Wishes!B2:B)'],
  ];
  sheet.getRange(1, 1, rows.length, 2).setValues(rows);

  sheet.getRange('A1:B1').merge()
    .setFontWeight('bold').setFontSize(13).setFontColor('#5E4A22')
    .setBackground('#F4E8C8').setHorizontalAlignment('center');
  sheet.getRange(2, 1, rows.length - 1, 1).setFontWeight('bold').setFontColor('#7A5C1E');
  sheet.getRange(2, 2, rows.length - 1, 1).setHorizontalAlignment('center').setFontSize(12);
  sheet.setColumnWidth(1, 240);
  sheet.setColumnWidth(2, 120);
  sheet.setFrozenRows(1);
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function sanitize(value) {
  if (value === null || value === undefined) return '';
  let s = String(value).trim().slice(0, 2000);
  // Prevent spreadsheet formula injection (=, +, -, @ at the start of a cell)
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function toNumber(value) {
  const n = Number(value);
  return isFinite(n) ? n : '';
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
