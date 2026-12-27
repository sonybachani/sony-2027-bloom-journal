import React, { useState } from 'react';
import {
  ChevronRight,
  Minus,
  Pin,
  Plus,
  Sparkles,
  Trash2,
  CheckCircle2,
  FolderOpen,
} from 'lucide-react';
import type { GoalItem, GoalTask } from '../../core/types';
import { CARD_COLORS } from '../../core/themes';
import { GoalCreatorModal } from './GoalCreatorModal';
import { TaskDetailPage } from './TaskDetailPage';
import { uid } from '../../core/imageUtils';
import './goals.css';

interface GoalsPageProps {
  goals: GoalItem[];
  geminiApiKey?: string;
  onChangeGoals: (next: GoalItem[]) => void;
  onCelebrate: (message: string) => void;
  onStartFlowTimer: (context: { goalId: string; taskId: string; label: string }) => void;
}

export function computeGoalPercent(goal: GoalItem): number {
  if ((goal.widgetStyle === 'counter' || goal.widgetStyle === 'jar') && goal.targetNumber) {
    return Math.min(100, Math.round(((goal.currentNumber || 0) / goal.targetNumber) * 100));
  }
  if (goal.tasks.length === 0) return 0;
  let totalWeight = 0;
  let earnedWeight = 0;
  for (const t of goal.tasks) {
    if (t.subtasks.length > 0) {
      totalWeight += t.subtasks.length;
      earnedWeight += t.subtasks.filter((s) => s.done).length;
    } else {
      totalWeight += 1;
      earnedWeight += t.status === 'done' ? 1 : t.status === 'in_progress' ? 0.5 : 0;
    }
  }
  return totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
}

export const GoalsPage: React.FC<GoalsPageProps> = ({
  goals,
  geminiApiKey,
  onChangeGoals,
  onCelebrate,
  onStartFlowTimer,
}) => {
  const [showCreator, setShowCreator] = useState(false);
  const [activeTaskRef, setActiveTaskRef] = useState<{ goalId: string; taskId: string } | null>(null);
  const [quickTaskDraft, setQuickTaskDraft] = useState<Record<string, string>>({});
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const activeGoal = activeTaskRef ? goals.find((g) => g.id === activeTaskRef.goalId) : undefined;
  const activeTask = activeGoal?.tasks.find((t) => t.id === activeTaskRef?.taskId);

  if (activeGoal && activeTask) {
    return (
      <TaskDetailPage
        goal={activeGoal}
        task={activeTask}
        onBack={() => setActiveTaskRef(null)}
        onCelebrate={onCelebrate}
        onStartFlowTimer={onStartFlowTimer}
        onUpdateTask={(updated) => {
          onChangeGoals(
            goals.map((g) =>
              g.id === activeGoal.id
                ? { ...g, tasks: g.tasks.map((t) => (t.id === updated.id ? updated : t)) }
                : g
            )
          );
        }}
        onDeleteTask={() => {
          onChangeGoals(
            goals.map((g) =>
              g.id === activeGoal.id
                ? { ...g, tasks: g.tasks.filter((t) => t.id !== activeTask.id) }
                : g
            )
          );
          setActiveTaskRef(null);
        }}
      />
    );
  }

  const totalPct =
    goals.length > 0
      ? Math.round(goals.reduce((sum, g) => sum + computeGoalPercent(g), 0) / goals.length)
      : 0;

  const FILTER_TABS = [
    { id: 'all', label: 'All Pillars' },
    { id: 'priority', label: '⭐ Top Priority' },
    { id: 'career', label: 'Career' },
    { id: 'communication', label: 'Communication' },
    { id: 'fitness', label: 'Fitness' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'travel', label: 'Travel' },
    { id: 'discipline', label: 'Discipline' },
    { id: 'finance', label: 'Finance' },
  ];

  const visibleGoals = goals.filter((g) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'priority') return !!g.isTopPriority;
    return g.category === categoryFilter;
  });

  const adjustCounter = (goalId: string, delta: number) => {
    onChangeGoals(
      goals.map((g) => {
        if (g.id !== goalId) return g;
        const step = g.unit === '₹' ? 5000 : g.unit === 'followers' ? 100 : 1;
        const nextVal = Math.max(0, (g.currentNumber || 0) + delta * step);
        if (delta > 0) onCelebrate(`Progress on ${g.title}!`);
        return { ...g, currentNumber: nextVal };
      })
    );
  };

  const addTaskToGoal = (goalId: string) => {
    const title = (quickTaskDraft[goalId] || '').trim();
    if (!title) return;
    const newTask: GoalTask = {
      id: uid('task'),
      title,
      status: 'todo',
      notes: '',
      subtasks: [],
      resources: [],
      studyMinutesLogged: 0,
    };
    onChangeGoals(
      goals.map((g) => (g.id === goalId ? { ...g, tasks: [...g.tasks, newTask] } : g))
    );
    setQuickTaskDraft({ ...quickTaskDraft, [goalId]: '' });
  };

  return (
    <div className="goals-page">
      {/* Header Banner */}
      <section className="glass-panel">
        <div className="goals-hero-panel">
          <div>
            <h1 className="page-title">2027 Goals &amp; Widgets</h1>
            <p className="page-subtitle">
              Describe any goal to auto-create a widget &amp; Task Workspace pages—or import your private backup in <strong>Settings</strong>.
            </p>
          </div>

          <div className="goals-hero-right">
            <div className="goals-big-stat">
              <span className="doto-num goals-big-num">{totalPct}%</span>
              <span className="goals-big-label">overall 2027 progress</span>
            </div>
            <button
              type="button"
              id="btn-open-goal-creator"
              className="btn btn-primary"
              onClick={() => setShowCreator(true)}
            >
              <Sparkles size={16} /> Describe a Goal → Auto-Widget
            </button>
          </div>
        </div>

        <div className="goal-filter-chips">
          {FILTER_TABS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${categoryFilter === f.id ? 'ig-chip-active' : ''}`}
              onClick={() => setCategoryFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Empty State when starting fresh */}
      {visibleGoals.length === 0 && (
        <section className="glass-panel" style={{ textAlign: 'center', padding: '32px 20px' }}>
          <h2 className="serif-heading" style={{ fontSize: '1.35rem', marginBottom: 8 }}>
            Your private 2027 goals space is ready
          </h2>
          <p className="page-subtitle" style={{ maxWidth: 520, margin: '0 auto 16px' }}>
            Click <strong>Describe a Goal → Auto-Widget</strong> above to add goals anytime, or import your private <code>.json</code> master plan in <strong>Settings → Import / Restore</strong>.
          </p>
        </section>
      )}

      {/* Goals Grid */}
      <div className="goals-grid">
        {visibleGoals.map((goal) => {
          const pct = computeGoalPercent(goal);
          const palette = CARD_COLORS[goal.color] || CARD_COLORS.lavender;
          return (
            <article
              key={goal.id}
              className="goal-widget-card"
              style={{ background: palette.bg, borderColor: palette.border }}
            >
              <div className="goal-card-top">
                <div className="goal-card-title-wrap">
                  <span className="goal-emoji-badge">{goal.icon}</span>
                  <div>
                    <h2 className="serif-heading goal-card-title">{goal.title}</h2>
                    <div className="goal-card-meta">
                      {goal.isTopPriority && <span className="priority-pill">⭐ Top Priority</span>}
                      <span>{goal.category}</span>
                      {goal.targetDate && <span>· target {goal.targetDate}</span>}
                    </div>
                  </div>
                </div>

                <div className="goal-card-actions">
                  <button
                    type="button"
                    className={`icon-circle-btn ${goal.pinnedToToday ? 'active' : ''}`}
                    title={goal.pinnedToToday ? 'Pinned to Today' : 'Pin widget to Today'}
                    onClick={() =>
                      onChangeGoals(
                        goals.map((g) => (g.id === goal.id ? { ...g, pinnedToToday: !g.pinnedToToday } : g))
                      )
                    }
                  >
                    <Pin size={14} />
                  </button>
                  <button
                    type="button"
                    className="icon-circle-btn"
                    title="Delete goal"
                    onClick={() => onChangeGoals(goals.filter((g) => g.id !== goal.id))}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {goal.description && <p className="goal-card-desc">{goal.description}</p>}
              {goal.benchmarkNote && <div className="goal-benchmark-note">{goal.benchmarkNote}</div>}

              {/* Progress / Counter Control */}
              <div className="goal-progress-row">
                <div style={{ flex: 1 }}>
                  <div className="goal-progress-labels">
                    <span className="doto-num" style={{ fontSize: '1.2rem', color: palette.accent }}>
                      {pct}%
                    </span>
                    {goal.targetNumber && (
                      <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                        {goal.unit === '₹'
                          ? `₹${(goal.currentNumber || 0).toLocaleString('en-IN')} / ₹${goal.targetNumber.toLocaleString('en-IN')}`
                          : `${goal.currentNumber || 0} / ${goal.targetNumber} ${goal.unit || ''}`}
                      </span>
                    )}
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: palette.accent }} />
                  </div>
                </div>

                {(goal.widgetStyle === 'counter' || goal.widgetStyle === 'jar') && goal.targetNumber && (
                  <div className="counter-stepper">
                    <button
                      type="button"
                      className="icon-circle-btn"
                      onClick={() => adjustCounter(goal.id, -1)}
                      aria-label="Decrease progress"
                    >
                      <Minus size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-circle-btn"
                      onClick={() => adjustCounter(goal.id, 1)}
                      aria-label="Increase progress"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Clickable Task Pages */}
              <div className="goal-tasks-section">
                <div className="goal-tasks-heading">
                  <FolderOpen size={13} />
                  <span>Task Workspace Pages ({goal.tasks.length})</span>
                </div>

                <div className="goal-tasks-list">
                  {goal.tasks.map((task) => {
                    const subsDone = task.subtasks.filter((s) => s.done).length;
                    return (
                      <button
                        key={task.id}
                        type="button"
                        className={`goal-task-link-card ${task.status === 'done' ? 'done' : ''}`}
                        onClick={() => setActiveTaskRef({ goalId: goal.id, taskId: task.id })}
                      >
                        <div className="goal-task-link-left">
                          <CheckCircle2
                            size={16}
                            color={task.status === 'done' ? '#277852' : '#7d6b94'}
                          />
                          <div>
                            <div className="goal-task-link-title">{task.title}</div>
                            <div className="goal-task-link-sub">
                              {task.subtasks.length > 0
                                ? `${subsDone}/${task.subtasks.length} sub-tasks`
                                : 'Open workspace'}
                              {task.revisionStatus ? ` · ${task.revisionStatus.replace('_', ' ')}` : ''}
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={16} />
                      </button>
                    );
                  })}
                </div>

                <div className="quick-add-task-inline">
                  <input
                    className="inline-glass-input"
                    placeholder="+ Add new task page..."
                    value={quickTaskDraft[goal.id] || ''}
                    onChange={(e) =>
                      setQuickTaskDraft({ ...quickTaskDraft, [goal.id]: e.target.value })
                    }
                    onKeyDown={(e) => e.key === 'Enter' && addTaskToGoal(goal.id)}
                  />
                  <button
                    type="button"
                    className="icon-circle-btn"
                    onClick={() => addTaskToGoal(goal.id)}
                    aria-label="Add task page"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {showCreator && (
        <GoalCreatorModal
          geminiApiKey={geminiApiKey}
          onClose={() => setShowCreator(false)}
          onCreate={(newGoal) => {
            onChangeGoals([newGoal, ...goals]);
            onCelebrate(`New 2027 Goal Widget added: ${newGoal.title}!`);
          }}
        />
      )}
    </div>
  );
};
