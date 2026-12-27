import React, { useState } from 'react';
import { CalendarDays, Film, Plus, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { IgFormat, IgStatus, InstagramIdea } from '../../core/types';
import { getTodayKey, uid } from '../../core/imageUtils';
import './instagram.css';

interface InstagramPageProps {
  ideas: InstagramIdea[];
  onChangeIdeas: (next: InstagramIdea[]) => void;
  onCelebrate: (message: string) => void;
}

const FORMATS: IgFormat[] = ['Reel', 'Carousel', 'Story', 'Single Post', 'Trial Reel'];
const STATUSES: IgStatus[] = ['Idea', 'Scripting', 'Filming', 'Editing', 'Ready', 'Posted'];

const FORMAT_COLORS: Record<IgFormat, string> = {
  Reel: '#e47c96',
  Carousel: '#7b68be',
  Story: '#e0985c',
  'Single Post': '#4ea382',
  'Trial Reel': '#5b8fd9',
};

export const InstagramPage: React.FC<InstagramPageProps> = ({
  ideas,
  onChangeIdeas,
  onCelebrate,
}) => {
  const [viewMode, setViewMode] = useState<'pipeline' | 'calendar'>('pipeline');
  const [statusFilter, setStatusFilter] = useState<'All' | IgStatus>('All');
  const [editing, setEditing] = useState<InstagramIdea | null>(null);

  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  const postedCount = ideas.filter((i) => i.status === 'Posted').length;
  const filteredIdeas =
    statusFilter === 'All' ? ideas : ideas.filter((i) => i.status === statusFilter);

  const openNewIdea = (prefillDate?: string) => {
    setEditing({
      id: uid('ig'),
      title: '',
      format: 'Reel',
      status: 'Idea',
      hook: '',
      script: '',
      shotList: '',
      scheduledDate: prefillDate || getTodayKey(),
    });
  };

  const saveIdea = () => {
    if (!editing || !editing.title.trim()) return;
    const exists = ideas.some((i) => i.id === editing.id);
    const prev = ideas.find((i) => i.id === editing.id);
    const becomingPosted = editing.status === 'Posted' && prev?.status !== 'Posted';
    const nextItem: InstagramIdea = {
      ...editing,
      postedDate: editing.status === 'Posted' ? editing.postedDate || getTodayKey() : editing.postedDate,
    };
    if (exists) {
      onChangeIdeas(ideas.map((i) => (i.id === nextItem.id ? nextItem : i)));
    } else {
      onChangeIdeas([nextItem, ...ideas]);
    }
    if (becomingPosted) {
      onCelebrate(`Instagram ${nextItem.format} Posted: ${nextItem.title}!`);
    }
    setEditing(null);
  };

  // Calendar grid helper
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="ig-page">
      <section className="glass-panel">
        <div className="panel-header">
          <div>
            <h1 className="page-title">Instagram Content Studio</h1>
            <p className="page-subtitle">
              Capture Reels &amp; Carousels, craft 3-second hooks, and maintain your visual IG Content Calendar.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="chip">
              <Film size={13} /> <strong>{postedCount}</strong> posted · {ideas.length} total
            </span>
            <button type="button" className="btn btn-primary" onClick={() => openNewIdea()}>
              <Plus size={15} /> New IG Idea
            </button>
          </div>
        </div>

        <div className="ig-toolbar">
          <div className="pill-tabs">
            <button
              type="button"
              className={`pill-tab ${viewMode === 'pipeline' ? 'active' : ''}`}
              onClick={() => setViewMode('pipeline')}
            >
              Idea Vault &amp; Pipeline
            </button>
            <button
              type="button"
              className={`pill-tab ${viewMode === 'calendar' ? 'active' : ''}`}
              onClick={() => setViewMode('calendar')}
            >
              <CalendarDays size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Content Calendar
            </button>
          </div>

          {viewMode === 'pipeline' && (
            <div className="ig-status-chips">
              {(['All', ...STATUSES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`chip ${statusFilter === st ? 'ig-chip-active' : ''}`}
                  onClick={() => setStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {viewMode === 'pipeline' ? (
        <div className="ig-cards-grid">
          {filteredIdeas.map((idea) => (
            <article
              key={idea.id}
              className="ig-card"
              onClick={() => setEditing(idea)}
              role="button"
              tabIndex={0}
            >
              <div className="ig-card-top">
                <span
                  className="ig-format-pill"
                  style={{ background: FORMAT_COLORS[idea.format] }}
                >
                  {idea.format}
                </span>
                <span className={`ig-status-badge status-ig--${idea.status.toLowerCase()}`}>
                  {idea.status}
                </span>
              </div>

              <h3 className="serif-heading ig-card-title">{idea.title}</h3>
              {idea.hook && (
                <p className="ig-hook-preview">
                  <strong>Hook:</strong> {idea.hook}
                </p>
              )}

              <div className="ig-card-footer">
                <span>{idea.scheduledDate ? `📅 ${idea.scheduledDate}` : 'Unscheduled'}</span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeIdeas(ideas.filter((x) => x.id !== idea.id));
                  }}
                  aria-label="Delete idea"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="glass-panel">
          <div className="panel-header">
            <h2 className="serif-heading" style={{ fontSize: '1.35rem' }}>
              {monthLabel}
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => {
                  if (calMonth === 0) {
                    setCalMonth(11);
                    setCalYear(calYear - 1);
                  } else setCalMonth(calMonth - 1);
                }}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => {
                  if (calMonth === 11) {
                    setCalMonth(0);
                    setCalYear(calYear + 1);
                  } else setCalMonth(calMonth + 1);
                }}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="ig-cal-weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="ig-cal-grid">
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} className="ig-cal-cell empty" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateKey = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayIdeas = ideas.filter((i) => i.scheduledDate === dateKey);
              return (
                <div
                  key={dateKey}
                  className={`ig-cal-cell ${dateKey === getTodayKey() ? 'today' : ''}`}
                  onClick={() => openNewIdea(dateKey)}
                >
                  <span className="ig-cal-daynum">{day}</span>
                  <div className="ig-cal-items">
                    {dayIdeas.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="ig-cal-pill"
                        style={{ background: FORMAT_COLORS[item.format] }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditing(item);
                        }}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Editor Modal */}
      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ marginBottom: 12 }}>
              <h2 className="serif-heading" style={{ fontSize: '1.4rem' }}>
                Instagram Content Card
              </h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label className="field-label">Title</label>
                <input
                  className="glass-input"
                  placeholder="e.g. 5 SQL patterns I use every week"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>

              <div className="draft-meta-grid">
                <div>
                  <label className="field-label">Format</label>
                  <select
                    className="glass-select"
                    value={editing.format}
                    onChange={(e) => setEditing({ ...editing, format: e.target.value as IgFormat })}
                  >
                    {FORMATS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">Pipeline Stage</label>
                  <select
                    className="glass-select"
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value as IgStatus })}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">Publish Date</label>
                  <input
                    type="date"
                    className="glass-input"
                    value={editing.scheduledDate || ''}
                    onChange={(e) => setEditing({ ...editing, scheduledDate: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="field-label">3-Second Hook</label>
                <input
                  className="glass-input"
                  placeholder="Opening line that stops the scroll..."
                  value={editing.hook}
                  onChange={(e) => setEditing({ ...editing, hook: e.target.value })}
                />
              </div>

              <div>
                <label className="field-label">Script / Carousel Slides</label>
                <textarea
                  className="glass-textarea"
                  value={editing.script}
                  onChange={(e) => setEditing({ ...editing, script: e.target.value })}
                />
              </div>

              <div>
                <label className="field-label">Shot List / B-Roll Notes</label>
                <input
                  className="glass-input"
                  placeholder="Desk overhead, iPhone screen recording, iced coffee..."
                  value={editing.shotList}
                  onChange={(e) => setEditing({ ...editing, shotList: e.target.value })}
                />
              </div>

              <div className="modal-footer-actions">
                <button type="button" className="btn btn-glass" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="button" className="btn btn-primary" onClick={saveIdea}>
                  Save Instagram Card
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
