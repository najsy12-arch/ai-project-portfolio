<div align="center">

# Alex Jung — Math Educator Shipping Real Products with AI Agents

**I lead AI coding agents end to end: finding the problem, defining requirements, designing the system, managing development, verifying quality, and releasing to real users.**

[English](README.md) · [한국어](README.ko.md) · [Public code & demos](#public-projects)

![App Store releases](https://img.shields.io/badge/App%20Store%20releases-3-0a84ff)
![Repositories](https://img.shields.io/badge/repositories-18-2ea44f)
![Commits](https://img.shields.io/badge/commits-3%2C837-6f42c1)
![Built with AI agents](https://img.shields.io/badge/built%20with-Claude%20Code%20%C2%B7%20Codex-d97757)

</div>

<a id="public-projects"></a>

## Public code & demos

I publish standalone tools with examples and tests while keeping production apps and private data separate. **Source previews** are publicly readable; no reuse license has been added to the previews below. The demos are listed separately.

**Where these came from:** I built these tools around problems I ran into while shipping apps: keeping Korean text and formulas together on exam papers, restoring study timers after suspension, and isolating data between shared budget spaces. Some repos extract existing logic; others reimplement the pattern as a small, tested example. The public repos are separate from the original apps.

<!-- public-projects:start -->

### Education and document tools

- **[Korean Math Typesetting Kit](https://github.com/najsy12-arch/korean-math-typesetting)**: Korean and LaTeX line-break hints, a text demo, and grayscale worksheet SVGs with a single-point label that avoids nearby graph elements when possible. [Try it live](https://korean-math-typesetting-demo.vercel.app/)
- **[Korean Receipt Total Parser](https://github.com/najsy12-arch/korean-receipt-total-parser)**: Extract explicit KRW totals from receipt text, withhold ambiguous values and use synthetic examples only.

### Focus and activity tools

- **[Focus Session Lock Kit](https://github.com/najsy12-arch/focus-session-lock-kit)**: Focus lock and release rules, plus own-app away signals and seat hold for web and Capacitor; no other-app monitoring.
- **[Resumable Session Clock](https://github.com/najsy12-arch/resumable-session-clock)**: Timestamp-based pause, resume and restore without relying on background ticks.
- **[Running Pace Engine](https://github.com/najsy12-arch/running-pace-engine)**: Deterministic running-status and pace-following logic with synthetic scenarios.
- **[Watch-to-Phone Handoff](https://github.com/najsy12-arch/watch-to-phone-handoff)**: An offline simulator for app availability, account confirmation, cancellation, and expiry. No real devices or authentication.

### Creative and game-development tools

- **[Itinerary Route Timeline](https://github.com/najsy12-arch/itinerary-route-timeline)**: Distance-based route sampling for itinerary animations, without maps, tiles or API keys.
- **[Godot Headless Smoke Runner](https://github.com/najsy12-arch/godot-headless-smoke)**: Run a Godot project without a window and check exit status, errors and a success marker.
- **[Procedural Room Furniture](https://github.com/najsy12-arch/procedural-room-furniture)**: Create sofa, armchair, coffee-table and pouf meshes from Three.js primitives; no real home layout.

### Sharing and permissions

- **[Supabase Invite-Only Workspace](https://github.com/najsy12-arch/supabase-invite-only-workspace)**: A standalone PostgreSQL example for account-bound invites and members-only notes, tested with two synthetic workspaces.
- **[Ephemeral Room Location](https://github.com/najsy12-arch/ephemeral-room-location)**: An in-memory, opt-in policy for same-room markers, expiry and revocation. No GPS or network integration.

### Public demos

- **[Academy AI Lesson Review](https://github.com/najsy12-arch/academy-ai-lesson-review)**: Demo using synthetic data, not records from a real academy.
- **[Our Run](https://github.com/najsy12-arch/our_run)**: A small public one-page demo.

<!-- public-projects:end -->

## Key results

<table>
<tr>
<td align="center"><h2>3</h2>apps live on the<br>App Store</td>
<td align="center"><h2>~100</h2>weekly users<br>(Quiet Study Room)</td>
<td align="center"><h2>~51,000</h2>items in the math<br>question bank*</td>
<td align="center"><h2>3,837</h2>commits</td>
<td align="center"><h2>18</h2>repositories<br>(19 projects)</td>
<td align="center"><h2>11 yrs</h2>in math<br>education</td>
</tr>
</table>

- **App Store:** [Quiet Study Room](https://apps.apple.com/kr/app/id6832226049) · [Cheonmyeong: Three Kingdoms Hero Defense](https://apps.apple.com/kr/app/id6826170966) · [Our Family Budget](https://apps.apple.com/kr/app/id6787582148)
- Weekly users: 99 in the production database on Nov 30, 2026.
- \* Question bank size is taken from project records (Nov 30, 2026). A direct count in the live database is still pending, and most items are not yet human-reviewed.
- 19 projects live in 18 repositories: the released game and its earlier fan edition share one repository.

## Core strengths

| Strength | In practice |
|---|---|
| **Managing AI agents** | I run Claude Code and Codex as a team with separate roles: design, front end, back end, data, QA, security, operations |
| **Independent verification** | AI output is checked by something other than the agent that made it: blind re-solving of generated math problems, Whisper scoring of AI voices, headless auto-play of games, bot balance simulations |
| **Clear roles and approvals** | The agent that builds something cannot approve it. Reversible work moves fast; production database changes, deploys, deletions and costs wait for my approval with a written rollback plan |
| **Shipping real products** | 3 iOS apps through App Store review (including a rejection, root-cause fix and appeal), Android closed testing, production web services |
| **Education domain** | 11 years teaching math; the problems I solve come from the classroom and academy operations |

## About me

- **Math instructor for 11 years**, now vice-principal of a private math academy in Korea.
- I started building software in 2026 to fix problems I saw every day: making exam papers takes too long, academy admin tools are hard to use on a phone, and my family needed simple tools of its own.
- I own the problem definition, requirements, product and design decisions, device testing and every release. AI coding agents (mostly Claude Code, plus Codex and Lovable) do the implementation under that direction.
- Most project source code is private, so this repository summarizes what was built and what was learned, with numbers taken from Git history and project records.

---

## Featured projects

### 1. MathDuck — exam-paper studio with a large math question bank
`Next.js` `TypeScript` `Postgres (Drizzle)` `KaTeX` `Claude API` `Headless Chrome PDF` · **Deployed and in use; regular classroom use not yet measured**

A teacher picks units, difficulty and item count; the site builds a printable exam with a quick answer grid and full solutions as one PDF.

- **Question bank:** project records list **about 51,000 items** (Nov 30, 2026), kept for internal use only. *A direct count in the live database is pending, and most items are still marked "not yet reviewed".*
- **AI generation with verification:** each AI-generated problem is **re-solved without seeing the answer**; if it fails, a stronger model regenerates it. Nightly batches are graded by a separate judge (pass / fixed-then-pass / reject) and logged.
- **Hard problems solved:** keeping long AI jobs inside a 5-minute serverless limit (step-split background jobs), Korean math line-breaking rules for print, a safe SVG sanitizer for AI-drawn figures, PDF export moved to server-side Chrome (~3 s for 15 pages), and "back up only the rows this run will change" so a bad import can be undone with one command.
- Colleague teachers can use the bank from ChatGPT through an MCP plugin with OAuth login.
- 520 commits · Sep 22 → Nov 30, 2026

### 2. Quiet Study Room (고요한 독서실) — silent online study room
`React` `TypeScript` `three.js / R3F` `Supabase Realtime` `Capacitor iOS (Swift)` · **[Released on the App Store](https://apps.apple.com/kr/app/id6832226049) (v1.0 Nov 12 → v2.1 Nov 26, 2026)**

Study silently "together" in a shared 3D room: avatars, focus timer on the lock screen, study logs, friends, a central library with a lounge.

- **Nearly 100 weekly users** in late November 2026 (43 → 97 in project records on Nov 23; 99 in the production database on Nov 30). Honest gap: 7-day return rate is 12–20%.
- **Fixed dropped presence:** traced it to the realtime service's message rate limit → send every 5 s, only changed values, batched.
- **3D on phones:** only the 5 nearest avatars are fully animated, quality steps down automatically when FPS drops, with a 2D fallback; baked lighting and compressed textures.
- Lock-screen timer (Live Activity) and "lock = studying, other app = distracted" detection in native Swift.
- 487 commits and 181 merged PRs in under a month; 30 check scripts run in CI on every PR.

### 3. AI Content Studio — AI-run short-form video channel
`Remotion` `React/TypeScript` `Python` `Whisper` `TTS` · **In production (19 episodes published)**

A pipeline where AI "departments" research, fact-check, script, voice, render and package Korean AI-news shorts and Claude tutorials.

- brief → fact-check → script → TTS → word timing with Whisper (subtitle text always comes from the script) → Remotion render → covers and carousels.
- **Automatic quality gate:** script-match ≥ 0.95, loudness −14 LUFS, frame checks; low-scoring voice takes are re-generated with new seeds.
- My input is designed down to **3 touches per tutorial episode and 0 per news short**.
- 1,094 commits · Oct 28 → Nov 30, 2026

### 4. Cheonmyeong: Three Kingdoms Hero Defense — released mobile game
`JavaScript` `PixiJS` `Web Worker` `Capacitor iOS` · **[Released on the App Store](https://apps.apple.com/kr/app/id6826170966) (Korea), v1.0 Oct 31 → v2.0 Nov 23, 2026**

A short-session strategy defense game with chibi Three Kingdoms heroes and a 6-chapter conquest mode.

- Game rules run in a **Web Worker with a seeded RNG**, fully separate from rendering, so an interrupted game resumes by replaying the seed and inputs.
- **Bot balance simulations** produced before/after tuning tables; a release check fails the build if any leftover placeholder names remain.
- Music and sound effects are **synthesized in code** instead of using external audio files.
- Claude handled rules and code; Codex handled UI and art work; I set the design rules, tuned difficulty and approved each release.

### 5. Our Family Budget (우리집 가계부) — household finance app
`JavaScript` `Supabase (Postgres + RLS)` `Vercel` `Capacitor iOS/Android` · **[Released on the App Store](https://apps.apple.com/kr/app/id6787582148) (v1.0 → v1.1, Nov 2026); Android in closed testing**

A shared budget app for a household: spending, budgets, calendar, on-device receipt OCR, family invite links, Apple/Kakao sign-in. ~140 automated tests.

- **App Store review:** rejected twice in July under guideline 5.6 → found the cause (new users saw an empty app), fixed it, appealed successfully, simplified the app, then shipped.
- **Security before public sign-up:** found that a logged-in user could see other households; locked it down with row-level security and sign-up only through a database function.
- **Automation:** an iPhone Shortcut turns card-payment notifications into expense entries; an `.ics` feed and two-way iPhone calendar sync.
- Worked within a 12-serverless-function free-tier limit by merging endpoints.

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
| **[AI lesson review (demo)](https://github.com/najsy12-arch/academy-ai-lesson-review)** · public | Static demo + full spec for an AI assistant that helps review lessons; mock data only | Vanilla JS | 🟡 |

### Apps released on the App Store
| Project | What it is | Stack | Status |
|---|---|---|---|
| **[Cheonmyeong: Three Kingdoms Hero Defense](https://apps.apple.com/kr/app/id6826170966)** | Short-session strategy defense game, 6-chapter story mode | PixiJS, Web Worker, Capacitor | 🟢 iOS |
| **[Our Family Budget](https://apps.apple.com/kr/app/id6787582148)** | Shared household budget, calendar sync, Shortcut auto-entry | Supabase, Capacitor | 🟢 iOS · Android closed test |
| **[Quiet Study Room](https://apps.apple.com/kr/app/id6832226049)** | 3D silent study room with realtime presence and lock-screen timer | R3F, Supabase Realtime, Swift | 🟢 iOS · Android closed test |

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
| **[Our Run](https://github.com/najsy12-arch/our_run)** · public | One-file demo site for a running club app | HTML | 🟡 |
| **Fan edition web game** | Earliest version of the defense game, built on a third-party anime theme; kept private and not released | JavaScript | ⚪ |
| **Crypto lag research** | Tested whether price lag between two exchanges is profitable after fees. always-on data collection + paper trading → **no edge, stopped after 4 days** | Python, pytest | ⚪ |
| **Project Forge** | Robot-rental prototype: simulated robot, usage metering, live dashboard, remote control | Python, PyBullet, Flask | ⚪ paused |

---

## Development activity

| Metric | Value | Source |
|---|---|---|
| Repositories with project code | 18 (19 projects; the released game and its fan edition share one repository) | GitHub |
| Commits (all branches) | 3,837 | Git history, Nov 30, 2026 |
| Commits authored or co-authored by AI agents | ~3,470 (≈90%) | Commit metadata: author field and `Co-Authored-By` trailers |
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

## Future source releases

Candidates only, not published or committed to a release date. Production code and private data remain separate.

| Candidate | From | What it would do |
|---|---|---|
| **Verified LLM problem generator** | MathDuck | Generate → solve blind → compare → regenerate loop, with a pass/fix/reject log format |
| **Safe SVG for AI-drawn figures** | MathDuck | Allow-list SVG sanitizer + safe math-expression evaluator (no `eval`) |
| **Lightweight Postgres undo** | MathDuck | Back up only the rows a script will change; one-command restore |
| **Procedural game sound synth** | Cheonmyeong | Rights-free sound effects and music generated in code |
| **Agent operations kit** | All repos | Templates for `STATUS.md`/`HANDOFF.md`, agent role docs and approval rules |

## Next

- Verify the question-bank numbers directly against the live database and record human review status.
- Android production release for the apps now in closed testing.
- Improve retention in the study room (7-day return 12–20%).

---

<sub>Numbers come from Git history and project records as of Nov 30, 2026. Anything not verified is labeled as such. No production app source code, student data, academy data, copyrighted problem text or family financial data is included in this repository.</sub>
