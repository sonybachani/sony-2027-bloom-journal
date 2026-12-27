import React, { useState } from 'react';
import {
  Check,
  Flame,
  Plus,
  Send,
  Sparkles,
  Trash2,
  Edit3,
  ArrowUpRight,
} from 'lucide-react';
import type {
  GoalItem,
  HabitItem,
  JournalEntry,
  JournalState,
  MoodLevel,
  NavTab,
  QuickCaptureItem,
  TimeScene,
} from '../../core/types';
import { CARD_COLORS, MOOD_META } from '../../core/themes';
import { getPastDateKey, getTodayKey, uid } from '../../core/imageUtils';
import { HeroMountain } from '../hero-scene/HeroMountain';
import { computeGoalPercent } from '../goals/GoalsPage';
import { ActivityGranularityView } from '../activity-view/ActivityGranularityView';
import './today.css';

interface TodayPageProps {
  fullState: JournalState;
  name: string;
  wordForYear: string;
  year: number;
  points: number;
  scene: TimeScene;
  celebrating: boolean;
  habits: HabitItem[];
  goals: GoalItem[];
  quickCaptures: QuickCaptureItem[];
  todayMood?: MoodLevel;
  todayJournalText: string;
  onSceneChange: (scene: TimeScene) => void;
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (habit: HabitItem) => void;
  onDeleteHabit: (habitId: string) => void;
  onTogglePinnedSubtask: (goalId: string, taskId: string, subId: string) => void;
  onAddQuickCapture: (item: QuickCaptureItem) => void;
  onToggleQuickCapture: (id: string) => void;
  onDeleteQuickCapture: (id: string) => void;
  onSetMood: (mood: MoodLevel) => void;
  onSaveTodayJournal: (text: string) => void;
  onNavigate: (tab: NavTab) => void;
  journalEntries: JournalEntry[];
}

function getHabitStreak(completedDates: string[]): number {
  const set = new Set(completedDates);
  let streak = 0;
  let offset = set.has(getTodayKey()) ? 0 : 1;
  while (set.has(getPastDateKey(offset))) {
    streak++;
    offset++;
  }
  return streak;
}

export const TodayPage: React.FC<TodayPageProps> = ({
  fullState,
  name,
  wordForYear,
  year,
  points,
  scene,
  celebrating,
  habits,
  goals,
  quickCaptures,
  todayMood,
  todayJournalText,
  onSceneChange,
  onToggleHabit,
  onAddHabit,
  onDeleteHabit,
  onTogglePinnedSubtask,
  onAddQuickCapture,
  onToggleQuickCapture,
  onDeleteQuickCapture,
  onSetMood,
  onSaveTodayJournal,
  onNavigate,
}) => {
  const today = getTodayKey();
  const [granularity, setGranularity] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [editMode, setEditMode] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitIcon, setNewHabitIcon] = useState('✨');
  const [newHabitColor, setNewHabitColor] = useState<HabitItem['color']>('lavender');

  const [captureText, setCaptureText] = useState('');
  const [captureTag, setCaptureTag] = useState<QuickCaptureItem['tag']>('idea');
  const [journalDraft, setJournalDraft] = useState(todayJournalText);
  const [journalSavedBadge, setJournalSavedBadge] = useState(false);

  const last7Keys = [6, 5, 4, 3, 2, 1, 0].map((d) => getPastDateKey(d));
  const doneHabitsCount = habits.filter((h) => h.completedDates.includes(today)).length;
  const maxStreak = habits.reduce((mx, h) => Math.max(mx, getHabitStreak(h.completedDates)), 0);

  const filteredHabits = habits.filter((h) => {
    const isDone = h.completedDates.includes(today);
    if (filter === 'todo') return !isDone;
    if (filter === 'done') return isDone;
    return true;
  });

  // Collect pinned sub-tasks across all goals
  const pinnedSubtasks = goals.flatMap((g) =>
    g.tasks.flatMap((t) =>
      t.subtasks
        .filter((s) => s.pinnedToToday)
        .map((s) => ({ goal: g, task: t, sub: s }))
    )
  );
  const pinnedGoals = goals.filter((g) => g.pinnedToToday);

  const handleCreateHabit = () => {
    if (!newHabitTitle.trim()) return;
    onAddHabit({
      id: uid('hab'),
      title: newHabitTitle.trim(),
      icon: newHabitIcon || '✨',
      color: newHabitColor,
      completedDates: [],
    });
    setNewHabitTitle('');
  };

  const handleCaptureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captureText.trim()) return;
    onAddQuickCapture({
      id: uid('qc'),
      text: captureText.trim(),
      tag: captureTag,
      createdAt: today,
    });
    setCaptureText('');
  };

  return (
    <div className="today-page">
      {/* Granularity Switcher: Daily | Weekly | Monthly */}
      <div className="granularity-bar">
        <span className="granularity-label">Activity Granularity</span>
        <div className="pill-tabs" role="tablist" aria-label="Select activity granularity">
          <button
            type="button"
            id="gran-daily"
            role="tab"
            aria-selected={granularity === 'daily'}
            className={`pill-tab ${granularity === 'daily' ? 'active' : ''}`}
            onClick={() => setGranularity('daily')}
          >
            Daily
          </button>
          <button
            type="button"
            id="gran-weekly"
            role="tab"
            aria-selected={granularity === 'weekly'}
            className={`pill-tab ${granularity === 'weekly' ? 'active' : ''}`}
            onClick={() => setGranularity('weekly')}
          >
            Weekly
          </button>
          <button
            type="button"
            id="gran-monthly"
            role="tab"
            aria-selected={granularity === 'monthly'}
            className={`pill-tab ${granularity === 'monthly' ? 'active' : ''}`}
            onClick={() => setGranularity('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>

      {granularity !== 'daily' ? (
        <ActivityGranularityView granularity={granularity} state={fullState} />
      ) : (
        <>
          <HeroMountain
            name={name}
            wordForYear={wordForYear}
            year={year}
            streakDays={Math.max(1, maxStreak)}
            points={points}
            doneCount={doneHabitsCount}
            totalCount={habits.length}
            scene={scene}
            celebrating={celebrating}
            onSceneChange={onSceneChange}
          />

      {/* Today's Habits Frosted Panel (Directly matching reference!) */}
      <section className="glass-panel-strong">
        <div className="panel-header">
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.45rem' }}>
              Today&apos;s habits
            </h2>
          </div>

          <div className="habits-header-right">
            <span className="habits-progress-hint">
              every tick takes you higher · <strong>{doneHabitsCount} of {habits.length}</strong> done
            </span>
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => setEditMode(!editMode)}
            >
              <Edit3 size={14} /> {editMode ? 'Done' : 'Edit'}
            </button>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div className="pill-tabs">
            {(['all', 'todo', 'done'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`pill-tab ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab === 'all' ? 'All' : tab === 'todo' ? 'To do' : 'Done'}
              </button>
            ))}
          </div>
        </div>

        <div className="habits-grid">
          {filteredHabits.map((habit) => {
            const isDone = habit.completedDates.includes(today);
            const streak = getHabitStreak(habit.completedDates);
            const palette = CARD_COLORS[habit.color] || CARD_COLORS.peach;

            return (
              <div
                key={habit.id}
                className={`habit-card ${isDone ? 'habit-card--done' : ''}`}
                style={{ background: palette.bg, borderColor: palette.border }}
                onClick={() => !editMode && onToggleHabit(habit.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (!editMode && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onToggleHabit(habit.id);
                  }
                }}
              >
                <div className="habit-card-top">
                  <span className="habit-icon-box">{habit.icon}</span>
                  {editMode ? (
                    <button
                      type="button"
                      className="habit-check-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteHabit(habit.id);
                      }}
                      aria-label={`Delete ${habit.title}`}
                    >
                      <Trash2 size={14} color="#a43e56" />
                    </button>
                  ) : (
                    <span className={`habit-check-btn ${isDone ? 'checked' : ''}`}>
                      {isDone && <Check size={16} strokeWidth={2.8} />}
                    </span>
                  )}
                </div>

                <div className="habit-title">{habit.title}</div>

                <div className="habit-card-bottom">
                  <span className="habit-streak" style={{ color: palette.accent }}>
                    <Flame size={13} /> {streak} days
                  </span>
                  <div className="habit-7dots" aria-label="Last 7 days">
                    {last7Keys.map((k) => (
                      <span
                        key={k}
                        className={`habit-dot ${habit.completedDates.includes(k) ? 'filled' : ''}`}
                        style={
                          habit.completedDates.includes(k) ? { background: palette.dot } : undefined
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {editMode && (
          <div className="add-habit-bar">
            <input
              className="glass-input"
              style={{ width: 64, textAlign: 'center' }}
              value={newHabitIcon}
              onChange={(e) => setNewHabitIcon(e.target.value)}
              aria-label="Habit emoji"
            />
            <input
              className="glass-input"
              placeholder="New daily habit (e.g. Solve 2 SQL problems)..."
              value={newHabitTitle}
              onChange={(e) => setNewHabitTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateHabit()}
            />
            <select
              className="glass-select"
              style={{ width: 130 }}
              value={newHabitColor}
              onChange={(e) => setNewHabitColor(e.target.value as HabitItem['color'])}
            >
              <option value="peach">Peach</option>
              <option value="butter">Butter</option>
              <option value="mint">Mint</option>
              <option value="sky">Sky</option>
              <option value="lavender">Lavender</option>
              <option value="blush">Blush</option>
            </select>
            <button type="button" className="btn btn-primary" onClick={handleCreateHabit}>
              <Plus size={15} /> Add
            </button>
          </div>
        )}
      </section>

      {/* Two-Column Row: Pinned Goal Widgets & Focus + Quick Capture & Mood */}
      <div className="today-lower-grid">
        {/* Left: Pinned 2027 Goal Widgets & Focus Sub-tasks */}
        <section className="glass-panel">
          <div className="panel-header">
            <h3 className="serif-heading" style={{ fontSize: '1.3rem' }}>
              Pinned 2027 Widgets
            </h3>
            <button type="button" className="btn btn-glass btn-sm" onClick={() => onNavigate('goals')}>
              <Sparkles size={13} /> Goals Hub <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="pinned-widgets-stack">
            {pinnedGoals.map((g) => {
              const pct = computeGoalPercent(g);
              return (
                <div
                  key={g.id}
                  className="pinned-goal-mini"
                  onClick={() => onNavigate('goals')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="pinned-goal-mini-head">
                    <span>
                      {g.icon} <strong>{g.title}</strong>
                    </span>
                    <span className="doto-num" style={{ color: 'var(--accent)' }}>
                      {pct}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}

            {pinnedSubtasks.length > 0 && (
              <div className="pinned-subtasks-box">
                <span className="field-label">Pinned Goal Sub-tasks for Today</span>
                {pinnedSubtasks.map(({ goal, task, sub }) => (
                  <div key={sub.id} className={`pinned-sub-row ${sub.done ? 'done' : ''}`}>
                    <button
                      type="button"
                      className={`mini-check ${sub.done ? 'checked' : ''}`}
                      onClick={() => onTogglePinnedSubtask(goal.id, task.id, sub.id)}
                      aria-label={`Complete ${sub.title}`}
                    >
                      {sub.done && <Check size={13} />}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div className="pinned-sub-title">{sub.title}</div>
                      <div className="pinned-sub-meta">
                        {goal.icon} {task.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right: Quick Capture Brain Dump + Mood & 5-Min Journal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section className="glass-panel">
            <h3 className="serif-heading" style={{ fontSize: '1.3rem', marginBottom: 10 }}>
              Quick Capture · Dump Anything
            </h3>
            <form className="quick-capture-form" onSubmit={handleCaptureSubmit}>
              <input
                className="glass-input"
                placeholder="Jot an Instagram hook, study note, or random thought..."
                value={captureText}
                onChange={(e) => setCaptureText(e.target.value)}
              />
              <div className="quick-capture-controls">
                <select
                  className="glass-select"
                  style={{ width: 138 }}
                  value={captureTag}
                  onChange={(e) => setCaptureTag(e.target.value as QuickCaptureItem['tag'])}
                >
                  <option value="idea">💡 Idea</option>
                  <option value="instagram">📸 IG Idea</option>
                  <option value="study">📊 Study</option>
                  <option value="task">✅ Task</option>
                  <option value="note">📝 Note</option>
                </select>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Send size={14} /> Capture
                </button>
              </div>
            </form>

            <div className="quick-captures-list">
              {quickCaptures.slice(0, 5).map((qc) => (
                <div key={qc.id} className={`qc-item ${qc.done ? 'done' : ''}`}>
                  <button
                    type="button"
                    className={`mini-check ${qc.done ? 'checked' : ''}`}
                    onClick={() => onToggleQuickCapture(qc.id)}
                  >
                    {qc.done && <Check size={12} />}
                  </button>
                  <span className="qc-text">{qc.text}</span>
                  <span className="chip">{qc.tag}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onDeleteQuickCapture(qc.id)}
                    aria-label="Delete note"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel">
            <div className="panel-header" style={{ marginBottom: 10 }}>
              <h3 className="serif-heading" style={{ fontSize: '1.25rem' }}>
                Mood &amp; 5-Min Reflection
              </h3>
              {journalSavedBadge && <span className="chip">Saved ✨</span>}
            </div>

            <div className="mood-picker-row">
              {(Object.keys(MOOD_META) as MoodLevel[]).map((m) => {
                const info = MOOD_META[m];
                const selected = todayMood === m;
                return (
                  <button
                    key={m}
                    type="button"
                    className={`mood-pill ${selected ? 'selected' : ''}`}
                    style={selected ? { background: info.bg, borderColor: info.color } : undefined}
                    onClick={() => onSetMood(m)}
                  >
                    <span>{info.emoji}</span>
                    <span>{info.label}</span>
                  </button>
                );
              })}
            </div>

            <textarea
              className="glass-textarea"
              style={{ marginTop: 12, minHeight: 74 }}
              placeholder="How did today feel? One win, one lesson..."
              value={journalDraft}
              onChange={(e) => setJournalDraft(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-glass btn-sm"
                onClick={() => {
                  onSaveTodayJournal(journalDraft);
                  setJournalSavedBadge(true);
                  setTimeout(() => setJournalSavedBadge(false), 1800);
                }}
              >
                Save Today&apos;s Note
              </button>
            </div>
          </section>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
