// Routine check-up of the server code. Run:  node tests/server.test.js
const { load, runner } = require('./mocks');
const t = runner('server');
const E = load();
const OWNER = 'owner@x.edu', STU = 'ananya@demo.edu', STU2 = 'rahul@demo.edu', GUIDE = 'arjun@demo.edu', REV = 'rev@demo.edu', COORD = 'coord@demo.edu', OTHERG = 'kavya@demo.edu';

/* ---------------- seed (fictional) ---------------- */
[['Prof. Arjun Desai', GUIDE, 'Faculty'], ['Prof. Kavya Rao', OTHERG, 'Faculty'], ['Prof. Rev View', REV, 'Reviewer'], ['Prof. Coord', COORD, 'Coordinator']]
  .forEach(f => E.call('saveFaculty', { name: f[0], email: f[1], designation: 'Asst Prof', role: f[2], active: true }, OWNER));
[['02FE24BEE101', 'Ananya Patil', STU], ['02FE24BEE102', 'Rahul Naik', STU2], ['02FE24BEE103', 'Sneha Joshi', 'sneha@demo.edu'], ['02FE24BEE104', 'Vikram Hegde', 'vikram@demo.edu']]
  .forEach(s => E.call('saveStudent', { usn: s[0], name: s[1], email: s[2], active: true }, OWNER));
let ad = E.call('adminData', {}, OWNER);
const fid = e => ad.faculty.find(f => f.email === e).id, sid = e => ad.students.find(s => s.email === e).id;
E.call('saveTeam', { name: 'Team 10', title: 'Battery protector', themeId: 'T5', artefact: 'Single-Cell Analog Battery Protection System', guideId: fid(GUIDE), reviewerIds: [fid(REV)], memberIds: [sid(STU), sid(STU2), sid('sneha@demo.edu')] }, OWNER);
E.call('saveTeam', { name: 'Team 2', title: 'Buck', themeId: 'T1', artefact: 'Buck Converter System', guideId: fid(OTHERG), memberIds: [sid('vikram@demo.edu')] }, OWNER);
ad = E.call('adminData', {}, OWNER);
const TID = ad.teams.find(x => x.name === 'Team 10').id, TID2 = ad.teams.find(x => x.name === 'Team 2').id;
t('teams in natural order (Team 2 before Team 10)', ad.teams[0].name === 'Team 2');

/* ---------------- sign-in & roles ---------------- */
E.ACTIVE = '';
t('no session → needLogin', E.call('bootstrap').needLogin === true);
E.call('requestOtp', { email: STU });
const code = ((E.mail.pop() || {}).body || '').match(/\b(\d{6})\b/);
t('sign-in code emailed', !!code);
const tok = code && E.call('verifyOtp', { email: STU, code: code[1] }).token;
t('code → token', !!tok);
t('token signs the student in', E.api({ action: 'bootstrap', token: tok, args: {} }).data.user.role === 'student');
t('wrong code rejected', !!E.fails('verifyOtp', { email: STU, code: '000000' }, /./) === false);
E.ACTIVE = 'shreyashalingali@gmail.com';
const sh = E.call('bootstrap');
t('removed hidden-admin email has no access', !(sh.user && sh.user.role === 'admin'));
const sb = E.call('bootstrap', {}, STU);
t('student role + own team', sb.user.role === 'student' && sb.user.teamId === TID);
t('student gets no staff folder link', !sb.staffFolderUrl && !JSON.stringify(sb).includes('1pACuNd3e2QCBC'));
t('staff get the staff folder link', /1pACuNd3e2QCBC/.test(E.call('bootstrap', {}, GUIDE).staffFolderUrl));
t('bootstrap carries the rubric sheets', !!sb.reviewRubrics && !!sb.reviewRubrics.T5 && sb.rubricInfo.total === 100 && sb.rubricInfo.reduced === 50);
t('student cannot open another team', E.fails('getTeam', { teamId: TID2 }, /./, STU) === '');
t('student cannot open admin data', E.fails('adminData', {}, /./, STU) === '');
t('guide sees own team only', E.call('teamList', {}, GUIDE).map(x => x.id).join() === TID);
t('coordinator sees all teams', E.call('teamList', {}, COORD).length === 2);

/* ---------------- worksheets ---------------- */
const rec = E.call('saveRecord', { teamId: TID, stageId: 'S1', sectionId: 'S1-B', version: 0, owner: '', data: { rows: [{ no: 'FR1', statement: 'Disconnect on OV', target: '4.25 V, 20 ms', method: 'Oscilloscope', source: 'Datasheet' }] } }, STU);
t('student saves a worksheet', rec.version === 1);
t('stale version refused', E.fails('saveRecord', { teamId: TID, stageId: 'S1', sectionId: 'S1-B', version: 0, owner: '', data: { rows: [] } }, /./, STU2) === '');
t('formula injection neutralised', (() => { const c = E.call('addComment', { teamId: TID, stageId: 'S1', sectionId: 'S1-B', text: '=IMPORTXML("x")' }, STU); return c.text === '=IMPORTXML("x")'; })());
t('link evidence (https only)', !!E.call('addLinkEvidence', { teamId: TID, stageId: 'S2', sectionId: 'S2-B', url: 'https://drive.google.com/x', caption: 'SFD' }, STU).id);
t('non-https link refused', E.fails('addLinkEvidence', { teamId: TID, stageId: 'S2', sectionId: 'S2-B', url: 'javascript:alert(1)' }, /./, STU) === '');

/* ---------------- NEW: rubric marking per parameter ---------------- */
const R = sb.reviewRubrics.T5.reviews;
t('T5 R1 has 4 parameters = 15 marks', R.R1.params.length === 4 && R.R1.params.reduce((n, p) => n + p.marks, 0) === 15);
t('T5 R3 has 5 parameters = 20 marks', R.R3.params.length === 5 && R.R3.params.reduce((n, p) => n + p.marks, 0) === 20);
['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].forEach(th => {
  const s = sb.reviewRubrics[th];
  const tot = Object.values(s.reviews).reduce((n, r) => n + r.params.reduce((m, p) => m + p.marks, 0), 0) + s.viva.marks + s.artefact.marks;
  t(th + ' rubric adds to 100', tot === 100, String(tot));
});
const revs = sb.reviews.map(r => r.id + ':' + r.marks).join(' ');
t('review totals 15/15/20/20/20 (+viva 5 +artefact 5)', revs === 'R1:15 R2:15 R3:20 R4:20 FINAL:20' && sb.extraMarks.map(x => x.marks).join() === '5,5', revs);
E.call('saveReview', { teamId: TID, reviewId: 'R1', gate: { 0: true }, params: { R1P1: 3, R1P2: 3.5, R1P3: 4, R1P4: 2 }, decision: 'In progress', comment: 'Good start' }, GUIDE);
let team = E.call('getTeam', { teamId: TID }, GUIDE);
let r1 = team.reviews.find(r => r.reviewId === 'R1');
t('review mark = sum of parameter marks (12.5)', Number(r1.marks) === 12.5, String(r1.marks));
t('parameter marks stored', r1.params.R1P2 === 3.5);
t('parameter above its max refused', E.fails('saveReview', { teamId: TID, reviewId: 'R1', params: { R1P1: 4 } }, /between 0 and 3/, GUIDE) === '');
t('negative mark refused', E.fails('saveReview', { teamId: TID, reviewId: 'R2', params: { R2P1: -1 } }, /./, GUIDE) === '');
t('reviewer (view-only) cannot save marks', E.fails('saveReview', { teamId: TID, reviewId: 'R1', params: { R1P1: 1 } }, /view-only|Reviewer/i, REV) === '');
t('another team\'s guide cannot mark', E.fails('saveReview', { teamId: TID, reviewId: 'R1', params: { R1P1: 1 } }, /./, OTHERG) === '');
t('viva max is 5 now', E.fails('saveReview', { teamId: TID, reviewId: 'FINAL', extra: { viva: { [STU]: 6 } } }, /0–5/, GUIDE) === '');
E.call('saveReview', { teamId: TID, reviewId: 'FINAL', params: { FINALP1: 5, FINALP2: 4, FINALP3: 4, FINALP4: 3 }, extra: { viva: { [STU]: 4.5, [STU2]: 3 }, artefact: 5 } }, GUIDE);
team = E.call('getTeam', { teamId: TID }, GUIDE);
const fin = team.reviews.find(r => r.reviewId === 'FINAL');
t('Review 5: params 16 + viva + artefact stored', Number(fin.marks) === 16 && fin.extra.viva[STU] === 4.5 && fin.extra.artefact === 5);
const stuView = E.call('getTeam', { teamId: TID }, STU);
t('student: marks hidden by default (incl. parameter marks)', stuView.reviews.every(r => r.marks === '' && Object.keys(r.params || {}).length === 0));
t('student still sees the feedback text', stuView.reviews.some(r => r.comment === 'Good start'));
E.call('saveSettings', { showMarksToStudents: true }, OWNER);
t('student sees parameter marks when HoD allows', E.call('getTeam', { teamId: TID }, STU).reviews.find(r => r.reviewId === 'R1').params.R1P3 === 4);
E.call('saveSettings', { showMarksToStudents: false }, OWNER);
t('old-style total still accepted for a team without theme', (() => {
  E.call('saveTeam', { name: 'Team 3', themeId: '', guideId: fid(GUIDE), memberIds: [sid('vikram@demo.edu')] }, OWNER);
  const t3 = E.call('adminData', {}, OWNER).teams.find(x => x.name === 'Team 3').id;
  E.call('saveReview', { teamId: t3, reviewId: 'R2', marks: 9 }, GUIDE);
  return Number(E.call('getTeam', { teamId: t3 }, GUIDE).reviews[0].marks) === 9;
})());

/* ---------------- AI Mentor ---------------- */
E.props.GEMINI_API_KEY = 'AQ.testkey-not-real-000000000000';
let lastSys = '';
const MCQ = [1, 2, 3, 4, 5].map(i => ({ kind: i < 3 ? 'inputs' : i < 5 ? 'project' : 'book', q: 'Q' + i + ' with $\\le 5\\text{ V}$?', entry: 'E' + i, options: ['right ' + i, 'w1 ' + i, 'w2 ' + i, 'w3 ' + i], answer: 0, explain: 'SECRET' + i,
  source: i === 5 ? 'Battery Management Systems Vol. I: Battery Modeling — Gregory L. Plett' : '', ref: i === 5 ? 'Ch.2.3' : '' }));
E.gemini = (u, o) => {
  const txt = o.payload || ''; lastSys = txt;
  const model = decodeURIComponent((u.match(/models\/([^:?]+)[:?]/) || [])[1] || '');
  if (/\/models\?/.test(u)) return E.reply(JSON.stringify({ models: [{ name: 'models/gemini-3.1-flash', supportedGenerationMethods: ['generateContent'] }] })) && { getResponseCode: () => 200, getContentText: () => JSON.stringify({ models: [{ name: 'models/gemini-3.1-flash', supportedGenerationMethods: ['generateContent'] }] }) };
  if (model === 'gone-model' || model === 'gemini-2.5-flash') return E.http(404, 'models/' + model + ' is not found');
  if (/quiz questions now/.test(txt)) return E.reply(JSON.stringify({ questions: /MULTIPLE-CHOICE/.test(txt) ? MCQ : MCQ.map(x => ({ kind: x.kind, q: x.q, entry: x.entry, source: x.source, ref: x.ref })) }));
  if (/marking ONE quiz answer/.test(txt)) return E.reply(JSON.stringify({ mark: 1, verdict: 'partly correct', feedback: 'You answered $\\le$ but…', correct_way: 'Use a scope.', reference: { book: 'Plett', chapter: 'Ch.2.3', why: '' } }));
  return E.reply('**Handbook score: 6/10** — Developing\nUse $R_{DS(on)}$ = 10 mΩ.');
};
t('quiz needs a student', E.fails('quizStart', { teamId: TID, stageId: 'S1' }, /./, GUIDE) === '');
const z = E.call('quizStart', { teamId: TID, stageId: 'S1', level: 'hard', format: 'mcq' }, STU);
t('MCQ quiz starts (Hard)', z.format === 'mcq' && z.levelLabel === 'Hard' && z.options.length === 4);
t('answer/explanation NOT sent before answering', !/SECRET|"answer"/.test(JSON.stringify(z)));
t('maths cleaned in question', z.question.indexOf('≤ 5 V') >= 0 && z.question.indexOf('$') < 0, z.question);
t('no timer by default', z.seconds === 0 && z.limit === 0);
t('quiz prompt has battery books only', /Plett/.test(lastSys) && !/Hart/.test(lastSys.split('REFERENCE NOTES FROM')[1] || ''));
let a = E.call('quizAnswer', { quizId: z.quizId, index: 0, choice: z.options.indexOf('right 1') }, STU);
t('MCQ right → 2/2 + explanation', a.mark === 2 && /SECRET1/.test(a.feedback));
t('same question cannot be answered twice', E.fails('quizAnswer', { quizId: z.quizId, index: 0, choice: 0 }, /./, STU) === '');
for (let i = 1; i < z.total; i++) { const q = E.call('quizNext', { quizId: z.quizId }, STU); a = E.call('quizAnswer', { quizId: z.quizId, index: i, choice: (q.options.indexOf('right ' + (i + 1)) + 1) % 4 }, STU); }
t('quiz finishes with a score /10', a.done && typeof a.score === 'number', JSON.stringify(a.score));
t('book MCQ gives reference with WHY', /Plett.*why this book/.test(a.reference || ''));
t('another student cannot touch my quiz', E.fails('quizNext', { quizId: z.quizId }, /./, STU2) === '');
E.call('saveSettings', { quizTimed: true, quizSeconds: 20 }, OWNER);
const w = E.call('quizStart', { teamId: TID, stageId: 'S1', level: 'easy', format: 'written' }, STU);
t('HoD timing ON → 20 s written quiz', w.seconds === 20 && !w.options && /EASY level/.test(lastSys));
const qrow = E.sheets.Quizzes; const hd = qrow.data[0]; const ri = qrow.data.findIndex(rw => rw[0] === w.quizId);
qrow.data[ri][hd.indexOf('askedAt')] = new Date(Date.now() - 90000).toISOString();
a = E.call('quizAnswer', { quizId: w.quizId, index: 0, answer: 'too late' }, STU);
t('late answer scores 0', a.late && a.mark === 0);
E.call('saveSettings', { quizTimed: false }, OWNER);
// model retired → newest available model
E.call('saveSettings', { defaultModel: 'gone-model' }, OWNER);
E.fetchLog.length = 0;
const z2 = E.call('quizStart', { teamId: TID, stageId: 'S1', level: 'medium', format: 'written' }, STU);
t('retired model → switches to an available model', !!z2.quizId && E.fetchLog.some(f => /gemini-3\.1-flash/.test(f.url)));
// review scoring uses the new rubric parameters
const ch = E.call('mentorChat', { teamId: TID, stageId: 'S1', mode: 'review', message: 'Score my S1' }, STU);
t('AI review prompt contains the department rubric parameters', /DEPARTMENT REVIEW RUBRIC/.test(lastSys) && lastSys.indexOf(R.R1.params[0].text.slice(0, 40)) >= 0);
t('AI score parsed (6/10) and LaTeX cleaned', String(ch.reply.score) === '6' && /R_DS\(on\) = 10 mΩ/.test(ch.reply.text), ch.reply.text);
E.call('mentorChat', { teamId: TID, stageId: 'S5PRE', mode: 'prep', message: 'Prepare me' }, STU);
t('Review prep for S5 uses Review 3 rubric (hard gate)', /DEPARTMENT REVIEW RUBRIC \(AY 2026–27\) for Review 3/.test(lastSys));
E.call('mentorChat', { teamId: TID, stageId: 'S7', mode: 'review', message: 'Score S7' }, STU);
t('Review 5 rubric includes viva + artefact', /Individual viva \[5 marks\]/.test(lastSys) && /Final working artefact \[5 marks\]/.test(lastSys));
E.call('mentorChat', { teamId: TID, stageId: 'S3', mode: 'mentor', message: 'Is FR1 ok?' }, STU);
t('Ask-my-project sees all stages + books + suggestions format', /Disconnect on OV/.test(lastSys) && /WHY THIS BOOK/.test(lastSys) && /My suggestions/.test(lastSys));
t('empty message refused', E.fails('mentorChat', { teamId: TID, stageId: 'S1', mode: 'mentor', message: '   ' }, /./, STU) === '');

/* ---------------- daily AI limit counts only real AI calls ---------------- */
E.call('saveSettings', { mentorDailyLimit: 3 }, OWNER);
for (const k of Object.keys(E.props)) if (k.indexOf('AIUSE_') === 0) delete E.props[k];
const zz = E.call('quizStart', { teamId: TID, stageId: 'S1', level: 'easy', format: 'mcq' }, STU2);   // 1 AI call
for (let i = 0; i < zz.total; i++) { if (i) E.call('quizNext', { quizId: zz.quizId }, STU2); E.call('quizAnswer', { quizId: zz.quizId, index: i, choice: 1 }, STU2); }
const used1 = Number(Object.keys(E.props).filter(k => k.indexOf('AIUSE_' + TID) === 0).map(k => E.props[k])[0]);
t('MCQ quiz (start + 4 answers) uses only 1 AI message', used1 === 1, String(used1));
E.call('mentorChat', { teamId: TID, stageId: 'S1', mode: 'mentor', message: 'q1' }, STU2);
const c2 = E.call('mentorChat', { teamId: TID, stageId: 'S1', mode: 'mentor', message: 'q2' }, STU2);
t('chat counts 1 each (now 3 / 3)', c2.usedToday === 3, String(c2.usedToday));
t('limit reached → clear message', E.fails('mentorChat', { teamId: TID, stageId: 'S1', mode: 'mentor', message: 'q3' }, /limit/, STU2) === '');
E.gemini = ((g) => (u, o) => g(u, o))(E.gemini);
E.call('saveMyKey', { key: 'AQ.studentownkey-0000000000000000', model: 'gemini-3.1-flash' }, STU2);
const own = E.call('mentorChat', { teamId: TID, stageId: 'S1', mode: 'mentor', message: 'q4' }, STU2);
t('own key works past the team limit and is not counted', own.ownKey === true && own.usedToday === 3);
E.call('deleteMyKey', {}, STU2);
E.call('saveSettings', { mentorDailyLimit: 40 }, OWNER);

/* ---------------- quiz results, announcements, admin ---------------- */
const qr = E.call('quizResults', {}, OWNER);
t('HoD sees quiz results with level/type', qr.some(r => r.level === 'Hard' && r.format === 'MCQ' && r.status === 'done'));
t('guide sees results of own team', E.call('quizResults', {}, GUIDE).every(r => r.teamId === TID));
t('student cannot see quiz results', E.fails('quizResults', {}, /./, STU) === '');
E.call('saveAnnouncement', { title: 'Review 1 Friday', message: 'Hello', audience: 'students', email: false }, OWNER);
t('student sees student announcement', E.call('bootstrap', {}, STU).announcements.some(x => x.title === 'Review 1 Friday'));
t('staff do not see students-only announcement', !E.call('bootstrap', {}, GUIDE).announcements.some(x => x.title === 'Review 1 Friday'));
t('bad staff folder link refused', E.fails('saveSettings', { staffFolderUrl: 'https://evil.example' }, /Google Drive/, OWNER) === '');
t('only admin changes settings', E.fails('saveSettings', { quizTimed: true }, /./, COORD) === '');
t('audit log shows quiz level/type', E.call('auditLog', {}, OWNER).some(x => /Hard · MCQ/.test(x.detail)));
t('delete team needs exact name', E.fails('deleteTeam', { id: TID2, confirm: 'team 2' }, /exact/, OWNER) === '');
E.call('deleteTeam', { id: TID2, confirm: 'Team 2' }, OWNER);
t('team deleted, member unassigned', !E.call('adminData', {}, OWNER).teams.some(x => x.id === TID2) && !E.call('adminData', {}, OWNER).students.find(s => s.email === 'vikram@demo.edu').teamId === false);

process.exit(t.done() ? 1 : 0);
