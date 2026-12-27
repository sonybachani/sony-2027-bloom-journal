import React, { useState } from 'react';
import { Sparkles, Check, Plus, Trash2, X, Wand2 } from 'lucide-react';
import type { GoalItem, WidgetStyle } from '../../core/types';
import {
  buildGoalFromDraft,
  enhanceGoalWithGemini,
  type ParsedGoalDraft,
  parseGoalDescriptionLocally,
} from './smartGoalParser';
import { uid } from '../../core/imageUtils';

interface GoalCreatorModalProps {
  geminiApiKey?: string;
  onClose: () => void;
  onCreate: (goal: GoalItem) => void;
}

const EXAMPLES = [
  'Complete 30 SQL & Python practice exercises by July',
  'Build 2 end-to-end analytics portfolio dashboards',
  'Publish 24 data & productivity Instagram Reels',
  'Save ₹1,00,000 for my 2027 travel fund',
  'Read 12 non-fiction books in 2027',
];

export const GoalCreatorModal: React.FC<GoalCreatorModalProps> = ({
  geminiApiKey,
  onClose,
  onCreate,
}) => {
  const [description, setDescription] = useState('');
  const [draft, setDraft] = useState<ParsedGoalDraft | null>(null);
  const [pinnedToToday, setPinnedToToday] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const handleAnalyze = (inputText = description) => {
    if (!inputText.trim()) return;
    setAiError('');
    setDraft(parseGoalDescriptionLocally(inputText));
  };

  const handleGeminiEnhance = async () => {
    if (!geminiApiKey || !description.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const base = draft || parseGoalDescriptionLocally(description);
      const enhanced = await enhanceGoalWithGemini(description, geminiApiKey, base);
      setDraft(enhanced);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Could not reach Gemini API.');
    } finally {
      setAiLoading(false);
    }
  };

  const toggleSuggestedTask = (id: string) => {
    if (!draft) return;
    setDraft({
      ...draft,
      suggestedTasks: draft.suggestedTasks.map((t) =>
        t.id === id ? { ...t, selected: !t.selected } : t
      ),
    });
  };

  const renameSuggestedTask = (id: string, title: string) => {
    if (!draft) return;
    setDraft({
      ...draft,
      suggestedTasks: draft.suggestedTasks.map((t) => (t.id === id ? { ...t, title } : t)),
    });
  };

  const removeSuggestedTask = (id: string) => {
    if (!draft) return;
    setDraft({
      ...draft,
      suggestedTasks: draft.suggestedTasks.filter((t) => t.id !== id),
    });
  };

  const addCustomTask = () => {
    if (!draft || !newTaskTitle.trim()) return;
    setDraft({
      ...draft,
      suggestedTasks: [
        ...draft.suggestedTasks,
        { id: uid('stask'), title: newTaskTitle.trim(), selected: true, starterSubtasks: [] },
      ],
    });
    setNewTaskTitle('');
  };

  const handleConfirm = () => {
    if (!draft) return;
    onCreate(buildGoalFromDraft(draft, pinnedToToday));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Describe a new goal">
        <div className="panel-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.5rem' }}>
              Describe a 2027 Goal
            </h2>
            <p className="page-subtitle" style={{ marginTop: 4 }}>
              Describe what you want—I’ll turn it into a widget and suggest tasks with their own workspace pages.
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Step 1: Natural description input */}
        <div className="goal-creator-step">
          <label className="field-label" htmlFor="goal-desc-input">
            What’s your goal?
          </label>
          <textarea
            id="goal-desc-input"
            className="glass-textarea"
            placeholder="e.g., Master SQL & Python and switch to a Senior Data Analyst role by September 2027..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="example-chips">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                className="chip example-chip"
                onClick={() => {
                  setDescription(ex);
                  handleAnalyze(ex);
                }}
              >
                {ex}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            <button
              type="button"
              id="btn-suggest-goal-tasks"
              className="btn btn-primary"
              onClick={() => handleAnalyze()}
              disabled={!description.trim()}
            >
              <Sparkles size={15} />
              {draft ? 'Re-analyze & Suggest Tasks' : 'Generate Widget & Suggest Tasks'}
            </button>

            {geminiApiKey && (
              <button
                type="button"
                className="btn btn-glass"
                onClick={handleGeminiEnhance}
                disabled={aiLoading || !description.trim()}
              >
                <Wand2 size={15} />
                {aiLoading ? 'Asking Gemini…' : 'Enhance with Gemini AI'}
              </button>
            )}
          </div>
          {aiError && <p className="error-note">{aiError}</p>}
        </div>

        {/* Step 2: Interactive Preview & Task Suggestions */}
        {draft && (
          <div className="goal-draft-review">
            <div className="draft-header-row">
              <span className="draft-icon-pill">{draft.icon}</span>
              <input
                className="glass-input"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                aria-label="Goal title"
              />
            </div>

            <div className="draft-meta-grid">
              <div>
                <label className="field-label">Widget Style</label>
                <select
                  className="glass-select"
                  value={draft.widgetStyle}
                  onChange={(e) => setDraft({ ...draft, widgetStyle: e.target.value as WidgetStyle })}
                >
                  <option value="progress">Progress + Tasks</option>
                  <option value="counter">Counter (+ / -)</option>
                  <option value="jar">Target Jar</option>
                  <option value="checklist">Checklist</option>
                  <option value="streak">Streak Tracker</option>
                </select>
              </div>
              <div>
                <label className="field-label">Target Date</label>
                <input
                  type="date"
                  className="glass-input"
                  value={draft.targetDate || '2027-12-31'}
                  onChange={(e) => setDraft({ ...draft, targetDate: e.target.value })}
                />
              </div>
              {(draft.widgetStyle === 'counter' || draft.widgetStyle === 'jar') && (
                <div>
                  <label className="field-label">Target Number</label>
                  <input
                    type="number"
                    className="glass-input"
                    value={draft.targetNumber || 10}
                    onChange={(e) => setDraft({ ...draft, targetNumber: Number(e.target.value) || 1 })}
                  />
                </div>
              )}
            </div>

            <div className="suggested-tasks-box">
              <div className="suggested-tasks-head">
                <strong>Suggested Tasks</strong>
                <span>Every checked task gets its own Detail Page with sub-tasks, notes & Flow Timer</span>
              </div>

              <div className="suggested-tasks-list">
                {draft.suggestedTasks.map((t) => (
                  <div key={t.id} className={`suggested-task-row ${t.selected ? 'selected' : ''}`}>
                    <button
                      type="button"
                      className={`mini-check ${t.selected ? 'checked' : ''}`}
                      onClick={() => toggleSuggestedTask(t.id)}
                      aria-label={t.selected ? 'Deselect task' : 'Select task'}
                    >
                      {t.selected && <Check size={13} />}
                    </button>
                    <div className="suggested-task-content">
                      <input
                        className="inline-task-input"
                        value={t.title}
                        onChange={(e) => renameSuggestedTask(t.id, e.target.value)}
                      />
                      {t.starterSubtasks.length > 0 && (
                        <div className="starter-subtasks-hint">
                          {t.starterSubtasks.length} starter sub-tasks included
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => removeSuggestedTask(t.id)}
                      aria-label="Remove task"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="add-custom-task-row">
                <input
                  className="glass-input"
                  placeholder="Add another task..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustomTask()}
                />
                <button type="button" className="btn btn-glass" onClick={addCustomTask}>
                  <Plus size={15} /> Add
                </button>
              </div>
            </div>

            <label className="pin-checkbox-row">
              <input
                type="checkbox"
                checked={pinnedToToday}
                onChange={(e) => setPinnedToToday(e.target.checked)}
              />
              <span>Pin this goal as an active widget on my <strong>Today</strong> dashboard</span>
            </label>

            <div className="modal-footer-actions">
              <button type="button" className="btn btn-glass" onClick={onClose}>
                Cancel
              </button>
              <button type="button" id="btn-confirm-create-goal" className="btn btn-primary" onClick={handleConfirm}>
                <Check size={16} /> Yes, Create Widget & Task Pages
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
