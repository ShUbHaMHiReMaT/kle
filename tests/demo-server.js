// Local demo of the portfolio (fictional data) for screen tests and screenshots.
// Run:  node tests/demo-server.js [port]   then open http://localhost:8765/?as=ananya@demo.edu
const fs = require('fs'), http = require('http'), path = require('path'), url = require('url');
const { load, APP } = require('./mocks');
const PORT = Number(process.argv[2] || 8765);
const E = load();
const OWNER = 'owner@x.edu';
E.props.GEMINI_API_KEY = 'AQ.demo-key-not-real-000000000000';
const MCQ = [
  { kind: 'inputs', q: 'Your FR1 says disconnect at 4.25 V within 20 ms. Which instrument best verifies the 20 ms?', entry: 'FR1', options: ['Digital storage oscilloscope', 'Handheld multimeter', 'Clamp meter', 'Stopwatch'], answer: 0, explain: 'Only a triggered oscilloscope captures a 20 ms event.' },
  { kind: 'project', q: 'Why two MOSFETs back-to-back?', entry: 'Disconnect switch', options: ['To block current both ways', 'To double voltage', 'To halve frequency', 'To measure temperature'], answer: 0, explain: 'Body diodes conduct one way.' },
  { kind: 'project', q: 'Hysteresis prevents what?', entry: 'Hysteresis', options: ['Chattering near the threshold', 'Higher capacity', 'Lower R_DS(on)', 'Shorter charge'], answer: 0, explain: 'Noise near the threshold.' },
  { kind: 'book', source: 'Battery Management Systems Vol. I: Battery Modeling — Gregory L. Plett', ref: 'Ch.2.3', q: 'A 2 A step drops the voltage by 50 mV. R0?', entry: 'R0', options: ['25 mΩ', '100 mΩ', '2.5 Ω', '40 Ω'], answer: 0, explain: 'R0 = ΔV/ΔI.' }
];
E.gemini = (u, o) => {
  const txt = o.payload || '';
  if (/quiz questions now/.test(txt)) return E.reply(JSON.stringify({ questions: /MULTIPLE-CHOICE/.test(txt) ? MCQ : MCQ.map(x => ({ kind: x.kind, q: x.q, entry: x.entry, source: x.source, ref: x.ref })) }));
  if (/marking ONE quiz answer/.test(txt)) return E.reply(JSON.stringify({ mark: 1, verdict: 'partly correct', feedback: 'A multimeter is too slow for 20 ms.', correct_way: 'Use a triggered oscilloscope.', reference: { book: 'Andrea', chapter: 'Ch.3.2.1', why: '' } }));
  if (/MODE: HANDBOOK SCORE/.test(txt)) return E.reply('**Handbook score: 6/10** — Developing\n- FR3 needs a measurement method.');
  return E.reply('**Answer** — Looks fine.\n\n**My suggestions**\n1. Measure with a scope.\n\n**Reference** — Plett, Ch.2.3 — cell model.\n\n**Question for you** — Which trigger level?');
};
[['Prof. Arjun Desai', 'arjun@demo.edu', 'Faculty'], ['Prof. Kavya Rao', 'kavya@demo.edu', 'Faculty'], ['Prof. Rev View', 'rev@demo.edu', 'Reviewer'], ['Prof. Rohan Shetty', 'coord@demo.edu', 'Coordinator']]
  .forEach(f => E.call('saveFaculty', { name: f[0], email: f[1], designation: 'Assistant Professor', role: f[2], active: true }, OWNER));
[['02FE24BEE101', 'Ananya Patil', 'ananya@demo.edu'], ['02FE24BEE102', 'Rahul Naik', 'rahul@demo.edu'], ['02FE24BEE103', 'Sneha Joshi', 'sneha@demo.edu'], ['02FE24BEE104', 'Vikram Hegde', 'vikram@demo.edu']]
  .forEach(s => E.call('saveStudent', { usn: s[0], name: s[1], email: s[2], active: true }, OWNER));
let ad = E.call('adminData', {}, OWNER);
const fid = e => ad.faculty.find(f => f.email === e).id, sid = e => ad.students.find(s => s.email === e).id;
E.call('saveTeam', { name: 'Team 1', title: 'Single-Cell Li-ion Battery Protection with Back-to-Back MOSFET Disconnect', themeId: 'T5', artefact: 'Single-Cell Analog Battery Protection System', guideId: fid('arjun@demo.edu'), coGuideId: fid('kavya@demo.edu'), reviewerIds: [fid('rev@demo.edu')], memberIds: [sid('ananya@demo.edu'), sid('rahul@demo.edu'), sid('sneha@demo.edu')] }, OWNER);
E.call('saveTeam', { name: 'Team 2', title: '12 V to 5 V Buck Converter', themeId: 'T1', artefact: 'Buck Converter System', guideId: fid('kavya@demo.edu'), memberIds: [sid('vikram@demo.edu')] }, OWNER);
const T1 = E.call('adminData', {}, OWNER).teams.find(t => t.name === 'Team 1').id;
E.call('saveRecord', { teamId: T1, stageId: 'S1', sectionId: 'S1-B', version: 0, owner: '', data: { rows: [{ no: 'FR1', statement: 'Disconnect on over-voltage', target: '4.25 V, within 20 ms', method: 'Oscilloscope on gate', source: 'DMEGC datasheet' }] } }, 'ananya@demo.edu');
E.call('saveReview', { teamId: T1, reviewId: 'R1', gate: { 0: true }, params: { R1P1: 3, R1P2: 3, R1P3: 4 }, decision: 'In progress', comment: 'Good start. Add the method for FR3.' }, 'arjun@demo.edu');
E.call('saveAnnouncement', { title: 'Review 1 on Friday', message: 'All teams: Review 1 on Friday 10 AM.', audience: 'all', email: false }, OWNER);

const read = f => fs.readFileSync(path.join(APP, f), 'utf8');
function page() {
  let html = read('Index.html');
  html = html.replace("<?!= include('Logo').trim(); ?>", read('Logo.html').trim()).replace("<?!= include('App'); ?>", read('App.html'));
  const shim = `<script>(function(){var as=new URLSearchParams(location.search).get('as')||'';
    function mk(ok,fail){return{withSuccessHandler:function(f){return mk(f,fail)},withFailureHandler:function(f){return mk(ok,f)},
      api:function(req){fetch('/api?as='+encodeURIComponent(as),{method:'POST',body:JSON.stringify(req)}).then(function(r){return r.text()}).then(function(t){ok&&ok(t)}).catch(function(e){fail&&fail(e)})}}}
    window.google={script:{run:mk(null,null)}};})();</script>`;
  return html.replace(/<head>/i, '<head>' + shim);
}
http.createServer((req, res) => {
  const u = url.parse(req.url, true);
  if (u.pathname === '/api') {
    let body = ''; req.on('data', c => body += c); req.on('end', () => {
      E.ACTIVE = u.query.as || '';
      let out; try { out = JSON.stringify(E.api(JSON.parse(body))); } catch (e) { out = JSON.stringify({ ok: false, error: String(e.message) }); }
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(out);
    });
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(page());
}).listen(PORT, () => console.log('DEMO READY on http://localhost:' + PORT));
