# Sony 2027 · Bloom Journal & Personal Analytics OS

[![Live Interactive Demo](https://img.shields.io/badge/Live%20Demo-Open%20Interactive%20App-85589c?style=for-the-badge)](https://sony-2027-bloom-journal.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=1f2937)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

> **Live Interactive Demo:** **[https://sony-2027-bloom-journal.vercel.app/](https://sony-2027-bloom-journal.vercel.app/)**  
> *(Opens directly in interactive Portfolio Showcase mode — all edits stay locally in your browser; click **Reset Demo** anytime.)*

A modular, zero-subscription **Personal Analytics & Goal Execution PWA** built with AI-assisted engineering to demonstrate end-to-end product thinking, clean modular frontend architecture, interactive data visualization, and mobile-first UX.

---

## 30-Second Recruiter Walkthrough

Open the **[Live Interactive Demo](https://sony-2027-bloom-journal.vercel.app/)** and try these 4 flows:

1. **Interactive Mountain Climb & Micro-Animations (`Today`):** Click an unchecked habit card (e.g., *2 litres of water*) to watch the custom SVG character climb smoothly along the quadratic Bezier mountain trail and trigger the hands-up celebration animation.
2. **Multi-Granularity Activity Analytics (`Daily | Weekly | Monthly`):** Toggle the **Activity Granularity** bar at the top of `Today` to switch between daily tracking, a **7-Day Habit Consistency Matrix**, and a **Monthly Activity Heatmap** with quarterly milestones.
3. **Natural-Language Goal → Auto-Widget & Task Workspaces (`Goals`):** Click **Describe a Goal → Auto-Widget**, pick any prompt (or type your own), customize the auto-suggested tasks, and click into any task to explore its dedicated workspace (sub-tasks, notes, resource links, and linked Flow Timer).
4. **Year-in-Review Analytics & Data Portability (`2027 Wrapped` & `Settings`):** Inspect effort distribution across study tracks and emotional trends, and test **1-click JSON & Markdown export/import** for 100% user data ownership.

---

## Product & Engineering Highlights

- **AI-Assisted Product Engineering:** Designed, specified, iteratively verified across desktop (`1280×850`) and mobile (`390×844`) viewports, and shipped to production using structured modular prompts rather than brittle monolithic generation.
- **Zero-Backend, Zero-Cost Architecture:** Runs 100% client-side with isolated `localStorage` persistence, offline PWA caching (`manifest.json` + `sw.js`), client-side image compression for uploads, and full JSON/Markdown backup portability.
- **Data Analytics Core:** Features real-time progress rollups (`Sub-task → Task → Goal → Dashboard`), 7-day consistency matrices, monthly activity heatmaps, study-track breakdowns, and mood distribution analytics.
- **Natural-Language Parsing + Optional BYOK Gemini Enhancement:** Includes a zero-cost deterministic parser that extracts numeric targets, units, deadlines, widget styles, and starter tasks—plus an optional bring-your-own free Gemini API key hook in Settings.

---

## Modular Codebase Architecture

Every domain feature is isolated inside its own folder under `src/modules/` so future changes modify only a single scoped module:

```text
src/
├── core/                   # Strongly-typed schema, storage adapter, themes, image compression
├── styles/                 # Frosted-glass CSS design tokens & responsive desktop/iPhone shell
└── modules/
    ├── activity-view/      # Weekly 7-day consistency matrix & Monthly activity heatmap
    ├── character/          # Unified-SVG animated character (climber + Hurray + Flow study mode)
    ├── hero-scene/         # 4 time-of-day skies + parametric Bezier mountain climb track
    ├── today/              # Daily habits, pinned goal widgets, quick capture & mood check-in
    ├── goals/              # Natural-language Goal Parser, Goal Creator modal & Task Detail pages
    ├── study/              # Aesthetic Flow Timer (switchable/uploadable backgrounds) & Skill Tracks
    ├── instagram/          # Content Idea Vault, production pipeline & visual monthly calendar
    ├── calendar/           # Unified month view across plans, content & goal milestones
    ├── health/             # Interactive water glass, sleep slider, steps ring & weekly bars
    ├── finances/           # Visual ₹ INR savings jars & income/expense ledger
    ├── vision-board/       # Auto-compressed photo uploads & reorderable affirmation pinboard
    ├── journal/            # 365-day Year in Dots mood tracker, Monthly Reset & searchable archive
    ├── year-wrapped/       # Interactive 2027 Wrapped KPI & breakdown dashboard
    └── settings/           # 1-click JSON/Markdown export & restore, theme switcher & BYOK Gemini
```

---

## Local Development

```bash
git clone https://github.com/sonybachani/sony-2027-bloom-journal.git
cd sony-2027-bloom-journal
npm install
npm run dev
```

Built & shipped by **Sony Bachani**.
