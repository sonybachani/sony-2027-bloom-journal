import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import type { CalendarEvent, GoalItem, InstagramIdea } from '../../core/types';
import { getTodayKey, uid } from '../../core/imageUtils';
import './calendar.css';

interface CalendarPageProps {
  events: CalendarEvent[];
  instagramIdeas: InstagramIdea[];
  goals: GoalItem[];
  onChangeEvents: (next: CalendarEvent[]) => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({
  events,
  instagramIdeas,
  goals,
  onChangeEvents,
}) => {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState(getTodayKey());
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('personal');

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthLabel = new Date(year, month, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const getItemsForDate = (dateKey: string) => {
    const manual = events.filter((e) => e.date === dateKey);
    const ig = instagramIdeas
      .filter((i) => i.scheduledDate === dateKey)
      .map((i) => ({ id: i.id, title: `📸 ${i.title}`, category: 'instagram' as const, readonly: true }));
    const goalDue = goals
      .filter((g) => g.targetDate === dateKey)
      .map((g) => ({ id: g.id, title: `${g.icon} Due: ${g.title}`, category: 'goal' as const, readonly: true }));
    return [
      ...manual.map((m) => ({ ...m, readonly: false })),
      ...ig,
      ...goalDue,
    ];
  };

  const addEvent = () => {
    if (!newTitle.trim()) return;
    onChangeEvents([
      ...events,
      { id: uid('ev'), date: selectedDate, title: newTitle.trim(), category: newCategory },
    ]);
    setNewTitle('');
  };

  const selectedItems = getItemsForDate(selectedDate);

  return (
    <div className="calendar-page">
      <section className="glass-panel">
        <div className="panel-header">
          <div>
            <h1 className="page-title">2027 Calendar</h1>
            <p className="page-subtitle">
              All personal plans, Instagram publish dates, and goal milestones in one unified month view.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => {
                if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1);
              }}
            >
              <ChevronLeft size={15} />
            </button>
            <strong style={{ minWidth: 130, textAlign: 'center' }}>{monthLabel}</strong>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => {
                if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1);
              }}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="cal-layout">
          <div>
            <div className="ig-cal-weekdays">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
            <div className="ig-cal-grid">
              {Array.from({ length: firstDay }).map((_, idx) => (
                <div key={`e-${idx}`} className="ig-cal-cell empty" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const items = getItemsForDate(key);
                return (
                  <button
                    key={key}
                    type="button"
                    className={`cal-day-btn ${key === selectedDate ? 'selected' : ''} ${key === getTodayKey() ? 'today' : ''}`}
                    onClick={() => setSelectedDate(key)}
                  >
                    <span className="ig-cal-daynum">{day}</span>
                    <div className="cal-dots-row">
                      {items.slice(0, 4).map((it) => (
                        <span key={it.id} className={`cal-dot cat--${it.category}`} />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="cal-day-drawer">
            <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 8 }}>
              Plans for {selectedDate}
            </h3>

            <div className="cal-day-items">
              {selectedItems.length === 0 && (
                <p className="empty-hint">Nothing scheduled yet. Add a plan below!</p>
              )}
              {selectedItems.map((it) => (
                <div key={it.id} className="cal-item-row">
                  <span className={`cal-dot cat--${it.category}`} />
                  <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500 }}>{it.title}</span>
                  {!it.readonly && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onChangeEvents(events.filter((e) => e.id !== it.id))}
                      aria-label="Delete plan"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="cal-add-box">
              <input
                className="glass-input"
                placeholder="Add plan for this day..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addEvent()}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <select
                  className="glass-select"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as CalendarEvent['category'])}
                >
                  <option value="personal">Personal</option>
                  <option value="study">Study</option>
                  <option value="instagram">Instagram</option>
                  <option value="goal">Goal</option>
                </select>
                <button type="button" className="btn btn-primary btn-sm" onClick={addEvent}>
                  <Plus size={14} /> Add
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
