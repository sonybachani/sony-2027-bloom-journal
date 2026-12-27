import type { JournalState } from './types';
import { getPastDateKey, getTodayKey } from './imageUtils';

function lastNDays(days: number[]): string[] {
  return days.map((d) => getPastDateKey(d));
}

/**
 * Generic 2027 quarterly milestone templates (public-safe, no personal details).
 */
export const MILESTONE_ROADMAP_2027: Array<{
  months: number[]; // 0-indexed (0=Jan .. 11=Dec)
  label: string;
  title: string;
  items: string[];
}> = [
  {
    months: [0, 1, 2],
    label: 'Q1 · Jan – Mar',
    title: 'Build Foundations & Core Habits',
    items: [
      'Lock daily focus & learning rhythm',
      'Establish weekly review cadence',
      'Complete first milestone check-in',
    ],
  },
  {
    months: [3, 4, 5],
    label: 'Q2 · Apr – Jun',
    title: 'Deep Execution & Skill Sprints',
    items: [
      'Ship flagship analytics & technical milestones',
      'Maintain steady weekly creative & health consistency',
      'Mid-year reflection & course correction',
    ],
  },
  {
    months: [6, 7, 8],
    label: 'Q3 · Jul – Sep',
    title: 'Level Up & Ship Projects',
    items: [
      'Complete end-to-end portfolio projects',
      'Strengthen storytelling & communication benchmarks',
      'Celebrate quarterly wins',
    ],
  },
  {
    months: [9, 10, 11],
    label: 'Q4 · Oct – Dec',
    title: 'Finish Strong & Review 2027',
    items: [
      'Close out remaining 2027 goal milestones',
      'Review full 2027 Wrapped analytics & export backup',
      'Reflect on the year and outline 2028',
    ],
  },
];

/**
 * Clean blank-slate starter state for private personal use (zero pre-filled private goals).
 * Import your private JSON backup in Settings → Import / Restore (.json) anytime.
 */
export function createPersonalStarterState(): JournalState {
  const today = getTodayKey();
  return {
    version: 3,
    profile: {
      name: 'Sony',
      year: 2027,
      wordForYear: 'Bloom',
      roleTitle: 'Personal 2027 Journal',
      theme: 'bloom-dusk',
      scene: 'dusk',
      flowBgId: 'pastel-dusk',
      soundEnabled: true,
    },
    points: 0,
    habits: [
      { id: 'h1', title: 'Morning walk', icon: '🌿', color: 'peach', completedDates: [] },
      { id: 'h2', title: '2 litres of water', icon: '💧', color: 'butter', completedDates: [] },
      { id: 'h3', title: 'Deep study session', icon: '📊', color: 'sky', completedDates: [] },
      { id: 'h4', title: 'Journal 5 min', icon: '✍️', color: 'lavender', completedDates: [] },
    ],
    goals: [],
    studyTracks: [
      {
        id: 'st_sql',
        name: 'SQL & Data Modeling',
        icon: '🗄️',
        color: 'sky',
        targetHours: 30,
        loggedMinutes: 0,
        topics: [
          { id: 't1', title: 'Window Functions & CTEs', status: 'not_started' },
          { id: 't2', title: 'Cohort & Funnel Queries', status: 'not_started' },
        ],
      },
      {
        id: 'st_py',
        name: 'Python & Pandas',
        icon: '🐍',
        color: 'mint',
        targetHours: 30,
        loggedMinutes: 0,
        topics: [
          { id: 't3', title: 'Data Cleaning & Exploratory Analysis', status: 'not_started' },
        ],
      },
      {
        id: 'st_viz',
        name: 'BI & Data Storytelling',
        icon: '📈',
        color: 'peach',
        targetHours: 25,
        loggedMinutes: 0,
        topics: [
          { id: 't4', title: 'Executive KPI Dashboard Design', status: 'not_started' },
        ],
      },
    ],
    studyLogs: [],
    instagramIdeas: [],
    calendarEvents: [],
    healthLogs: {
      [today]: { date: today, waterGlasses: 0, sleepHours: 7.5, steps: 0, workouts: [] },
    },
    savingsJars: [
      { id: 'jar_sample', title: '2027 Savings Goal', icon: '🪙', targetInr: 100000, savedInr: 0, color: 'mint' },
    ],
    financeEntries: [],
    visionCards: [
      { id: 'vc_start', type: 'quote', title: '2027 · Start fresh, stay consistent.', subtitle: 'Add your own vision cards or import your private backup in Settings.', accent: 'blush' },
    ],
    journalEntries: [],
    moodByDate: {},
    quickCaptures: [],
  };
}

/**
 * 100% Fictional, Public-Safe Portfolio Demo State (for recruiters visiting /?demo=1).
 * Contains zero private user goals, health specifics, or personal plans.
 */
export function createPortfolioDemoState(): JournalState {
  const today = getTodayKey();
  const streak14 = lastNDays([13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
  const streak7 = lastNDays([6, 5, 4, 3, 2, 1, 0]);

  const moods: Array<'radiant' | 'calm' | 'focused' | 'tired' | 'overwhelmed'> = [
    'focused', 'radiant', 'calm', 'focused', 'radiant', 'tired', 'calm', 'focused', 'radiant',
  ];
  const moodByDate: Record<string, 'radiant' | 'calm' | 'focused' | 'tired' | 'overwhelmed'> = {};
  for (let i = 0; i < 60; i++) {
    moodByDate[getPastDateKey(i)] = moods[i % moods.length];
  }

  return {
    version: 3,
    profile: {
      name: 'Sony',
      year: 2027,
      wordForYear: 'Bloom',
      roleTitle: 'Data Analyst · Interactive Portfolio Demo',
      theme: 'bloom-dusk',
      scene: 'dusk',
      flowBgId: 'pastel-dusk',
      soundEnabled: true,
    },
    points: 5913,
    habits: [
      { id: 'dh1', title: 'Morning walk', icon: '🌿', color: 'peach', targetLabel: '30 min', completedDates: streak14 },
      { id: 'dh2', title: '2 litres of water', icon: '💧', color: 'butter', targetLabel: '8 glasses', completedDates: lastNDays([4, 3, 2, 1]) },
      { id: 'dh3', title: 'SQL / Analytics practice', icon: '📊', color: 'sky', targetLabel: '45 min', completedDates: streak14 },
      { id: 'dh4', title: 'Read 10 pages', icon: '📖', color: 'mint', targetLabel: 'Daily reading', completedDates: lastNDays([6, 5, 4, 3, 2, 1]) },
      { id: 'dh5', title: 'Journal 5 min', icon: '✍️', color: 'lavender', targetLabel: 'Evening reflection', completedDates: streak7 },
      { id: 'dh6', title: 'Content scratchpad', icon: '📸', color: 'blush', targetLabel: '1 idea/day', completedDates: lastNDays([5, 3, 2, 1]) },
    ],
    goals: [
      {
        id: 'dg1',
        title: 'Analytics Engineering & SQL Mastery (Sample Goal)',
        description: 'Sample portfolio goal demonstrating multi-level Goal → Task Workspace → Sub-task tracking.',
        category: 'career',
        isTopPriority: true,
        benchmarkNote: 'Demo Benchmark · Complete 2 end-to-end public analytics projects with clear business narratives.',
        icon: '🚀',
        color: 'lavender',
        widgetStyle: 'progress',
        targetDate: '2027-06-30',
        pinnedToToday: true,
        createdAt: getPastDateKey(40),
        tasks: [
          {
            id: 'dt1',
            title: 'Advanced SQL Patterns & Query Optimization',
            status: 'in_progress',
            revisionStatus: 'mastered',
            dueDate: '2027-03-31',
            notes: 'Sample task notes: Window functions (ROW_NUMBER, LAG/LEAD), cohort retention templates, and clean query readability.',
            studyMinutesLogged: 420,
            pinnedToToday: true,
            subtasks: [
              { id: 'dst1', title: 'Complete 25 Window Function & CTE exercises', done: true },
              { id: 'dst2', title: 'Build reusable Cohort Retention SQL template', done: true },
              { id: 'dst3', title: 'Document query optimization checklist', done: false, pinnedToToday: true },
            ],
            resources: [
              { id: 'dr1', label: 'PostgreSQL Window Functions Guide', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' },
            ],
          },
          {
            id: 'dt2',
            title: 'Interactive BI Dashboard & Case Study',
            status: 'in_progress',
            revisionStatus: 'learning',
            dueDate: '2027-06-30',
            notes: 'Sample project workspace showcasing how tasks hold notes, links, sub-tasks, and logged Flow Timer minutes.',
            studyMinutesLogged: 310,
            subtasks: [
              { id: 'dst4', title: 'Clean public e-commerce dataset in Python', done: true },
              { id: 'dst5', title: 'Design interactive retention & funnel dashboard', done: true },
              { id: 'dst6', title: 'Write executive summary README', done: false, pinnedToToday: true },
            ],
            resources: [],
          },
        ],
      },
      {
        id: 'dg2',
        title: 'Publish 24 Data & Productivity Posts (Sample Goal)',
        description: 'Sample counter widget demonstrating incremental tracking and Instagram Content Calendar integration.',
        category: 'instagram',
        icon: '📸',
        color: 'blush',
        widgetStyle: 'counter',
        targetNumber: 24,
        currentNumber: 9,
        unit: 'posts',
        targetDate: '2027-12-31',
        pinnedToToday: true,
        createdAt: getPastDateKey(35),
        tasks: [],
      },
      {
        id: 'dg3',
        title: 'Read 12 Non-Fiction Books (Sample Goal)',
        description: 'Sample personal growth counter widget.',
        category: 'discipline',
        icon: '📚',
        color: 'mint',
        widgetStyle: 'counter',
        targetNumber: 12,
        currentNumber: 4,
        unit: 'books',
        targetDate: '2027-12-31',
        pinnedToToday: false,
        createdAt: getPastDateKey(30),
        tasks: [],
      },
    ],
    studyTracks: [
      {
        id: 'dst_sql',
        name: 'Advanced SQL',
        icon: '🗄️',
        color: 'sky',
        targetHours: 40,
        loggedMinutes: 1440,
        topics: [
          { id: 'dtop1', title: 'Window Functions & Frame Clauses', status: 'mastered' },
          { id: 'dtop2', title: 'Cohort Retention & Funnel SQL', status: 'mastered' },
          { id: 'dtop3', title: 'Query Plans & Indexing', status: 'needs_revision' },
        ],
      },
      {
        id: 'dst_py',
        name: 'Python & Pandas',
        icon: '🐍',
        color: 'mint',
        targetHours: 35,
        loggedMinutes: 1080,
        topics: [
          { id: 'dtop5', title: 'Pandas Grouping, Pivots & Merges', status: 'mastered' },
          { id: 'dtop6', title: 'Statistical Analysis & A/B Testing', status: 'learning' },
        ],
      },
      {
        id: 'dst_viz',
        name: 'BI & Dashboard Storytelling',
        icon: '📈',
        color: 'peach',
        targetHours: 30,
        loggedMinutes: 780,
        topics: [
          { id: 'dtop8', title: 'LOD Expressions & Table Calculations', status: 'mastered' },
          { id: 'dtop9', title: 'Executive Narrative Design', status: 'learning' },
        ],
      },
      {
        id: 'dst_ai',
        name: 'AI-Assisted Product Building',
        icon: '✨',
        color: 'lavender',
        targetHours: 25,
        loggedMinutes: 660,
        topics: [
          { id: 'dtop10', title: 'Modular App Architecture & Rapid Prototyping', status: 'mastered' },
          { id: 'dtop11', title: 'Automated Personal Analytics Dashboards', status: 'learning' },
        ],
      },
    ],
    studyLogs: [
      { id: 'dsl1', date: getPastDateKey(0), minutes: 50, trackId: 'dst_sql', label: 'SQL Window Functions Practice' },
      { id: 'dsl2', date: getPastDateKey(1), minutes: 60, trackId: 'dst_viz', label: 'Cohort Retention Dashboard Layout' },
      { id: 'dsl3', date: getPastDateKey(2), minutes: 55, trackId: 'dst_py', label: 'Pandas Funnel EDA Notebook' },
      { id: 'dsl4', date: getPastDateKey(4), minutes: 45, trackId: 'dst_ai', label: 'Built Modular React Analytics Views' },
    ],
    instagramIdeas: [
      {
        id: 'dig1',
        title: 'Sample Reel: Building a Personal Analytics Journal with AI',
        format: 'Reel',
        status: 'Ready',
        hook: 'How I designed a modular, zero-subscription 2027 journal & analytics PWA.',
        script: '1. Show frosted-glass dashboard.\n2. Demo Describe-a-Goal → Auto-Widget.\n3. Show Weekly/Monthly views & 2027 Wrapped.',
        shotList: 'Screen recording + desk b-roll',
        scheduledDate: today,
      },
      {
        id: 'dig2',
        title: 'Sample Carousel: 5 SQL Window Functions Explained Visually',
        format: 'Carousel',
        status: 'Scripting',
        hook: 'Save this quick visual cheat sheet for ROW_NUMBER, RANK, LAG, and running totals.',
        script: 'Slide-by-slide visual walkthrough with sample tables.',
        shotList: 'Clean pastel slide deck',
        scheduledDate: getPastDateKey(-3),
      },
      {
        id: 'dig3',
        title: 'Sample Reel: Weekly Analytics Review Workflow',
        format: 'Reel',
        status: 'Posted',
        hook: 'Turning daily habits and study hours into an interactive personal dashboard.',
        script: 'Walkthrough of the 7-day consistency matrix and monthly heatmap.',
        shotList: 'Laptop + iPhone PWA walkthrough',
        scheduledDate: getPastDateKey(4),
        postedDate: getPastDateKey(4),
      },
    ],
    calendarEvents: [
      { id: 'dev1', date: today, title: 'Sample Study Session: SQL Practice (50m)', category: 'study', time: '19:30' },
      { id: 'dev2', date: getPastDateKey(-2), title: 'Sample Portfolio Dashboard Polish', category: 'goal', time: '18:00' },
    ],
    healthLogs: {
      [today]: { date: today, waterGlasses: 6, sleepHours: 7.5, steps: 7200, workouts: [{ id: 'w1', type: 'Walk', minutes: 35 }] },
      [getPastDateKey(1)]: { date: getPastDateKey(1), waterGlasses: 7, sleepHours: 8, steps: 8400, workouts: [{ id: 'w2', type: 'Gym', minutes: 45 }] },
      [getPastDateKey(2)]: { date: getPastDateKey(2), waterGlasses: 6, sleepHours: 7, steps: 7100, workouts: [{ id: 'w3', type: 'Yoga', minutes: 30 }] },
    },
    savingsJars: [
      { id: 'djar1', title: 'Sample Emergency Fund', icon: '🌿', targetInr: 200000, savedInr: 120000, color: 'mint' },
      { id: 'djar2', title: 'Sample Travel Fund', icon: '✈️', targetInr: 100000, savedInr: 65000, color: 'peach' },
    ],
    financeEntries: [
      { id: 'df1', date: getPastDateKey(1), title: 'Sample Monthly Savings Transfer', amountInr: 15000, type: 'saving', category: 'Savings' },
      { id: 'df2', date: getPastDateKey(3), title: 'Sample Coffee & Books', amountInr: 450, type: 'expense', category: 'Lifestyle' },
    ],
    visionCards: [
      { id: 'dvc1', type: 'quote', title: 'Small consistent ticks take you higher.', subtitle: 'Interactive Vision Board demo card.', accent: 'blush' },
      { id: 'dvc2', type: 'quote', title: 'Data Storytelling & Craft ✨', subtitle: 'Turning raw data into clear decisions.', accent: 'lavender' },
      { id: 'dvc3', type: 'quote', title: 'Build in Public', subtitle: 'Modular design, clean code, zero lock-in.', accent: 'mint' },
    ],
    journalEntries: [
      {
        id: 'dj1',
        date: today,
        mood: 'radiant',
        text: 'Sample journal entry: Completed a 50-minute deep study session using the Flow Timer and reviewed weekly habit consistency.',
        tags: ['demo', 'study'],
      },
      {
        id: 'dj2',
        date: getPastDateKey(3),
        mood: 'focused',
        text: 'Sample reflection: Testing the monthly heatmap and 2027 Wrapped summary view.',
        tags: ['demo', 'analytics'],
      },
    ],
    moodByDate,
    quickCaptures: [
      { id: 'dqc1', text: 'Sample IG idea: Visualizing SQL window functions simply', tag: 'instagram', createdAt: today },
      { id: 'dqc2', text: 'Sample study note: Review cohort retention edge cases', tag: 'study', createdAt: today },
    ],
  };
}
