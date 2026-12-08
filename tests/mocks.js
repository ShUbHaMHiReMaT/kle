// In-memory imitation of the Apps Script services, so the real server code (Handbook/Seed/Books/Rubrics/Code .gs)
// can run in Node for testing. Nothing here talks to Google.
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', 'EEE_Portfolio_App');
const FILES = ['Handbook.gs', 'Seed.gs', 'Books.gs', 'Rubrics.gs', 'Code.gs'];

function mkSheet(name) {
  const data = [];
  return { name, data, getLastRow: () => data.length, getLastColumn: () => data.reduce((m, r) => Math.max(m, r.length), 0), getMaxRows: () => 5000, setFrozenRows() {},
    getRange(r, c, nr, nc) { nr = nr || 1; nc = nc || 1; return {
      setValues(v) { v.forEach((row, i) => { while (data.length < r + i) data.push([]); row.forEach((x, j) => { let s = x; if (typeof s === 'string' && s[0] === "'") s = s.slice(1); data[r - 1 + i][c - 1 + j] = s; }); }); return this; },
      getValues() { const o = []; for (let i = 0; i < nr; i++) { const row = []; for (let j = 0; j < nc; j++) row.push(((data[r - 1 + i] || [])[c - 1 + j]) ?? ''); o.push(row); } return o; },
      setFontWeight() { return this; }, setBackground() { return this; }, setNumberFormat() { return this; },
      createTextFinder(t) { return { matchEntireCell() { return this; }, findAll() { const out = []; for (let i = 0; i < nr; i++) { const v = (data[r - 1 + i] || [])[c - 1]; if (String(v).toLowerCase() === String(t).toLowerCase()) out.push({ getRow: () => r + i }); } return out; } }; }
    }; }, deleteRow(n) { data.splice(n - 1, 1); } };
}

/** Sets up fresh globals, loads the server code, runs setup(). Returns helpers. */
function load(opts) {
  opts = opts || {};
  const sheets = {}, props = {}, cache = {}, mail = [];
  const env = { ACTIVE: 'owner@x.edu', sheets, props, cache, mail, gemini: null, fetchLog: [] };
  const SS = { getSheetByName: n => sheets[n] || null, insertSheet: n => (sheets[n] = mkSheet(n)), getSheets: () => Object.values(sheets), deleteSheet() {}, getId: () => 'ss1', getUrl: () => 'https://docs.google.com/spreadsheets/d/test' };
  global.SpreadsheetApp = { create: () => SS, openById: () => SS };
  const folder = () => ({ getId: () => 'f' + Math.random(), getUrl: () => 'https://drive.google.com/drive/folders/test', setDescription() {}, createFolder: () => folder(), getFoldersByName: () => ({ hasNext: () => false }),
    createFile: b => ({ getId: () => 'file' + Math.random(), getUrl: () => 'https://drive.google.com/file/d/test', setDescription() {} }), getViewers: () => [], getEditors: () => [], addViewer() {}, addEditor() {}, moveTo() {}, setSharing() {} });
  global.DriveApp = { createFolder: () => folder(), getFolderById: () => folder(), getFileById: () => ({ moveTo() {}, getBlob: () => ({ getBytes: () => [], getDataAsString: () => '<h1>Site</h1>' }) }), Access: {}, Permission: {} };
  global.PropertiesService = { getScriptProperties: () => ({ getProperty: k => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: k => { delete props[k]; }, getProperties: () => props }) };
  global.CacheService = { getScriptCache: () => ({ get: k => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: k => { delete cache[k]; } }) };
  global.LockService = { getScriptLock: () => ({ waitLock() {}, tryLock() { return true; }, releaseLock() {} }) };
  global.Session = { getActiveUser: () => ({ getEmail: () => env.ACTIVE }), getEffectiveUser: () => ({ getEmail: () => 'owner@x.edu' }) };
  global.Utilities = { sleep() {}, getUuid: () => require('crypto').randomUUID(), base64Decode: s => Buffer.from(s, 'base64'), newBlob: (b, t, n) => ({ getContentType: () => t, getBytes: () => b }),
    computeDigest: (a, s) => Array.from(require('crypto').createHash('sha256').update(String(s)).digest()), DigestAlgorithm: { SHA_256: 1 }, Charset: { UTF_8: 1 } };
  global.MailApp = { sendEmail(o) { mail.push(o); }, getRemainingDailyQuota: () => 95 };
  global.Logger = { log() {} };
  global.ScriptApp = { getService: () => ({ getUrl: () => 'https://script.google.com/macros/s/test/exec' }) };
  global.HtmlService = {};
  global.UrlFetchApp = { fetch: (u, o) => {
    env.fetchLog.push({ url: u, payload: (o && o.payload) || '' });
    if (env.gemini) return env.gemini(u, o || {});
    return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ candidates: [{ content: { parts: [{ text: 'OK' }] } }] }) };
  } };
  const code = FILES.map(f => fs.readFileSync(path.join(APP, f), 'utf8')).join('\n');
  // indirect eval: top-level declarations become globals we can reach
  (0, eval)(code + '\n;globalThis.__api = api; globalThis.__setup = setup;');
  global.__setup();
  env.api = req => JSON.parse(global.__api(req));
  env.call = (action, args, as) => { if (as) env.ACTIVE = as; const r = env.api({ action, args: args || {} }); if (!r.ok) throw new Error(action + ': ' + r.error); return r.data; };
  env.fails = (action, args, re, as) => { if (as) env.ACTIVE = as; const r = env.api({ action, args: args || {} }); if (r.ok) return 'expected failure, got ok'; if (re && !re.test(r.error)) return 'wrong error: ' + r.error; return ''; };
  env.reply = text => ({ getResponseCode: () => 200, getContentText: () => JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }) });
  env.http = (code, msg) => ({ getResponseCode: () => code, getContentText: () => JSON.stringify({ error: { message: msg } }) });
  return env;
}

/** Tiny test runner */
function runner(name) {
  let pass = 0, fail = 0;
  const t = (label, cond, extra) => { if (cond) { pass++; } else { fail++; console.log('  FAIL: ' + label + (extra ? ' — ' + extra : '')); } };
  t.done = () => { console.log((fail ? '✗ ' : '✓ ') + name + ': ' + pass + ' passed' + (fail ? ', ' + fail + ' FAILED' : '')); return fail; };
  return t;
}
module.exports = { load, runner, APP };
