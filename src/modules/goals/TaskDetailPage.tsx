import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  ExternalLink,
  Link2,
  Pin,
  Plus,
  Timer,
  Trash2,
} from 'lucide-react';
import type { GoalItem, GoalTask } from '../../core/types';
import { uid } from '../../core/imageUtils';

interface TaskDetailPageProps {
  goal: GoalItem;
  task: GoalTask;
  onBack: () => void;
  onUpdateTask: (updated: GoalTask) => void;
  onDeleteTask: () => void;
  onCelebrate: (message: string) => void;
  onStartFlowTimer: (context: { goalId: string; taskId: string; label: string }) => void;
}

export const TaskDetailPage: React.FC<TaskDetailPageProps> = ({
  goal,
  task,
  onBack,
  onUpdateTask,
  onDeleteTask,
  onCelebrate,
  onStartFlowTimer,
}) => {
  const [newSubtask, setNewSubtask] = useState('');
  const [resLabel, setResLabel] = useState('');
  const [resUrl, setResUrl] = useState('');

  const doneSubs = task.subtasks.filter((s) => s.done).length;
  const pct = task.subtasks.length > 0 ? Math.round((doneSubs / task.subtasks.length) * 100) : task.status === 'done' ? 100 : 0;

  const toggleSubtask = (subId: string) => {
    const target = task.subtasks.find((s) => s.id === subId);
    const becomingDone = target ? !target.done : false;
    const nextSubs = task.subtasks.map((s) => (s.id === subId ? { ...s, done: !s.done } : s));
    const allDone = nextSubs.length > 0 && nextSubs.every((s) => s.done);
    onUpdateTask({
      ...task,
      subtasks: nextSubs,
      status: allDone ? 'done' : nextSubs.some((s) => s.done) ? 'in_progress' : task.status,
    });
    if (becomingDone) {
      onCelebrate(allDone ? `Task completed: ${task.title}!` : `Sub-task done: ${target?.title}`);
    }
  };

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    onUpdateTask({
      ...task,
      subtasks: [...task.subtasks, { id: uid('sub'), title: newSubtask.trim(), done: false }],
    });
    setNewSubtask('');
  };

  const togglePinSubtask = (subId: string) => {
    onUpdateTask({
      ...task,
      subtasks: task.subtasks.map((s) =>
        s.id === subId ? { ...s, pinnedToToday: !s.pinnedToToday } : s
      ),
    });
  };

  const deleteSubtask = (subId: string) => {
    onUpdateTask({
      ...task,
      subtasks: task.subtasks.filter((s) => s.id !== subId),
    });
  };

  const addResource = () => {
    if (!resLabel.trim() || !resUrl.trim()) return;
    const normalizedUrl = /^https?:\/\//i.test(resUrl.trim()) ? resUrl.trim() : `https://${resUrl.trim()}`;
    onUpdateTask({
      ...task,
      resources: [...task.resources, { id: uid('res'), label: resLabel.trim(), url: normalizedUrl }],
    });
    setResLabel('');
    setResUrl('');
  };

  return (
    <div className="task-detail-page">
      {/* Top Breadcrumb Bar */}
      <div className="glass-panel">
        <div className="task-detail-topbar">
          <button type="button" className="btn btn-glass btn-sm" onClick={onBack}>
            <ArrowLeft size={15} /> Back to Goals
          </button>
          <span className="chip">
            {goal.icon} {goal.title}
          </span>
        </div>

        <div className="task-detail-head">
          <input
            className="task-title-editable serif-heading"
            value={task.title}
            onChange={(e) => onUpdateTask({ ...task, title: e.target.value })}
            aria-label="Task title"
          />

          <div className="task-head-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                onStartFlowTimer({
                  goalId: goal.id,
                  taskId: task.id,
                  label: task.title,
                })
              }
            >
              <Timer size={16} /> Start Flow Timer
            </button>
            <button
              type="button"
              className={`btn ${task.pinnedToToday ? 'btn-primary' : 'btn-glass'}`}
              onClick={() => onUpdateTask({ ...task, pinnedToToday: !task.pinnedToToday })}
            >
              <Pin size={15} /> {task.pinnedToToday ? 'Pinned to Today' : 'Pin to Today'}
            </button>
          </div>
        </div>

        {/* Status, Revision & Stats Row */}
        <div className="task-meta-controls">
          <div>
            <label className="field-label">Status</label>
            <select
              className="glass-select"
              value={task.status}
              onChange={(e) => {
                const next = e.target.value as GoalTask['status'];
                onUpdateTask({ ...task, status: next });
                if (next === 'done') onCelebrate(`Crushed: ${task.title}!`);
              }}
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Completed</option>
            </select>
          </div>

          <div>
            <label className="field-label">Study / Revision Tag</label>
            <select
              className="glass-select"
              value={task.revisionStatus || ''}
              onChange={(e) =>
                onUpdateTask({
                  ...task,
                  revisionStatus: (e.target.value || undefined) as GoalTask['revisionStatus'],
                })
              }
            >
              <option value="">None</option>
              <option value="learning">Learning</option>
              <option value="needs_revision">Needs Revision</option>
              <option value="mastered">Mastered ✨</option>
            </select>
          </div>

          <div>
            <label className="field-label">Target Date</label>
            <input
              type="date"
              className="glass-input"
              value={task.dueDate || ''}
              onChange={(e) => onUpdateTask({ ...task, dueDate: e.target.value })}
            />
          </div>

          <div className="task-stat-box">
            <span className="field-label">Progress & Focus</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="doto-num" style={{ fontSize: '1.35rem' }}>
                {pct}%
              </span>
              <span className="chip">
                <Clock size={13} /> {task.studyMinutesLogged} min logged
              </span>
            </div>
          </div>
        </div>

        <div className="progress-track" style={{ marginTop: 14 }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Two-Column Workspace: Sub-tasks + Notes & Resources */}
      <div className="task-workspace-grid">
        <section className="glass-panel">
          <div className="panel-header">
            <h3 className="serif-heading" style={{ fontSize: '1.25rem' }}>
              Sub-tasks ({doneSubs}/{task.subtasks.length})
            </h3>
          </div>

          <div className="subtasks-list">
            {task.subtasks.length === 0 && (
              <p className="empty-hint">Break this task into bite-sized checkable steps below.</p>
            )}
            {task.subtasks.map((sub) => (
              <div key={sub.id} className={`subtask-row ${sub.done ? 'done' : ''}`}>
                <button
                  type="button"
                  className={`mini-check ${sub.done ? 'checked' : ''}`}
                  onClick={() => toggleSubtask(sub.id)}
                  aria-label="Toggle sub-task"
                >
                  {sub.done && <Check size={13} />}
                </button>
                <span className="subtask-title">{sub.title}</span>
                <button
                  type="button"
                  className={`btn btn-ghost btn-sm ${sub.pinnedToToday ? 'pin-active' : ''}`}
                  onClick={() => togglePinSubtask(sub.id)}
                  title={sub.pinnedToToday ? 'Pinned to Today' : 'Pin sub-task to Today'}
                >
                  <Pin size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => deleteSubtask(sub.id)}
                  aria-label="Delete sub-task"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          <div className="add-custom-task-row" style={{ marginTop: 14 }}>
            <input
              className="glass-input"
              placeholder="Add a concrete sub-task..."
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSubtask()}
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={addSubtask}>
              <Plus size={15} /> Add
            </button>
          </div>
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section className="glass-panel">
            <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 10 }}>
              Notes, SQL Snippets & Reflections
            </h3>
            <textarea
              className="glass-textarea"
              style={{ minHeight: 150 }}
              placeholder="Write learnings, interview takeaways, SQL patterns, or next steps..."
              value={task.notes}
              onChange={(e) => onUpdateTask({ ...task, notes: e.target.value })}
            />
          </section>

          <section className="glass-panel">
            <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 10 }}>
              Resources & Links
            </h3>
            <div className="resources-list">
              {task.resources.length === 0 && (
                <p className="empty-hint">Save YouTube tutorials, StrataScratch links, or docs here.</p>
              )}
              {task.resources.map((r) => (
                <div key={r.id} className="resource-row">
                  <a href={r.url} target="_blank" rel="noreferrer" className="resource-link">
                    <Link2 size={14} />
                    <span>{r.label}</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      onUpdateTask({
                        ...task,
                        resources: task.resources.filter((item) => item.id !== r.id),
                      })
                    }
                    aria-label="Remove resource"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div className="resource-add-grid">
              <input
                className="glass-input"
                placeholder="Resource title"
                value={resLabel}
                onChange={(e) => setResLabel(e.target.value)}
              />
              <input
                className="glass-input"
                placeholder="https://..."
                value={resUrl}
                onChange={(e) => setResUrl(e.target.value)}
              />
              <button type="button" className="btn btn-glass btn-sm" onClick={addResource}>
                <Plus size={14} /> Save Link
              </button>
            </div>
          </section>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onDeleteTask}>
              <Trash2 size={14} /> Delete This Task Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
