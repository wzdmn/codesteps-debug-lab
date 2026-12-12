# CodeSteps — learn debugging by fixing real bugs

**CodeSteps** is an interactive debugging lab for new programmers. Instead of
writing code from a blank page, you do what programmers actually spend their
days doing: read a symptom report, inspect a short buggy snippet, and pick the
fix that addresses the root cause — not just the symptom.

14 hand-written JavaScript and Python challenges cover the bugs beginners (and
plenty of professionals) really hit: off-by-one loops, mutable default
arguments, `=` vs `===`, `forEach` swallowing `await`, numeric sorting that
isn't, list aliasing, closure capture with `var`, string immutability, binary
search that never shrinks, missing recursion base cases, `map` without
`return`, `KeyError` on first sight, and the forgotten `await`.

## Try it

Open `index.html` in any modern browser. That's it.

- **No build step, no server, no sign-up, no network calls.** The whole app is
  one self-contained HTML file (inline CSS + vanilla JS, system fonts, inline
  SVG logo), so it works offline straight from `file://` — handy on a school
  laptop, a plane, or a locked-down classroom network.
- **Full lab** — all 14 bugs. **Quick demo** — a 3-bug sample round.

## How a round works

1. **Read the symptom** — a teammate reports what the code does wrong.
2. **Pick the real fix** — four plausible options; only one fixes the root cause.
3. **Learn the why** — every solve shows an explanation and the corrected code.
4. **Get your report** — grade, score, first-try accuracy, best streak, time,
   a per-skill breakdown across 6 areas (Loops & bounds, Conditionals,
   Collections, Strings, Functions & scope, Async & logic), your weakest area
   with a next step, and a review of every bug. Copy a one-line summary or
   restart instantly.

### Scoring (transparent, shown up front)

| Event | Effect |
|---|---|
| Solve a bug | 100 pts base |
| Wrong attempt | −20 pts from that bug's value (solved bug always earns ≥ 10) |
| Hint 1 / Hint 2 | −15 / −25 pts (a nudge, then a near-answer) |
| Streak | +10 bonus per clean first-try fix once your streak reaches 3 |

Hints are a deliberate trade-off: asking for help is smart, it just isn't free —
exactly like asking a senior engineer to pair with you.

### Accessibility

- Full keyboard play: `1`–`4` or `A`–`D` to select, `H` for a hint, `Enter` to
  check/advance, `R` to restart from the report.
- Semantic landmarks, `radiogroup` answer options with `aria-checked`,
  `aria-live` feedback and hints, a labelled progress bar, visible focus
  rings, skip link, `prefers-reduced-motion` support, and a responsive layout
  that works on a phone.

## Project structure

```
index.html          the entire app (markup, styles, challenge data, game logic, UI)
tests/run-tests.js  Node test harness — extracts the exact core script the
                    browser runs and verifies content + scoring logic
README.md           this file
SUBMIT.md           Devpost submission copy (BUILD 4 ALL)
DEMO-SCRIPT.md      ≤3-minute demo video script with timestamps
LICENSE             MIT
```

The game logic (`createSession`, `answer`, `useHint`, `summarize`, …) is kept
free of DOM access inside a `<script id="core">` block, so the tests exercise
the *same code* the browser runs — no duplicated implementation to drift.

## Tests

Requires only Node (no dependencies to install):

```bash
node tests/run-tests.js
# 39 passed, 0 failed
```

Coverage: challenge content integrity (≥12 challenges, 4 distinct options,
valid answer index, 2 hints each, answers spread across positions), offline
guarantees (no external URLs/assets), demo/full modes, perfect-run scoring
(score equals the computed maximum), hint costs and limits, wrong-answer
penalties and the 10-point floor, streak bonuses, skill breakdown and
weakest-skill detection, grade boundaries, and partial-session summaries.

## Why this exists

Beginner courses overwhelmingly teach *writing* code; almost none teach
*debugging* it, even though reading and fixing broken code is most of the job
and the skill interviews and coursework quietly assume. CodeSteps turns that
gap into a game with immediate feedback, honest scoring, and a report that
tells you what to practise next — free, offline, and usable by anyone with a
browser, including students without reliable internet or a paid course budget.

## AI-use disclosure

Built in December 2026 as an original work for the BUILD 4 ALL hackathon, with
AI assistance: an AI assistant helped draft the challenge content, code, and
documentation, which were then reviewed, tested (see `tests/`), and assembled
by the author. No third-party code, assets, APIs, or datasets are used; all
challenge snippets are original examples of common programming pitfalls.

## License

MIT — see [LICENSE](LICENSE).
