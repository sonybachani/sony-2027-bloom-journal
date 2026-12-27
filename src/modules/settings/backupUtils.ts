import type { JournalState } from '../../core/types';
import { computeGoalPercent } from '../goals/GoalsPage';
import { getTodayKey } from '../../core/imageUtils';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * 100% Mandatory 1-Click JSON Backup Export (full lossless restore).
 */
export function exportJournalAsJson(state: JournalState): void {
  const date = getTodayKey();
  const payload = JSON.stringify(state, null, 2);
  triggerDownload(`sony-${state.profile.year}-backup-${date}.json`, payload, 'application/json');
}

/**
 * 100% Mandatory 1-Click Human-Readable Markdown Export (Obsidian / Notion / VS Code ready).
 */
export function exportJournalAsMarkdown(state: JournalState): void {
  const date = getTodayKey();
  const totalStudyHours =
    Math.round((state.studyTracks.reduce((s, t) => s + t.loggedMinutes, 0) / 60) * 10) / 10;
  const totalSaved = state.savingsJars.reduce((s, j) => s + j.savedInr, 0);
  const igPosted = state.instagramIdeas.filter((i) => i.status === 'Posted').length;

  const lines: string[] = [
    `# ${state.profile.name}'s ${state.profile.year} Journal & Life OS (${state.profile.wordForYear})`,
    `_Exported on ${date}_`,
    '',
    '## Year-in-Review Snapshot',
    `- **Self-Study Logged:** ${totalStudyHours} hours`,
    `- **Instagram Posts Published:** ${igPosted} (${state.instagramIdeas.length} total ideas)`,
    `- **Savings Jars Total:** ₹${totalSaved.toLocaleString('en-IN')}`,
    `- **Points Earned:** ${state.points.toLocaleString('en-IN')}`,
    '',
    '## 2027 Goals & Task Workspaces',
    ...state.goals.flatMap((g) => {
      const pct = computeGoalPercent(g);
      const taskLines = g.tasks.flatMap((t) => [
        `  - **${t.title}** (${t.status}, ${t.studyMinutesLogged}m studied)`,
        ...t.subtasks.map((st) => `    - [${st.done ? 'x' : ' '}] ${st.title}`),
        ...(t.notes ? [`    - _Notes:_ ${t.notes.replace(/\n/g, ' ')}`] : []),
      ]);
      return [`### ${g.icon} ${g.title} — ${pct}%`, g.description ? `> ${g.description}` : '', ...taskLines, ''];
    }),
    '## Data Analyst Self-Study Tracks',
    ...state.studyTracks.map(
      (tr) =>
        `- **${tr.icon} ${tr.name}:** ${Math.round((tr.loggedMinutes / 60) * 10) / 10}h / ${tr.targetHours}h (${tr.topics.filter((t) => t.status === 'mastered').length}/${tr.topics.length} mastered)`
    ),
    '',
    '## Instagram Content Calendar & Ideas',
    ...state.instagramIdeas.map(
      (ig) => `- **[${ig.status}] ${ig.format}:** ${ig.title}${ig.scheduledDate ? ` (${ig.scheduledDate})` : ''}`
    ),
    '',
    '## Savings Jars (INR)',
    ...state.savingsJars.map(
      (j) => `- **${j.icon} ${j.title}:** ₹${j.savedInr.toLocaleString('en-IN')} / ₹${j.targetInr.toLocaleString('en-IN')}`
    ),
    '',
    '## Journal Entries',
    ...state.journalEntries.flatMap((e) => [
      `### ${e.date}${e.mood ? ` (${e.mood})` : ''}`,
      e.text,
      '',
    ]),
  ];

  triggerDownload(
    `sony-${state.profile.year}-journal-${date}.md`,
    lines.join('\n'),
    'text/markdown;charset=utf-8'
  );
}

export async function parseImportedJsonBackup(file: File): Promise<JournalState> {
  const text = await file.text();
  const parsed = JSON.parse(text) as JournalState;
  if (!parsed || !parsed.profile || !Array.isArray(parsed.habits) || !Array.isArray(parsed.goals)) {
    throw new Error('This file does not look like a valid Sony 2027 JSON backup.');
  }
  return parsed;
}
