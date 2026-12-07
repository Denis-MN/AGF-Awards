/**
 * 2026 AGF Quirk & People's Choice Awards: vote collector
 * Paste this into Extensions > Apps Script of a new Google Sheet.
 * Then run setup() once and deploy as a Web App (see README.md).
 */

// Your secret. The results page only shows data when its link carries ?key=THIS_VALUE
// Change it if you like, then redeploy.
const SECRET_KEY = 'JcCJ8XMZqMxpIwpH';

const SHEET_NAME = 'Ballots';

const QUESTION_IDS = [
  'movie_title', 'one_word_year', 'be_there_in_5', 'breaking_news',
  'walking_voice_note', 'let_me_just', 'human_calendar', 'office_therapist',
  'disappearing_act', 'main_character', 'comeback_champion', 'meeting_podcast',
  'human_search_engine', 'calm_in_chaos', 'one_more_thing', 'entertainment_package',
  'unsung_hero', 'safety_net', 'difference_maker', 'walking_inspiration',
  'agf_spirit', 'team_one_word', 'collective_award'
];

function setup() {
  getSheet_();
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Timestamp', 'Voter ID'].concat(QUESTION_IDS));
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 2 + QUESTION_IDS.length).setFontWeight('bold');
  }
  return sh;
}

// Receives a ballot from the voting site
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse(e.postData.contents);
    const voterId = String(body.voterId || '').slice(0, 64);
    const answers = body.answers || {};
    if (!voterId) return json_({ ok: false, error: 'missing voter id' });

    const sh = getSheet_();
    const last = sh.getLastRow();
    if (last > 1) {
      const ids = sh.getRange(2, 2, last - 1, 1).getValues().map(function (r) { return r[0]; });
      if (ids.indexOf(voterId) !== -1) return json_({ ok: true, duplicate: true });
    }

    const row = [new Date(), voterId].concat(QUESTION_IDS.map(function (id) { return clean_(answers[id]); }));
    sh.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Sends the ballots to the secret results page
function doGet(e) {
  const key = e && e.parameter && e.parameter.key;
  if (key !== SECRET_KEY) return json_({ ok: false, error: 'not found' });

  const sh = getSheet_();
  const last = sh.getLastRow();
  let rows = [];
  if (last > 1) {
    rows = sh.getRange(2, 1, last - 1, 2 + QUESTION_IDS.length).getValues().map(function (r) {
      const o = { t: r[0] instanceof Date ? r[0].toISOString() : String(r[0]) };
      QUESTION_IDS.forEach(function (id, i) { o[id] = String(r[i + 2]).replace(/^'/, ''); });
      return o;
    });
  }
  return json_({ ok: true, count: rows.length, rows: rows });
}

function clean_(v) {
  v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, 400);
  if (/^[=+\-@]/.test(v)) v = "'" + v; // stops spreadsheet formula tricks
  return v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
