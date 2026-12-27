# Sony 2027 · Bloom Journal & Personal Life OS

A bespoke, zero-subscription **2027 Personal Journal, Goal & Task Workspace, Data Analytics Study Tracker, Instagram Content Studio, and Year-in-Review Analytics App**—designed mobile-first for iPhone (PWA) and desktop, with a built-in **Interactive Portfolio Demo Mode (`/?demo=1`)** for recruiters and hiring managers.

---

## Highlights & Engineering Architecture

- **Zero Monthly Subscriptions (100% Free Forever):** Static React + TypeScript + Vite SPA hosted for \$0 on Vercel, with local browser persistence (`localStorage`), offline PWA caching, and **1-click JSON + Markdown Export/Import** for full data ownership.
- **Interactive Portfolio Demo Mode (`/?demo=1`):** Completely isolated from private user data so recruiters can test every widget, animation, and analytics dashboard live in their browser.
- **Natural-Language "Describe → Auto-Widget & Task Pages" Engine:** Type any 2027 goal in plain English to automatically parse target metrics, deadlines, categories, and editable suggested starter tasks—each generating its own dedicated **Task Detail Workspace Page** (sub-tasks, SQL/study notes, resource links, Pin-to-Today, and 1-click Flow Timer). Supports both a **100% free built-in parser** and an **optional free-tier Gemini API key**.
- **Bespoke Animated Bobblehead Character:** Uses Sony's exact cutout face rigged onto a custom sporty mountaineering SVG character (with hiking backpack) that climbs the mountain as daily habits are checked and celebrates every win with a hands-up **"Hurray!"** animation.
- **Data Analyst Self-Study & Aesthetic Flow Timer:** Skill tracks (`SQL`, `Python`, `Power BI`, `Statistics`, `AI Workflows`) with revision cycling (`To Learn → Learning → Revise → Mastered`), paired with a Pomodoro/Deep-Flow Timer featuring custom/uploadable backgrounds and study character animations.
- **Instagram-Only Content Studio & Calendar:** Capture Reels, Carousels, Stories, and Trial Reels with 3-second hooks, scripts, shot lists, pipeline stages, and a visual monthly calendar.
- **Full Life Suite + 2027 Wrapped:** Tap-to-fill Health water glass & workouts, ₹ INR Savings Jars, Vision Board (auto-compressed image uploads), 365-day Year in Dots, and an interactive **2027 Wrapped** analytics dashboard.

---

## Modular Folder Structure (Easy Single-File Edits Forever)

Every feature lives in its own isolated module folder so future edits touch only one file:

```text
src/
├── core/                   # Types, isolated Personal/Demo storage, themes, image compression
├── styles/                 # Core frosted-glass design system tokens & iPhone responsive layout
└── modules/
    ├── character/          # SonyBobblehead.tsx (sporty climber + Hurray! + Flow study mode)
    ├── hero-scene/         # HeroMountain.tsx (4 time-of-day skies + animated climb)
    ├── today/              # TodayPage.tsx (habits, pinned goal sub-tasks, quick capture, mood)
    ├── goals/              # smartGoalParser.ts, GoalCreatorModal.tsx, TaskDetailPage.tsx, GoalsPage.tsx
    ├── study/              # FlowTimer.tsx (custom backgrounds) & StudyPage.tsx (Data Analyst tracks)
    ├── instagram/          # InstagramPage.tsx (Idea Vault, Pipeline & Content Calendar)
    ├── calendar/           # CalendarPage.tsx (Unified 2027 month view)
    ├── health/             # HealthPage.tsx (Water glass, sleep, steps, workouts, weekly chart)
    ├── finances/           # FinancesPage.tsx (₹ INR Savings Jars & money log)
    ├── vision-board/       # VisionBoardPage.tsx (Compressed photos & affirmation cards)
    ├── journal/            # JournalPage.tsx (365 Year in Dots, Monthly Reset & archive)
    ├── year-wrapped/       # YearWrappedPage.tsx (Interactive 2027 analytics recap)
    └── settings/           # backupUtils.ts (JSON/Markdown Export & Import) & SettingsPage.tsx
```

---

## Running Locally (VS Code)

```bash
npm install
npm run dev
```

## Deploying Free on Vercel & Installing on iPhone

1. Push this repository to **GitHub**.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, import your GitHub repo, and click **Deploy** (zero config needed—Vite is auto-detected).
3. On your **iPhone**, open your live `*.vercel.app` link in **Safari → Share → Add to Home Screen**.
4. Share `https://your-app.vercel.app/?demo=1` on your resume & LinkedIn for an interactive recruiter demo!
