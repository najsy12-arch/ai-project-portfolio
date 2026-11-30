<div align="center">

# Alex Jung — AI-Directed Software Development

**Math educator (11 years) building real tools for real problems by directing AI coding agents**

[English](README.md) · [한국어](README.ko.md)

![Repositories](https://img.shields.io/badge/repositories-18-2ea44f)
![App Store releases](https://img.shields.io/badge/App%20Store%20releases-3-0a84ff)
![Commits](https://img.shields.io/badge/commits-3%2C837-6f42c1)
![Built with AI agents](https://img.shields.io/badge/built%20with-Claude%20Code%20%C2%B7%20Codex-d97757)

</div>

> **How to read this portfolio.** I do not write code by hand. I find the problem, define requirements, make design and product decisions, test on real devices, and approve every release. AI coding agents (mostly Claude Code, plus Codex and Lovable) write the code. About **90% of the 3,837 commits** across my repositories are authored or co-authored by AI agents. The project source code is private, so this repository is a summary of what was built and what was learned, with numbers taken from Git history and project records.

---

## About me

- **Math instructor for 11 years**, now vice-principal of a private math academy in Korea.
- I started building software in 2026 to fix problems I saw every day: making exam papers takes too long, academy admin tools are hard to use on a phone, and my family needed simple tools of its own.
- **What I bring:** education domain knowledge, finding the real user problem, turning it into clear requirements, and running many AI agents as a structured team (design → build → review → QA → security → release).

| Focus area | What it looks like in practice |
|---|---|
| Education tools | Exam-paper generator with a large question bank, AI similar-problem generation with self-checking, consultation system for an academy |
| Shipping apps | 3 iOS apps released on the App Store (web → Capacitor → iOS), Android in closed testing |
| AI pipelines | LLM generation + independent verification, AI video production pipeline, Claude API features inside products |
| Running AI agents | Role-based agent "departments", cross-review rules, daily auto briefings, a status dashboard that reads every repo |

---

## Featured projects

### 1. MathDuck — exam-paper studio with a large math question bank
`Next.js` `TypeScript` `Postgres (Drizzle)` `KaTeX` `Claude API` `Headless Chrome PDF` · **Deployed and in use; regular classroom use not yet measured**

A teacher picks units, difficulty and item count; the site builds a printable exam with a quick answer grid and full solutions as one PDF.

- **Question bank:** project records list **about 51,000 items** (Nov 30, 2026), mostly digitized legacy academy materials (~33,700) plus past-exam and other internal-use items. *Live database count is pending an independent check; most items are still marked "not yet reviewed".*
- **AI generation with verification:** ~2,800 AI-generated items. Each generated problem is **re-solved without seeing the answer**; if it fails, a stronger model regenerates it. Nightly batches are graded by a separate judge (pass / fixed-then-pass / reject) and logged.
- **Hard problems solved:** keeping long AI jobs inside a 5-minute serverless limit (step-split background jobs), Korean math line-breaking rules for print, a safe SVG sanitizer for AI-drawn figures, PDF export moved to server-side Chrome (~3 s for 15 pages), and "back up only the rows this run will change" so a bad import can be undone with one command.
- Colleague teachers can use the bank from ChatGPT through an MCP plugin with OAuth login.
- 520 commits · Sep 22 → Nov 30, 2026

### 2. Cheonmyeong: Three Kingdoms Hero Defense — released mobile game
`JavaScript` `PixiJS` `Web Worker` `Capacitor iOS` · **Released on the App Store (Korea), v1.0 Oct 31 → v2.0 Nov 23, 2026**

A short-session strategy defense game with chibi Three Kingdoms heroes and a 6-chapter conquest mode.

- Game rules run in a **Web Worker with a seeded RNG**, fully separate from rendering, so an interrupted game resumes by replaying the seed and inputs.
- **Bot balance simulations** produced before/after tuning tables; a release check fails the build if any leftover placeholder names remain.
- Music and sound effects are **synthesized in code**, so there are no audio licensing issues.
- Claude handled rules and code; Codex handled UI and art work; I set the design rules, tuned difficulty and approved each release.

### 3. Our Family Budget (우리집 가계부) — household finance app
`JavaScript` `Supabase (Postgres + RLS)` `Vercel` `Capacitor iOS/Android` · **Released on the App Store (v1.0 → v1.1, Nov 2026); Android in closed testing**

A shared budget app for a household: spending, budgets, calendar, on-device receipt OCR, family invite links, Apple/Kakao sign-in. ~140 automated tests.

- **App Store review:** rejected twice in July under guideline 5.6 → found the cause (new users saw an empty app), fixed it, appealed successfully, simplified the app, then shipped.
- **Security before public sign-up:** found that a logged-in user could see other households; locked it down with row-level security and sign-up only through a database function.
- **Automation:** an iPhone Shortcut turns card-payment notifications into expense entries; an `.ics` feed and two-way iPhone calendar sync.
- Worked within a 12-serverless-function free-tier limit by merging endpoints.

### 4. Quiet Study Room (고요한 독서실) — silent online study room
`React` `TypeScript` `three.js / R3F` `Supabase Realtime` `Capacitor iOS (Swift)` · **Released on the App Store (v1.0 Nov 12 → v2.1 Nov 26, 2026)**

Study silently "together" in a shared 3D room: avatars, focus timer on the lock screen, study logs, friends, a central library with a lounge.

- **Nearly 100 weekly users** in late November 2026 (43 → 97 in project records on Nov 23; 99 in the production database on Nov 30). Honest gap: 7-day return rate is 12–20%.
- **Fixed dropped presence:** traced it to the realtime service's message rate limit → send every 5 s, only changed values, batched.
- **3D on phones:** only the 5 nearest avatars are fully animated, quality steps down automatically when FPS drops, with a 2D fallback; baked lighting and compressed textures.
- Lock-screen timer (Live Activity) and "lock = studying, other app = distracted" detection in native Swift.
- 487 commits and 181 merged PRs in under a month; 30 check scripts run in CI on every PR.

### 5. AI Content Studio — AI-run short-form video channel
`Remotion` `React/TypeScript` `Python` `Whisper` `TTS` · **In production (19 episodes published)**

A pipeline where AI "departments" research, fact-check, script, voice, render and package Korean AI-news shorts and Claude tutorials.

- brief → fact-check → script → TTS → word timing with Whisper (subtitle text always comes from the script) → Remotion render → covers and carousels.
- **Automatic quality gate:** script-match ≥ 0.95, loudness −14 LUFS, frame checks; low-scoring voice takes are re-generated with new seeds.
- My input is designed down to **3 touches per tutorial episode and 0 per news short**.
- 1,094 commits · Oct 28 → Nov 30, 2026

<p align="center">
  <img src="images/hero-defense-gameplay.jpg" width="49%" alt="Hero Defense prototype gameplay">
  <img src="images/hero-defense-levelup-cards.jpg" width="49%" alt="Hero Defense level-up card choice">
  <br><sub>Hero Defense (Godot 4 prototype): gameplay and level-up card choice. Characters: KayKit (CC0).</sub>
</p>

---

## All projects

**Status legend:** 🟢 Released / in production · 🔵 Implemented, in personal use · 🟡 Prototype · ⚪ Stopped or paused

### Education
| Project | What it is | Stack | Status |
|---|---|---|---|
| **MathDuck** | Exam papers + answer keys + solutions as PDF from a question bank; AI similar problems with self-checking | Next.js, Postgres, Claude API | 🟢 |
| **Academy consultation system** | Internal academy system: learning status, progress roadmaps, parent-consultation slides and handouts, attendance and staff roles | Next.js, Supabase | 🟢 |
| **AI lesson review (demo)** | Static demo + full spec for an AI assistant that helps review lessons; mock data only | Vanilla JS | 🟡 |

### Apps released on the App Store
| Project | What it is | Stack | Status |
|---|---|---|---|
| **Cheonmyeong: Three Kingdoms Hero Defense** | Short-session strategy defense game, 6-chapter story mode | PixiJS, Web Worker, Capacitor | 🟢 iOS |
| **Our Family Budget** | Shared household budget, calendar sync, Shortcut auto-entry | Supabase, Capacitor | 🟢 iOS · Android closed test |
| **Quiet Study Room** | 3D silent study room with realtime presence and lock-screen timer | R3F, Supabase Realtime, Swift | 🟢 iOS · Android closed test |

### Family & personal tools
| Project | What it is | Stack | Status |
|---|---|---|---|
| **Home Dashboard** | Family dashboard: finance plan, child growth diary (photo/voice/video), AI work-status board, iPhone buttons that open things on a Mac | Next.js, Supabase, Cloudflare R2, Tailscale | 🟢 |
| **Trip Guide Video** | Travel itinerary → guidebook → auto-playing satellite-map video; Claude API research fills the guidebook | Static JS, MapLibre, Claude API | 🔵 |
| **Garden Content Studio** | Turns a family member's plant photos and voice notes into a plant dictionary, carousels and reels | Python, ffmpeg, Whisper, TTS | 🔵 |
| **Home Mood Studio** | 3D interior mood preview for one floor plan | three.js | 🟡 |

### Content & commerce
| Project | What it is | Stack | Status |
|---|---|---|---|
| **AI Content Studio** | AI-run short-form channel with automated QA | Remotion, Python, Whisper | 🟢 |
| **Seller Note** | Admin app for a one-person consignment business: products, orders, costs, profit, role-based access | Next.js, Prisma | 🟢 personal use |
| **Seller Note proxy** | Static-IP outbound proxy for a marketplace API allowlist; holds no marketplace credentials | Node.js | 🟡 not deployed |

### Games & experiments
| Project | What it is | Stack | Status |
|---|---|---|---|
| **Hero Defense** | Godot 4 hero-growth defense; headless auto-play smoke test before every push, plus a balance simulator | Godot 4, GDScript | 🟡 |
| **Pup Defense Run** | First experiment (Apr 2026), generated with Lovable | React, TypeScript | ⚪ |
| **Our Run** | One-file demo site for a running club app | HTML | 🟡 |
| **Fan edition web game** | Earliest version of the defense game, built on a third-party anime theme; kept private and not released | JavaScript | ⚪ |
| **Crypto lag research** | Tested whether price lag between two exchanges is profitable after fees. always-on data collection + paper trading → **no edge, stopped after 4 days** | Python, pytest | ⚪ |
| **Project Forge** | Robot-rental prototype: simulated robot, usage metering, live dashboard, remote control | Python, PyBullet, Flask | ⚪ paused |

---

## Development activity

| Metric | Value | Source |
|---|---|---|
| Repositories with project code | 18 | GitHub |
| Commits (all branches) | 3,837 | Git history, Nov 30, 2026 |
| Commits authored/co-authored by AI agents | ~3,470 (≈90%) | Commit authors and `Co-Authored-By` trailers |
| Code (rough line count, default branches, no lockfiles) | ~258,000 lines | TypeScript 169k · JavaScript 41k · SQL 10k · HTML 9k · Python 9k · CSS 9k · GDScript 6k · Swift 3k |
| Most active period | Jul 2026 → now (first experiment Apr 2026) | Git history |
| App Store releases | 3 apps, 12 versions shipped | Release notes in each repo |

```mermaid
timeline
    title 2026
    April : First experiment with Lovable
    July : Family budget app (web + iOS) : Two App Store rejections, then a successful appeal
    September : MathDuck exam studio
    October : Home dashboard : Game released on the App Store (Oct 31) : AI content studio
    November : Quiet Study Room released (Nov 12) and updated to v2.1 : Family budget app released : Hero Defense prototype : Trip guide video
```

---

## How I work with AI

```mermaid
flowchart LR
    A[Problem I see at work or home] --> B[Requirements and decisions<br/>written by me]
    B --> C[Design agent]
    C --> D[Build agents<br/>Claude Code / Codex]
    D --> E[Review agents<br/>data · QA · security]
    E --> F{Irreversible?<br/>prod DB, deploy, cost}
    F -- yes --> G[My approval]
    F -- no --> H[Preview link]
    G --> I[Release]
    H --> I
    I --> J[Daily briefing +<br/>status board]
    J --> A
```

- **Agents as a team:** separate agents for design, front end, back end, data, QA, security and operations. Whoever builds something cannot approve it; at least one other agent reviews it.
- **Clear approval line:** agents move fast on reversible work; production database changes, production deploys, deletions and anything that costs money wait for my explicit approval, with a written rollback plan.
- **Every repo reports its own status** (`STATUS.md` + `HANDOFF.md`); a dashboard reads them twice a day, and a morning job writes a briefing for my phone assistant.
- **Verification over trust:** AI output is checked by something independent — re-solving generated math problems, Whisper scoring of AI voices, headless auto-play of games, bot balance simulations, tests for data collectors.
- **Knowing when to stop:** the crypto research was set up to *disprove* the idea; when the data showed the gap was smaller than fees, I stopped it in 4 days.

<p align="center">
  <img src="images/second-brain-map.jpg" width="80%" alt="3D map of documents and data across all projects">
  <br><sub>A "second brain" view on the home dashboard: documents, data and images from every repository, grouped by area.</sub>
</p>

---

## What I keep solving (recurring problems)

| Problem | Where | Approach |
|---|---|---|
| AI output can be wrong | MathDuck, content studio | Independent re-check, stronger model on failure, keep pass/fix/reject logs |
| Serverless time and free-tier limits | MathDuck, family budget app | Split jobs into steps, merge endpoints, lighter backups |
| Data must not leak between users | Family budget app, study room | Row-level security, sign-up through database functions, no personal data in screenshots |
| App Store review | 3 apps | Read the rejection, fix the root cause, appeal, simplify before resubmitting |
| Phones are slow | Study room, games | Level-of-detail, pooled effects, work moved to Web Workers |
| One person, many projects | All | Status files in every repo, daily briefings, agent roles |

---

## Open source direction

None of my project repositories is public yet. These are parts that could be cut out as standalone, reusable tools because they do not depend on private data. They are **plans**, not released software.

| Candidate | From | What it would do |
|---|---|---|
| **Korean math typesetting kit** | MathDuck | Line-breaking rules for math in Korean text, answer-grid layout, repair of common LaTeX/JSON mistakes in LLM output |
| **Verified LLM problem generator** | MathDuck | Generate → solve blind → compare → regenerate loop, with a pass/fix/reject log format |
| **Safe SVG for AI-drawn figures** | MathDuck | Allow-list SVG sanitizer + safe math-expression evaluator (no `eval`) |
| **Lightweight Postgres undo** | MathDuck | Back up only the rows a script will change; one-command restore |
| **Godot headless smoke test** | Hero Defense | Auto-play the game headlessly before every push and fail on any error log |
| **Procedural game sound synth** | Cheonmyeong | Rights-free sound effects and music generated in code |
| **Agent operations kit** | All repos | Templates for `STATUS.md`/`HANDOFF.md`, agent role docs and approval rules |

Before publishing any of these I will strip private data, add tests and a license (MIT for code), and write usage docs.

## Next

- Verify the question-bank numbers directly against the live database and record human review status.
- Android production release for the apps now in closed testing.
- Improve retention in the study room (7-day return 12–20%).
- Extract the math typesetting kit as the first open-source package.

---

<sub>Numbers come from Git history and project records as of Nov 30, 2026. Anything not verified is labeled as such. No source code, student data, academy data, copyrighted problem text or family financial data is included in this repository.</sub>
