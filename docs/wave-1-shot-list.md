# Wave 1 marketing screenshots — shot list

Context: PR raibhaskarr/pravnya-marketing#21 adds the AAC, Visual schedules and Call Pravnya pages plus Features / How-it-works rewrites. This doc tells you how to capture the 11 new screenshots the PR references.

## 1. Local setup (done for you)

- Backend running on **http://localhost:4011**
- Parent-app running on **http://localhost:5173**
- Demo parent seeded on your local DB:
  - email: `maya.demo@pravnya.example`
  - password: `Demo-pass-123`
- Two kids under that parent:
  - **Maya** (5, F) — English AAC board (Core-24), English Bath time schedule, "Name familiar objects" goal with 12 evidence entries across 2 weeks (Attempted → Partial → Correct, so Growth has a real trend).
  - **Aarav** (5, M) — Hindi Mealtime AAC board, Hindi सोने का समय (Bedtime) schedule, same goal shape.

Switch kids from the kid-switcher in the Home header (top-left).

If you need to re-seed (e.g., messed up state): `cd backend && node --import tsx scripts/seed-marketing-demo.ts`. Idempotent — re-runs don't duplicate.

## 2. Viewport + export

Browser: **Chrome DevTools device toolbar**. Add a custom device:
- Width: **375**
- Height: **812** (iPhone-ish, matches the aspect of our existing captures)
- DPR: **3**

So a native capture comes out at 1125×2436. The workflow doc says 1179×2556 — that's iPhone 15 Pro. Either is fine; pick one and stay consistent across the set. Export each as **PNG** at full quality, then convert:

```bash
cwebp -q 85 input.png -o screenshot-NAME.webp
# or if you don't have cwebp:
ffmpeg -i input.png -q:v 85 screenshot-NAME.webp
```

Target directory: `pravnya-marketing/website/public/assets/screenshots/`.

Before committing each file, run through the PII checklist in `pravnya-marketing/docs/production-screenshot-workflow.md` § 3. The seeded data is synthetic, so the only risks are: your own browser extensions showing, your OS notifications showing, or a devtools panel being visible.

## 3. The 11 shots

### Set A — The hero AAC shots (4)

**A1 · `screenshot-aac-board.webp`**
- Sign in, switch to **Maya**, open the AAC board (Home → AAC card → Open board).
- State: Home page of the board, Core-24 layout. Tap four cells: **I**, **want**, **more**, **eat**. The sentence bar at the top should show those four words in order.
- Capture the whole board including the sentence bar and the "Hold to close" / "Hold to edit" chips at the bottom.

**A2 · `screenshot-aac-english.webp`**
- Same as A1 but with the sentence bar **empty** (just opened).
- This is the "English" side of the en/hi comparison, so make sure the labels are English.

**A3 · `screenshot-aac-hindi.webp`**
- Switch kid to **Aarav**. Open his board (Mealtime, Hindi).
- State: Home page of the Mealtime board; pictures visible, Devanagari labels on each cell.
- Empty sentence bar. This is the "Hindi" side of the comparison.

**A4 · `screenshot-aac-weekly.webp`**
- Switch back to **Maya**. Open her Home tab.
- Scroll to the "AAC use this week" card (it only shows if there are taps logged).
- **You'll need to tap a few cells on Maya's board first** — go to the board, tap "I", "want", "water", "more" a dozen times across cells, come back to Home, wait a minute or refresh. The card should show top words.

### Set B — Visual schedules (4)

**B1 · `screenshot-schedule-step.webp`**
- As Maya, open "Bath time" schedule from Home (Today's schedules card).
- Tap the first picture to start. You're now in "running" mode with one picture big on screen.
- Capture at step 2 or 3 (not the very first — more interesting than a toothbrush). The big picture fills the screen; the "Done" button is visible at the bottom.

**B2 · `screenshot-schedule-english.webp`**
- As Maya, open "Bath time" schedule from Home.
- State: the step list before you start (you see all steps as picture cards vertically).
- This is the "English" side of the comparison.

**B3 · `screenshot-schedule-hindi.webp`**
- Switch to Aarav. Open "सोने का समय" (Bedtime) schedule.
- Same state as B2: the step list, before starting.
- Devanagari labels on each step.

**B4 · `screenshot-schedule-reminder.webp`**
- This one is the hardest. Options:
  - **Easiest**: skip for now. The page copy mentions reminders but the screenshot slot can go without.
  - **Phone screenshot**: on your Android phone with Pravnya installed, let a schedule-reminder notification land (or trigger one from admin), then screenshot the notification shade.
  - **Mocked**: skip and I'll replace the `<PhoneMockup>` slot with a text-only block.
- Flag to me in a reply which you want and I'll adjust the AAC page accordingly.

### Set C — Features cards (3)

**C1 · `screenshot-call-pravnya.webp`**
- As Maya, open Activities → there should be a Session card (if not, publish one as a tenant admin). Start it. Tap "Call Pravnya".
- State: the call UI with the "listening" indicator visible. If your local backend doesn't have Gemini keys configured, this will fail to connect — in that case, capture the call UI in the "connecting" state (also works).
- Fallback if Gemini is unavailable locally: screenshot the pre-call confirmation screen ("Call Pravnya?") and we treat that as the hero.

**C2 · `screenshot-home-session.webp`**
- As Maya, open Activities → open a published home session → Start.
- State: during the "explain" phase, with Pravnya's animated face visible.
- Note: this needs a published home session, which the seed script does **not** create. If you want this shot, use the admin side (http://localhost:5174) to publish a short practice session for Maya, then come back.
- Fallback: skip; I'll simplify the How-it-works section to use the existing `screenshot-ai-review.webp`.

**C3 · `screenshot-activities.webp` (update)**
- As Maya, open Activities tab.
- State: an activity walkthrough in mid-flow — step 2 or 3 of a guide, with the "Done" button visible.
- Requires a goal with a walkthrough attached. If your seed data doesn't show one, we can defer and keep the existing Activities screenshot.

## 4. After you capture

1. Convert each to WebP at 85 quality.
2. Drop into `pravnya-marketing/website/public/assets/screenshots/` with the exact filename from the shot list.
3. Open `pravnya-marketing/website/public/assets/screenshots/README.md` and add any new filenames to the list (keeping alphabetical order).
4. Commit on the `marketing-wave-1-aac-schedules-hindi` branch:
   ```
   git add website/public/assets/screenshots/screenshot-*.webp
   git commit -m "Wave 1 screenshots"
   git push
   ```
5. Flip PR #21 from Draft to Ready.

## 5. Shots you can skip without stalling the PR

If any of **A4** (weekly), **B4** (reminder), **C2** (home session), **C3** (activities walkthrough) are too much hassle, tell me which — I'll either simplify the page copy to not require them, or leave a text-only block where the mockup was. The 6 remaining shots (A1–A3, B1–B3, C1) are the ones the PR genuinely needs.

## 6. When to stop the local servers

- `kill $(cat /tmp/backend-dev.pid)`
- `kill $(cat /tmp/parent-app-dev.pid)`

Or restart your shell. Both are tagged in `/tmp/*.pid`.
