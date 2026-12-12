# BUILD 4 ALL — Devpost submission (copy-paste ready)

Hackathon: https://build4all.devpost.com/ · Rules: https://build4all.devpost.com/rules
Deadline: **Dec 12, 2026, 20:00 PST = Dec 13, 2026, 12:00 CST**
Entrant: solo undergraduate. Demo video ≤ 3 min required (script: `DEMO-SCRIPT.md`).

> Before submitting, replace the two `REPLACE-ME` placeholders (demo video URL,
> and confirm the GitHub URL is live), pick the category that fits best on the
> form, and re-check the rules page for any field this file doesn't cover.

---

## Project name

```
CodeSteps — Learn Debugging by Fixing Real Bugs
```

## Tagline / elevator pitch (short description)

```
An offline debugging lab: fix 14 realistic JavaScript & Python bugs, spend points on hints, build a streak, and get a skill-by-skill report — in one HTML file, no sign-up.
```

## About the project (description — paste into Devpost's markdown editor)

```markdown
## Inspiration

Every beginner course teaches you to *write* code from a blank page. Almost
none teach you to *debug* it — yet reading broken code, forming a hypothesis,
and finding the one line that lies is most of real programming, and the skill
coursework and interviews quietly assume you already have. I wanted a free,
zero-setup way for students to practise that exact skill, including students
on school laptops or unreliable internet.

## What it does

CodeSteps is an interactive debugging lab with **14 hand-written JavaScript and
Python challenges**. Each round gives you a teammate's symptom report ("the
last line always prints undefined", "every new customer inherits the last
customer's cart"), a short buggy snippet, and four plausible fixes — only one
of which addresses the root cause instead of hiding the symptom.

- **Hints with a price**: two hints per bug (a nudge, then a near-answer),
  costing 15 and 25 points. Asking for help is smart — it just isn't free,
  like pairing with a senior engineer.
- **Honest scoring**: 100 points per bug, −20 per wrong attempt (a solved bug
  always earns at least 10), and a +10 streak bonus for clean first-try fixes
  once your streak hits three.
- **Explanations, not just answers**: every solve shows *why* the bug happens
  and the corrected code.
- **A real report**: grade, score, first-try accuracy, best streak, time, a
  breakdown across 6 skill areas (Loops & bounds, Conditionals, Collections,
  Strings, Functions & scope, Async & logic), your weakest area with a
  concrete next step, and a review of every bug. Copy a one-line summary or
  restart instantly.
- **Quick demo mode**: a 3-bug sample round for anyone short on time.
- **Keyboard-first and accessible**: 1–4 / A–D to answer, H for hints, Enter
  to check, R to restart; ARIA live feedback, radiogroup options, labelled
  progress bar, visible focus, reduced-motion support, phone-friendly layout.

The bugs are the classics that actually bite: off-by-one loops, Python's
mutable default arguments, `=` vs `===`, `forEach` swallowing `await`,
JavaScript's alphabetical numeric sort, list aliasing, `var` closure capture,
string immutability, a binary search that never shrinks, missing recursion
base cases, `map` without `return`, `KeyError` on first sight, and the
forgotten `await`.

## How I built it

One self-contained `index.html`: semantic HTML, hand-written CSS (dark editor
theme, system fonts, inline SVG logo), and vanilla JavaScript — **no
frameworks, no build step, no external assets, no APIs, no accounts, no
tracking**. It runs offline straight from `file://`, which is the point:
anyone with a browser can use it, anywhere.

The game logic (sessions, scoring, hints, streaks, skill breakdown) is kept
DOM-free in a dedicated core script block. A dependency-free Node test harness
extracts that exact block from the HTML and runs 39 checks against the same
code the browser executes — content integrity, scoring maths, hint costs,
streak bonuses, grade boundaries, and the offline guarantee.

## Challenges I ran into

- Writing distractors that are *plausibly* right. A good wrong option should
  hide the symptom or fix the wrong layer, so choosing correctly requires
  understanding, not pattern-matching. The correct answer is deliberately
  spread across all four positions.
- Balancing scoring so hints feel worth using but never free, and so a
  hard-won solve still earns something (the 10-point floor).
- Keeping everything — data, logic, UI, styles — in one file while staying
  readable and testable.

## Accomplishments that I'm proud of

- A complete, polished game loop (start → 14 challenges → graded report) in a
  single offline file with zero dependencies.
- 39 automated tests passing against the shipped code, including a test that
  fails if any external URL or asset ever sneaks in.
- Full keyboard play and screen-reader-friendly feedback from the start, not
  bolted on.

## What I learned

Debugging is teachable as a game loop: symptom → hypothesis → fix → explanation.
Designing the *wrong* answers taught me as much about these bugs as writing
the right ones — each distractor is a real misconception someone has had.
I also learned how far vanilla HTML/CSS/JS goes when you skip the framework:
the whole app is one file you can email to a friend.

## What's next for CodeSteps

- More challenge packs (SQL, HTML/CSS, Git) and difficulty tracks.
- A "spot the bug" mode where you click the buggy line instead of choosing a fix.
- Optional classroom mode: a teacher shares one file, students export their
  report summary — still no accounts or servers needed.
- Community-submitted bugs with the same explanation standard.
```

## Built with (tags — add each as a Devpost "built with" tag)

```
html, css, javascript, python (challenge content), node.js (tests), accessibility, offline-first
```

## Try it out / links

```
GitHub repo: https://github.com/wzdmn/codesteps-debug-lab
Demo video: REPLACE-ME (≤3 min, script in DEMO-SCRIPT.md)
How to run: open index.html in any browser — works offline, no install.
```

## Category suggestion

Pick the education / learning / social-good category if the form offers one
(CodeSteps is a free learning tool built for students); otherwise the general
/ best-overall category. Confirm exact category names on the submission form —
do not invent one.

## AI-use disclosure (paste wherever the form asks, or append to description)

```
Built in December 2026 as an original work for BUILD 4 ALL, with AI
assistance: an AI assistant helped draft challenge content, code, and
documentation, which were reviewed and tested by the author (39 automated
tests in the repo). No third-party code, assets, APIs, or datasets are used.
```

## Submission checklist (manual steps for the entrant)

- [ ] Record the ≤3 min demo video using `DEMO-SCRIPT.md`; upload (YouTube/Vimeo unlisted or public) and paste the URL above.
- [ ] Log in / register on Devpost and join BUILD 4 ALL (https://build4all.devpost.com/).
- [ ] Create the project, paste name, tagline, description, built-with tags, GitHub link, video link.
- [ ] Add screenshots: start screen, a challenge mid-solve (hint open), the report screen.
- [ ] Select category + confirm solo/student eligibility fields truthfully.
- [ ] Submit before Dec 12, 2026 20:00 PST (Dec 13, 12:00 CST); screenshot the confirmation.
