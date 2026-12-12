"use strict";
/* CodeSteps logic tests — extracts the <script id="core"> block from index.html
   (the exact code the browser runs) and exercises it in Node. No dependencies.
   Run: node tests/run-tests.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const m = html.match(/<script id="core">([\s\S]*?)<\/script>/);
if (!m) { console.error("FAIL: core script block not found"); process.exit(1); }
const sandbox = { module: { exports: {} }, console, Date };
vm.createContext(sandbox);
vm.runInContext(m[1], sandbox);
const C = sandbox.module.exports;

let passed = 0, failed = 0;
function ok(cond, name) {
  if (cond) { passed++; console.log("  ok - " + name); }
  else { failed++; console.log("  FAIL - " + name); }
}
function eq(a, b, name) { ok(a === b, name + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

console.log("Content integrity");
ok(C.CHALLENGES.length >= 12, "at least 12 challenges (" + C.CHALLENGES.length + ")");
const ids = new Set();
let contentOk = true;
for (const c of C.CHALLENGES) {
  if (ids.has(c.id)) contentOk = false;
  ids.add(c.id);
  if (!c.title || !c.scenario || !c.code || !c.question || !c.explanation || !c.fix) contentOk = false;
  if (!Array.isArray(c.options) || c.options.length !== 4) contentOk = false;
  if (!(c.answer >= 0 && c.answer < 4)) contentOk = false;
  if (!Array.isArray(c.hints) || c.hints.length !== 2 || c.hints.some(h => !h)) contentOk = false;
  if (new Set(c.options).size !== 4) contentOk = false;
}
ok(contentOk, "every challenge: unique id, 4 distinct options, valid answer, 2 hints, explanation + fix");
const cats = new Set(C.CHALLENGES.map(c => c.category));
ok(cats.size >= 5, ">=5 skill categories (" + [...cats].join(", ") + ")");
ok(C.CHALLENGES.some(c => c.lang === "JavaScript") && C.CHALLENGES.some(c => c.lang === "Python"), "both JS and Python present");
const answerSpread = new Set(C.CHALLENGES.map(c => c.answer));
eq(answerSpread.size, 4, "correct answers spread across all 4 positions");

console.log("Offline / self-contained");
ok(!/https?:\/\//.test(html.replace(/<!--[\s\S]*?-->/g, "")), "no external URLs in index.html");
ok(!/<link|<img|src=/.test(html), "no external assets (no link/img/src)");

console.log("Demo mode");
let s = C.createSession("demo");
eq(s.items.length, 3, "demo has 3 sample challenges");
eq(s.items.map(i => i.id).join(","), C.DEMO_IDS.join(","), "demo picks the curated ids");
s = C.createSession("full");
eq(s.items.length, C.CHALLENGES.length, "full lab has every challenge");

console.log("Scoring: clean run");
s = C.createSession("full"); C.beginChallenge(s);
let guard = 0;
while (s.index < s.items.length && guard++ < 100) {
  const r = C.answer(s, s.items[s.index].answer);
  if (!r.correct) break;
  C.advance(s);
}
const sum = C.summarize(s);
eq(sum.firstTry, C.CHALLENGES.length, "perfect run: all first-try");
eq(s.score, C.maxScore(s), "perfect run score == maxScore (" + s.score + ")");
eq(sum.pct, 100, "perfect run = 100%");
eq(sum.grade, "S", "perfect run grade S");
eq(sum.bestStreak, C.CHALLENGES.length, "best streak = challenge count");
ok(s.finishedAt !== null, "finishedAt set after last advance");

console.log("Scoring: hints, wrong attempts, floor");
s = C.createSession("demo"); C.beginChallenge(s);
const h1 = C.useHint(s), h2 = C.useHint(s), h3 = C.useHint(s);
eq(h1.cost, 15, "hint 1 costs 15"); eq(h2.cost, 25, "hint 2 costs 25");
eq(h3, null, "third hint refused");
eq(s.hintsUsed, 2, "hintsUsed counted");
let wrong = (s.items[0].answer + 1) % 4;
let r = C.answer(s, wrong);
eq(r.correct, false, "wrong answer rejected"); eq(s.score, 0, "no points for wrong answer");
eq(s.streak, 0, "streak reset on wrong answer");
r = C.answer(s, s.items[0].answer);
eq(r.points, 100 - 20 - 15 - 25, "points = 100 -20 wrong -15 -25 hints = 40");
eq(r.firstTry, false, "not first-try after a miss");
r = C.answer(s, s.items[0].answer);
eq(r.ignored, true, "answering a solved challenge is ignored");

console.log("Scoring: minimum points floor");
s = C.createSession("demo"); C.beginChallenge(s);
C.useHint(s); C.useHint(s);
for (let i = 0; i < 3; i++) C.answer(s, (s.items[0].answer + 1 + i) % 4 === s.items[0].answer ? (s.items[0].answer + 1) % 4 : (s.items[0].answer + 1 + i) % 4);
r = C.answer(s, s.items[0].answer);
eq(r.points, 10, "heavily penalised solve still earns the 10-point floor");

console.log("Streak bonus");
s = C.createSession("full"); C.beginChallenge(s);
const bonuses = [];
for (let i = 0; i < 5; i++) { bonuses.push(C.answer(s, s.items[s.index].answer).bonus); C.advance(s); }
eq(bonuses.join(","), "0,0,10,10,10", "bonus starts at streak of 3");
eq(s.score, 5 * 100 + 30, "score includes bonuses");

console.log("Skill breakdown + grades");
s = C.createSession("full"); C.beginChallenge(s);
guard = 0;
while (s.index < s.items.length && guard++ < 100) {
  // miss once on every Loops challenge, clean elsewhere
  if (s.items[s.index].category === "Loops & bounds") C.answer(s, (s.items[s.index].answer + 1) % 4);
  C.answer(s, s.items[s.index].answer);
  C.advance(s);
}
const sum2 = C.summarize(s);
eq(sum2.weakest.category, "Loops & bounds", "weakest skill identified");
ok(sum2.skills.every(sk => sk.pct >= 0 && sk.pct <= 100), "skill percentages in range");
eq(sum2.skills.reduce((a, sk) => a + sk.total, 0), C.CHALLENGES.length, "skill totals cover all challenges");
eq(C.gradeFor(95), "S", "grade 95=S"); eq(C.gradeFor(80), "A", "grade 80=A");
eq(C.gradeFor(65), "B", "grade 65=B"); eq(C.gradeFor(50), "C", "grade 50=C"); eq(C.gradeFor(10), "D", "grade 10=D");

console.log("Partial session summary (quit early)");
s = C.createSession("full"); C.beginChallenge(s);
C.answer(s, s.items[0].answer);
const sum3 = C.summarize(s);
eq(sum3.total, 1, "summary counts only solved challenges");
ok(sum3.weakest !== null, "weakest present for partial session");

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
