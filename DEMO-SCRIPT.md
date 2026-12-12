# CodeSteps — demo video script (≤ 3:00)

**Format:** screen recording of `index.html` in a browser (start from the file
on disk to prove offline use), voiceover or captions. Target **2:40** to leave
buffer under the 3:00 limit. Record at 1080p, browser zoom ~110%, hide
bookmarks bar. Do one practice run first so clicks are smooth.

| Time | On screen | Say / caption |
|---|---|---|
| 0:00–0:15 | Desktop/file manager → double-click `index.html`; app opens instantly. Point at the "Works offline · no sign-up" pill. | "This is CodeSteps. It just opened from a file on my disk — no server, no sign-up, no internet. One HTML file." |
| 0:15–0:35 | Start screen. Scroll slowly over the headline and the scoring cards. | "Courses teach you to write code. Nobody teaches you to debug it. CodeSteps trains exactly that: 14 realistic JavaScript and Python bugs. Hints cost points, wrong guesses cost points, clean fixes build a streak." |
| 0:35–0:45 | Click **Start the full lab**. Challenge 1 (off-by-one) appears; progress bar, score, streak, timer visible. | "Every round starts with a symptom report from a teammate. Here: the last line always prints 'undefined'." |
| 0:45–1:05 | Deliberately pick a wrong option (e.g. C, hide it with an `if`), press Enter / Check. Show the red feedback. | "I can hide the symptom with an if-statement… but that's not the root cause. Wrong fix: minus 20, streak reset — and the game tells me why it isn't enough." |
| 1:05–1:25 | Press `H` for Hint 1 (−15). Then select the correct fix with the keyboard (`1`), Enter. Green feedback + explanation + corrected code. | "Hints are a nudge first, then a near-answer — help is smart, just not free. The real fix: the loop runs one step too far. And I get the explanation, not just a tick." |
| 1:25–1:50 | Next bug: numeric sort. Answer correctly first try. Next: one more, answer correctly; point at streak/score in the HUD. | "JavaScript sorts 10 before 2 because it compares strings. Clean fixes stack a streak — from three in a row, each one earns a bonus." |
| 1:50–2:05 | Click **End session** (or finish a pre-played demo round — see note) to reach the report. | "Whenever I stop, I get a real report — not just a score." |
| 2:05–2:30 | Report screen: grade ring, first-try %, best streak, skill breakdown bars, weakest-area advice. Expand one review item. | "Grade, first-try accuracy, best streak, and a breakdown across six skill areas. It names my weakest area and what to practise next, and I can review every bug and its fix." |
| 2:30–2:45 | Click **Copy summary**, then **Restart**; briefly show the Quick demo button on the start screen (Back to start). | "Copy a one-line summary for a teacher or a friend, restart instantly, or run the 3-bug quick demo. Fully keyboard-playable, screen-reader friendly, works on a phone." |
| 2:45–2:55 | Back on the start screen / title card with repo URL. | "CodeSteps: learn debugging by fixing real bugs. Free, offline, one file. Thanks for watching!" |

**Total: ≈ 2:55 max, aim 2:40.**

## Recording notes

- **Pre-play option (recommended for a fuller report):** before recording,
  play the full lab once in a separate tab so you know the answers; during
  recording either (a) end the session early as scripted — the report still
  shows skills for solved bugs — or (b) record the report segment from a
  completed run and cut it in. Either is honest as long as it's the real app.
- Show the keyboard at least once (`H`, `1`, `Enter`) — accessibility is a
  selling point; mention it in voiceover.
- Keep the cursor moving slowly; pause ~1s on the explanation and the report
  so judges can read.
- Captions: enable auto-captions on upload, or burn in the "Say" column.
  Judges may watch muted.
- File name / title: `CodeSteps — Learn Debugging by Fixing Real Bugs (BUILD 4 ALL demo)`.
- Description for the video: one line + GitHub link
  `https://github.com/wzdmn/codesteps-debug-lab`.
