import type { GoalItem, GoalTask, HabitItem, WidgetStyle } from '../../core/types';
import { uid } from '../../core/imageUtils';

export interface ParsedGoalDraft {
  title: string;
  description: string;
  category: GoalItem['category'];
  icon: string;
  color: HabitItem['color'];
  widgetStyle: WidgetStyle;
  targetNumber?: number;
  unit?: string;
  targetDate?: string;
  suggestedTasks: Array<{
    id: string;
    title: string;
    selected: boolean;
    starterSubtasks: string[];
  }>;
}

const MONTH_MAP: Record<string, string> = {
  jan: '01', january: '01',
  feb: '02', february: '02',
  mar: '03', march: '03',
  apr: '04', april: '04',
  may: '05',
  jun: '06', june: '06',
  jul: '07', july: '07',
  aug: '08', august: '08',
  sep: '09', sept: '09', september: '09',
  oct: '10', october: '10',
  nov: '11', november: '11',
  dec: '12', december: '12',
};

/**
 * 100% Free Built-in Natural Language Goal Parser & Task Suggester.
 * Extracts target numbers, units, deadline month, category, icon, widget style,
 * and tailored starter tasks with zero API cost.
 */
export function parseGoalDescriptionLocally(rawInput: string): ParsedGoalDraft {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  // Detect deadline month (e.g. "by August", "before Sept")
  let targetDate = '2027-12-31';
  const monthRegex = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/i;
  const monthMatch = lower.match(monthRegex);
  if (monthMatch) {
    const mm = MONTH_MAP[monthMatch[1].toLowerCase()];
    if (mm) targetDate = `2027-${mm}-28`;
  }

  // Detect numeric target + unit (e.g. "50 SQL questions", "₹1,50,000", "24 books", "3L water")
  let targetNumber: number | undefined;
  let unit: string | undefined;

  const rupeeMatch = text.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(k|lakh|lakhs)?/i);
  if (rupeeMatch) {
    let n = parseFloat(rupeeMatch[1].replace(/,/g, ''));
    if (rupeeMatch[2]?.toLowerCase() === 'k') n *= 1000;
    if (rupeeMatch[2]?.toLowerCase().startsWith('lakh')) n *= 100000;
    targetNumber = Math.round(n);
    unit = '₹';
  } else {
    const numMatch = lower.match(/\b(\d+(?:\.\d+)?)\s*(k)?\s*(books?|reels?|posts?|followers?|hours?|hrs?|lectures?|modules?|courses?|problems?|questions?|projects?|km|kg|litres?|liters?|l|days?|weeks?|interviews?|applications?|sessions?)?\b/);
    if (numMatch && !['2026', '2027', '2028'].includes(numMatch[1])) {
      let n = parseFloat(numMatch[1]);
      if (numMatch[2] === 'k') n *= 1000;
      targetNumber = Math.round(n);
      unit = numMatch[3] || 'steps';
    }
  }

  // Category detection & tailored task suggestions
  let category: GoalItem['category'] = 'personal';
  let icon = '✨';
  let color: HabitItem['color'] = 'lavender';
  let widgetStyle: WidgetStyle = targetNumber ? 'counter' : 'progress';
  let tasks: Array<{ title: string; starterSubtasks: string[] }> = [];

  if (/(job|switch|analyst|interview|resume|linkedin|salary|offer|portfolio|career)/i.test(lower)) {
    category = 'career';
    icon = '🚀';
    color = 'lavender';
    widgetStyle = 'progress';
    tasks = [
      {
        title: 'Audit Skills & Core SQL / Python Drills',
        starterSubtasks: ['List top 5 skills from target job descriptions', 'Solve 20 real-world SQL window/CTE questions', 'Review Python Pandas cleaning & EDA scripts'],
      },
      {
        title: 'Build & Polish Portfolio Case Study',
        starterSubtasks: ['Pick a clean business dataset & problem statement', 'Create interactive dashboard or live app', 'Write executive impact README for recruiters'],
      },
      {
        title: 'Upgrade Resume, LinkedIn & Cold Outreach',
        starterSubtasks: ['Quantify current Data Analyst impact bullets', 'Refresh LinkedIn headline & featured projects', 'Message 10 hiring managers or peers for referrals'],
      },
      {
        title: 'Mock Interviews & Case Study Prep',
        starterSubtasks: ['Practice 5 product-metrics / A/B test cases', 'Prepare STAR stories for behavioral rounds', 'Track every application & interview feedback'],
      },
    ];
  } else if (/(sql|python|study|learn|course|power bi|tableau|dbt|stats|statistics|a\/b|exam|cert|ai|ml|data)/i.test(lower)) {
    category = 'study';
    icon = '📊';
    color = 'sky';
    widgetStyle = targetNumber ? 'counter' : 'progress';
    tasks = [
      {
        title: 'Set Syllabus & Collect Best Resources',
        starterSubtasks: ['Pick 1 primary course or documentation guide', 'Break syllabus into weekly milestones', 'Schedule 4x weekly Flow Timer sessions'],
      },
      {
        title: 'Hands-On Practice & Guided Drills',
        starterSubtasks: ['Complete foundational exercises without peeking', 'Log mistakes & tricky patterns in task notes', 'Mark tough concepts as "Needs Revision"'],
      },
      {
        title: 'Build a Mini Real-World Project',
        starterSubtasks: ['Apply the skill on a real dataset', 'Document key findings & edge cases', 'Share a short summary on GitHub or Instagram'],
      },
      {
        title: 'Timed Revision & Self-Assessment',
        starterSubtasks: ['Re-solve previously missed problems', 'Teach the concept out loud in 3 minutes'],
      },
    ];
  } else if (/(instagram|reel|carousel|content|follower|creator|viral|post|video)/i.test(lower)) {
    category = 'instagram';
    icon = '📸';
    color = 'blush';
    widgetStyle = targetNumber ? 'counter' : 'progress';
    tasks = [
      {
        title: 'Define Content Pillars & Visual Aesthetic',
        starterSubtasks: ['Lock 3 core themes (Data Analyst life, Habits, Build-in-Public)', 'Save 10 favorite hooks & pacing references'],
      },
      {
        title: 'Batch Brainstorm 15 Hooks & Scripts',
        starterSubtasks: ['Write punchy 3-second opening hooks', 'Add ideas directly into Instagram Content Calendar'],
      },
      {
        title: 'Weekly Film, Edit & Publish Rhythm',
        starterSubtasks: ['Film b-roll during real study/walk sessions', 'Keep edits snappy under 35 seconds', 'Review saves & shares every Sunday'],
      },
    ];
  } else if (/(save|saving|money|invest|sip|₹|rupee|budget|finance|fund|trip|salary)/i.test(lower)) {
    category = 'finance';
    icon = '🪙';
    color = 'mint';
    widgetStyle = 'jar';
    tasks = [
      {
        title: 'Calculate Monthly Saving Target',
        starterSubtasks: ['Divide total target by months remaining in 2027', 'Set up an automated transfer right after salary day'],
      },
      {
        title: 'Audit & Trim Recurring Leaks',
        starterSubtasks: ['Review unused subscriptions', 'Set a guilt-free monthly fun budget'],
      },
      {
        title: 'Monthly Milestone Check-In',
        starterSubtasks: ['Update savings jar progress every 1st of the month', 'Celebrate every 25% milestone!'],
      },
    ];
  } else if (/(gym|workout|run|walk|weight|pilates|yoga|water|sleep|health|fit|trek|mountain|steps)/i.test(lower)) {
    category = 'health';
    icon = '💪';
    color = 'peach';
    widgetStyle = targetNumber ? 'counter' : 'streak';
    tasks = [
      {
        title: 'Lock Realistic Weekly Schedule',
        starterSubtasks: ['Pick exact days & times that fit work hours', 'Prep gym/walk outfit the night before'],
      },
      {
        title: 'Build Core Consistency (First 21 Days)',
        starterSubtasks: ['Track daily ticks on Today dashboard', 'Never miss twice in a row'],
      },
      {
        title: 'Track Energy, Sleep & Recovery',
        starterSubtasks: ['Log workouts & water on Health page', 'Review monthly progress & adjust intensity'],
      },
    ];
  } else {
    category = 'personal';
    icon = /(read|book)/i.test(lower) ? '📚' : '🌸';
    color = /(read|book)/i.test(lower) ? 'butter' : 'lavender';
    tasks = [
      {
        title: 'Clarify "Done" & First Small Milestone',
        starterSubtasks: ['Write what success looks like in 1 sentence', 'Complete the first 15-minute starter step today'],
      },
      {
        title: 'Build Weekly Momentum Routine',
        starterSubtasks: ['Pin 1 sub-task to Today each morning', 'Log reflections in task notes'],
      },
      {
        title: 'Mid-Point Review & Final Polish',
        starterSubtasks: ['Check progress against 2027 deadline', 'Celebrate finishing & log in 2027 Wrapped'],
      },
    ];
  }

  // Clean display title
  const cleanTitle =
    text.length > 64
      ? text.slice(0, 62).trim() + '…'
      : text.charAt(0).toUpperCase() + text.slice(1);

  return {
    title: cleanTitle,
    description: text,
    category,
    icon,
    color,
    widgetStyle,
    targetNumber,
    unit,
    targetDate,
    suggestedTasks: tasks.map((t) => ({
      id: uid('stask'),
      title: t.title,
      selected: true,
      starterSubtasks: t.starterSubtasks,
    })),
  };
}

/**
 * Optional Free-Tier Gemini API Breakdown (only runs if Sony adds her own key in Settings).
 */
export async function enhanceGoalWithGemini(
  description: string,
  apiKey: string,
  fallback: ParsedGoalDraft
): Promise<ParsedGoalDraft> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `You are a concise personal goal coach for Sony, a Data Analyst leveling up in 2027.
Break this goal into 4 to 6 actionable, concrete tasks, each with 2 to 3 crisp sub-tasks.
Goal: "${description}"
Respond ONLY with valid JSON (no markdown fences) matching:
{"title":"short crisp title","icon":"single emoji","tasks":[{"title":"task title","starterSubtasks":["subtask 1","subtask 2"]}]}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.5 },
    }),
  });
  if (!res.ok) throw new Error('Gemini API request failed — check your key or quota.');
  const data = await res.json();
  const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed.tasks) || parsed.tasks.length === 0) return fallback;

  return {
    ...fallback,
    title: parsed.title || fallback.title,
    icon: parsed.icon || fallback.icon,
    suggestedTasks: parsed.tasks.slice(0, 7).map((t: { title: string; starterSubtasks?: string[] }) => ({
      id: uid('stask'),
      title: t.title,
      selected: true,
      starterSubtasks: Array.isArray(t.starterSubtasks) ? t.starterSubtasks : [],
    })),
  };
}

export function buildGoalFromDraft(draft: ParsedGoalDraft, pinnedToToday: boolean): GoalItem {
  const tasks: GoalTask[] = draft.suggestedTasks
    .filter((t) => t.selected && t.title.trim())
    .map((t) => ({
      id: uid('task'),
      title: t.title.trim(),
      status: 'todo',
      revisionStatus: draft.category === 'study' || draft.category === 'career' ? 'learning' : undefined,
      dueDate: draft.targetDate,
      notes: '',
      studyMinutesLogged: 0,
      subtasks: t.starterSubtasks.map((st) => ({
        id: uid('sub'),
        title: st,
        done: false,
      })),
      resources: [],
    }));

  return {
    id: uid('goal'),
    title: draft.title.trim() || 'New 2027 Goal',
    description: draft.description,
    category: draft.category,
    icon: draft.icon,
    color: draft.color,
    widgetStyle: draft.widgetStyle,
    targetNumber: draft.targetNumber,
    currentNumber: draft.targetNumber ? 0 : undefined,
    unit: draft.unit,
    targetDate: draft.targetDate,
    pinnedToToday,
    tasks,
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
