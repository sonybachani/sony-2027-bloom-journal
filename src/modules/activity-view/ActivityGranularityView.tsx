import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Clock,
  Dumbbell,
  Camera,
  Sparkles,
  BookHeart,
  Calendar,
} from 'lucide-react';
import type { JournalState } from '../../core/types';
import { MOOD_META } from '../../core/themes';
import { MILESTONE_ROADMAP_2027 } from '../../core/defaultData';
import './activity-view.css';

interface ActivityGranularityViewProps {
  granularity: 'weekly' | 'monthly';
  state: JournalState;
}

function formatDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getMondayOfWeek(offsetWeeks: number): Date {
  const now = new Date();
  const day = now.getDay();
  const diffToMon = (day === 0 ? -6 : 1) - day;
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon + offsetWeeks * 7);
  return mon;
}

export const ActivityGranularityView: React.FC<ActivityGranularityViewProps> = ({
  granularity,
  state,
}) => {
  const [weekOffset, setWeekOffset] = useState(0);
  const now = new Date();
  const [monthCursor, setMonthCursor] = useState<{ year: number; month: number }>({
    year: now.getFullYear(),
    month: now.getMonth(),
  });

  if (granularity === 'weekly') {
    const monday = getMondayOfWeek(weekOffset);
    const weekDates = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      return {
        date: d,
        key: formatDateKey(d),
        shortDay: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        dayNum: d.getDate(),
      };
    });
    const weekKeySet = new Set(weekDates.map((w) => w.key));
    const rangeLabel = `${weekDates[0].date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    })} – ${weekDates[6].date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })}`;

    const totalPossibleTicks = state.habits.length * 7;
    const totalHabitTicks = state.habits.reduce(
      (sum, h) => sum + h.completedDates.filter((d) => weekKeySet.has(d)).length,
      0
    );
    const habitPct = totalPossibleTicks > 0 ? Math.round((totalHabitTicks / totalPossibleTicks) * 100) : 0;

    const weekStudyLogs = state.studyLogs.filter((l) => weekKeySet.has(l.date));
    const weekStudyMins = weekStudyLogs.reduce((s, l) => s + l.minutes, 0);

    const weekWorkouts = weekDates.reduce(
      (s, w) => s + (state.healthLogs[w.key]?.workouts?.length || 0),
      0
    );
    const weekIgItems = state.instagramIdeas.filter(
      (ig) => (ig.scheduledDate && weekKeySet.has(ig.scheduledDate)) || (ig.postedDate && weekKeySet.has(ig.postedDate))
    );
    const weekJournalCount = state.journalEntries.filter((e) => weekKeySet.has(e.date)).length;

    return (
      <div className="granularity-stage">
        {/* Week Navigator Header */}
        <section className="glass-panel-strong">
          <div className="panel-header" style={{ marginBottom: 14 }}>
            <div>
              <h2 className="serif-heading" style={{ fontSize: '1.5rem' }}>
                Weekly Activity View
              </h2>
              <p className="page-subtitle" style={{ marginTop: 3 }}>
                {rangeLabel} · Review your 7-day execution rhythm (Sunday Review ready).
              </p>
            </div>
            <div className="gran-nav-controls">
              <button type="button" className="icon-circle-btn" onClick={() => setWeekOffset((w) => w - 1)} aria-label="Previous week">
                <ChevronLeft size={15} />
              </button>
              <button type="button" className="btn btn-glass btn-sm" onClick={() => setWeekOffset(0)}>
                This Week
              </button>
              <button type="button" className="icon-circle-btn" onClick={() => setWeekOffset((w) => w + 1)} aria-label="Next week">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="gran-kpi-strip">
            <div className="gran-kpi-box">
              <Flame size={15} color="#d9704a" />
              <div>
                <div className="doto-num gran-kpi-val">{habitPct}%</div>
                <div className="gran-kpi-lbl">{totalHabitTicks}/{totalPossibleTicks} habit ticks</div>
              </div>
            </div>
            <div className="gran-kpi-box">
              <Clock size={15} color="#4d79c7" />
              <div>
                <div className="doto-num gran-kpi-val">{weekStudyMins}m</div>
                <div className="gran-kpi-lbl">{weekStudyLogs.length} study sessions</div>
              </div>
            </div>
            <div className="gran-kpi-box">
              <Dumbbell size={15} color="#3a8a64" />
              <div>
                <div className="doto-num gran-kpi-val">{weekWorkouts}</div>
                <div className="gran-kpi-lbl">workouts logged</div>
              </div>
            </div>
            <div className="gran-kpi-box">
              <Camera size={15} color="#c95b80" />
              <div>
                <div className="doto-num gran-kpi-val">{weekIgItems.length}</div>
                <div className="gran-kpi-lbl">IG items this week</div>
              </div>
            </div>
            <div className="gran-kpi-box">
              <BookHeart size={15} color="#85589c" />
              <div>
                <div className="doto-num gran-kpi-val">{weekJournalCount}</div>
                <div className="gran-kpi-lbl">journal notes</div>
              </div>
            </div>
          </div>
        </section>

        {/* 7-Day Habit Consistency Matrix */}
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 12 }}>
            7-Day Habit Consistency Matrix
          </h3>
          <div className="weekly-matrix-wrap">
            <table className="weekly-matrix">
              <thead>
                <tr>
                  <th>2027 Non-Negotiable</th>
                  {weekDates.map((w) => (
                    <th key={w.key}>
                      <div>{w.shortDay}</div>
                      <div className="matrix-daynum">{w.dayNum}</div>
                    </th>
                  ))}
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {state.habits.map((h) => {
                  const hits = weekDates.filter((w) => h.completedDates.includes(w.key)).length;
                  const pct = Math.round((hits / 7) * 100);
                  return (
                    <tr key={h.id}>
                      <td className="matrix-habit-name">
                        <span>{h.icon}</span> {h.title}
                      </td>
                      {weekDates.map((w) => {
                        const done = h.completedDates.includes(w.key);
                        return (
                          <td key={w.key} style={{ textAlign: 'center' }}>
                            <span className={`matrix-dot ${done ? 'done' : ''}`} />
                          </td>
                        );
                      })}
                      <td className="doto-num" style={{ textAlign: 'right', color: 'var(--accent)' }}>
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Weekly Mood Ribbon + Study & Content Highlights */}
        <div className="gran-two-col">
          <section className="glass-panel">
            <h3 className="serif-heading" style={{ fontSize: '1.2rem', marginBottom: 10 }}>
              7-Day Mood Trail
            </h3>
            <div className="week-mood-strip">
              {weekDates.map((w) => {
                const m = state.moodByDate[w.key];
                return (
                  <div key={w.key} className="week-mood-cell">
                    <span className="week-mood-day">{w.shortDay}</span>
                    <span
                      className="week-mood-orb"
                      style={m ? { background: MOOD_META[m].bg, borderColor: MOOD_META[m].color } : undefined}
                    >
                      {m ? MOOD_META[m].emoji : '·'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="glass-panel">
            <h3 className="serif-heading" style={{ fontSize: '1.2rem', marginBottom: 10 }}>
              This Week&apos;s Study &amp; IG Activity
            </h3>
            {weekStudyLogs.length === 0 && weekIgItems.length === 0 ? (
              <p className="empty-hint">No study sessions or IG posts logged for this week yet.</p>
            ) : (
              <div className="gran-activity-list">
                {weekStudyLogs.map((l) => (
                  <div key={l.id} className="gran-activity-row">
                    <span>📊 {l.label}</span>
                    <span className="chip">{l.minutes}m · {l.date.slice(5)}</span>
                  </div>
                ))}
                {weekIgItems.map((ig) => (
                  <div key={ig.id} className="gran-activity-row">
                    <span>📸 {ig.title}</span>
                    <span className="chip">{ig.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // MONTHLY GRANULARITY VIEW
  const { year, month } = monthCursor;
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 1).getDay();
  const monthTitle = new Date(year, month, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const roadmap = MILESTONE_ROADMAP_2027.find((r) => r.months.includes(month));

  const monthHabitTicks = state.habits.reduce(
    (s, h) => s + h.completedDates.filter((d) => d.startsWith(monthPrefix)).length,
    0
  );
  const monthStudyMins = state.studyLogs
    .filter((l) => l.date.startsWith(monthPrefix))
    .reduce((s, l) => s + l.minutes, 0);
  const monthWorkouts = Object.entries(state.healthLogs)
    .filter(([k]) => k.startsWith(monthPrefix))
    .reduce((s, [, v]) => s + (v.workouts?.length || 0), 0);
  const monthIg = state.instagramIdeas.filter(
    (i) => i.scheduledDate?.startsWith(monthPrefix) || i.postedDate?.startsWith(monthPrefix)
  );
  const monthJournal = state.journalEntries.filter((e) => e.date.startsWith(monthPrefix));
  const monthGoalsDue = state.goals.filter((g) => g.targetDate?.startsWith(monthPrefix));

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setMonthCursor({ year: next.getFullYear(), month: next.getMonth() });
  };

  return (
    <div className="granularity-stage">
      {/* Month Navigator & Summary */}
      <section className="glass-panel-strong">
        <div className="panel-header" style={{ marginBottom: 14 }}>
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.5rem' }}>
              Monthly Activity View · {monthTitle}
            </h2>
            <p className="page-subtitle" style={{ marginTop: 3 }}>
              Zoom out to see your full month of habits, study hours, workouts, and 2027 milestones.
            </p>
          </div>
          <div className="gran-nav-controls">
            <button type="button" className="icon-circle-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => setMonthCursor({ year: 2027, month: 0 })}
            >
              Jan 2027
            </button>
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => setMonthCursor({ year: now.getFullYear(), month: now.getMonth() })}
            >
              Current
            </button>
            <button type="button" className="icon-circle-btn" onClick={() => shiftMonth(1)} aria-label="Next month">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="gran-kpi-strip">
          <div className="gran-kpi-box">
            <Flame size={15} color="#d9704a" />
            <div>
              <div className="doto-num gran-kpi-val">{monthHabitTicks}</div>
              <div className="gran-kpi-lbl">habit ticks</div>
            </div>
          </div>
          <div className="gran-kpi-box">
            <Clock size={15} color="#4d79c7" />
            <div>
              <div className="doto-num gran-kpi-val">{Math.round((monthStudyMins / 60) * 10) / 10}h</div>
              <div className="gran-kpi-lbl">self-study logged</div>
            </div>
          </div>
          <div className="gran-kpi-box">
            <Dumbbell size={15} color="#3a8a64" />
            <div>
              <div className="doto-num gran-kpi-val">{monthWorkouts}</div>
              <div className="gran-kpi-lbl">workouts</div>
            </div>
          </div>
          <div className="gran-kpi-box">
            <Camera size={15} color="#c95b80" />
            <div>
              <div className="doto-num gran-kpi-val">{monthIg.length}</div>
              <div className="gran-kpi-lbl">IG pieces</div>
            </div>
          </div>
          <div className="gran-kpi-box">
            <BookHeart size={15} color="#85589c" />
            <div>
              <div className="doto-num gran-kpi-val">{monthJournal.length}</div>
              <div className="gran-kpi-lbl">journal notes</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2027 Milestone Roadmap Banner for this Month */}
      {roadmap && (
        <section className="glass-panel roadmap-month-card">
          <div className="roadmap-month-head">
            <Sparkles size={16} color="var(--accent)" />
            <h3 className="serif-heading" style={{ fontSize: '1.22rem' }}>
              2027 Milestone Focus · {roadmap.label} — {roadmap.title}
            </h3>
          </div>
          <ul className="roadmap-bullet-list">
            {roadmap.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Monthly Activity Heatmap Grid */}
      <div className="gran-two-col">
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.2rem', marginBottom: 10 }}>
            <Calendar size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Monthly Activity Heatmap
          </h3>
          <div className="month-hm-weekdays">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i}>{d}</div>
            ))}
          </div>
          <div className="month-hm-grid">
            {Array.from({ length: firstDow }).map((_, i) => (
              <div key={`pad-${i}`} className="month-hm-cell empty" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateKey = `${monthPrefix}-${String(day).padStart(2, '0')}`;
              const habitsHit = state.habits.filter((h) => h.completedDates.includes(dateKey)).length;
              const studyHit = state.studyLogs.some((l) => l.date === dateKey) ? 1 : 0;
              const workoutHit = (state.healthLogs[dateKey]?.workouts?.length || 0) > 0 ? 1 : 0;
              const score = habitsHit + studyHit * 2 + workoutHit * 2;
              const intensity = score === 0 ? 0 : score <= 2 ? 1 : score <= 5 ? 2 : 3;
              const mood = state.moodByDate[dateKey];

              return (
                <div
                  key={dateKey}
                  className={`month-hm-cell level-${intensity}`}
                  title={`${dateKey}: ${habitsHit} habits${studyHit ? ' · study' : ''}${workoutHit ? ' · workout' : ''}`}
                >
                  <span>{day}</span>
                  {mood && (
                    <i
                      className="month-hm-mood-dot"
                      style={{ background: MOOD_META[mood].color }}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="month-hm-legend">
            <span>Less</span>
            <i className="hm-swatch level-0" />
            <i className="hm-swatch level-1" />
            <i className="hm-swatch level-2" />
            <i className="hm-swatch level-3" />
            <span>More active</span>
          </div>
        </section>

        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.2rem', marginBottom: 10 }}>
            Month Highlights &amp; Deadlines
          </h3>
          <div className="gran-activity-list">
            {monthGoalsDue.map((g) => (
              <div key={g.id} className="gran-activity-row">
                <span>{g.icon} Target: {g.title}</span>
                <span className="chip">{g.targetDate}</span>
              </div>
            ))}
            {monthIg.map((ig) => (
              <div key={ig.id} className="gran-activity-row">
                <span>📸 {ig.title}</span>
                <span className="chip">{ig.format} · {ig.status}</span>
              </div>
            ))}
            {monthJournal.slice(0, 4).map((j) => (
              <div key={j.id} className="gran-activity-row">
                <span>✍️ {j.text.slice(0, 62)}{j.text.length > 62 ? '…' : ''}</span>
                <span className="chip">{j.date.slice(5)}</span>
              </div>
            ))}
            {monthGoalsDue.length === 0 && monthIg.length === 0 && monthJournal.length === 0 && (
              <p className="empty-hint">No specific entries logged for {monthTitle} yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
