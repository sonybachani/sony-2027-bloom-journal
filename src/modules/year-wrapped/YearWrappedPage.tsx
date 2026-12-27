import React from 'react';
import { Download, Sparkles, Award, BarChart3 } from 'lucide-react';
import type { JournalState, MoodLevel } from '../../core/types';
import { MOOD_META } from '../../core/themes';
import { computeGoalPercent } from '../goals/GoalsPage';
import { SonyBobblehead } from '../character/SonyBobblehead';
import { exportJournalAsMarkdown } from '../settings/backupUtils';
import './year-wrapped.css';

interface YearWrappedPageProps {
  state: JournalState;
}

export const YearWrappedPage: React.FC<YearWrappedPageProps> = ({ state }) => {
  const totalStudyMins = state.studyTracks.reduce((s, t) => s + t.loggedMinutes, 0);
  const totalStudyHours = Math.round((totalStudyMins / 60) * 10) / 10;
  const totalHabitTicks = state.habits.reduce((s, h) => s + h.completedDates.length, 0);
  const avgGoalPct =
    state.goals.length > 0
      ? Math.round(state.goals.reduce((s, g) => s + computeGoalPercent(g), 0) / state.goals.length)
      : 0;
  const igPosted = state.instagramIdeas.filter((i) => i.status === 'Posted').length;
  const totalSavedInr = state.savingsJars.reduce((s, j) => s + j.savedInr, 0);
  const totalWorkouts = Object.values(state.healthLogs).reduce(
    (s, d) => s + (d.workouts?.length || 0),
    0
  );

  // Mood distribution
  const moodCounts: Record<MoodLevel, number> = {
    radiant: 0,
    calm: 0,
    focused: 0,
    tired: 0,
    overwhelmed: 0,
  };
  Object.values(state.moodByDate).forEach((m) => {
    moodCounts[m] = (moodCounts[m] || 0) + 1;
  });
  const totalMoodDays = Object.values(moodCounts).reduce((a, b) => a + b, 0);
  const topMood = (Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    'radiant') as MoodLevel;

  const topTrack = [...state.studyTracks].sort((a, b) => b.loggedMinutes - a.loggedMinutes)[0];
  const maxTrackMins = Math.max(1, ...state.studyTracks.map((t) => t.loggedMinutes));

  return (
    <div className="wrapped-page">
      {/* Hero Banner with Celebrating Sony */}
      <section className="wrapped-hero">
        <div className="wrapped-hero-left">
          <span className="flow-badge">
            <Sparkles size={14} /> {state.profile.year} Year-in-Review
          </span>
          <h1 className="wrapped-title">
            Where {state.profile.name}&apos;s {state.profile.year} Went
          </h1>
          <p className="wrapped-sub">
            Your word was <em>{state.profile.wordForYear}</em>. Here is the live story of your habits,
            Data Analytics self-study, Instagram growth, savings, and reflections.
          </p>
          <button
            type="button"
            className="btn btn-glass"
            style={{ marginTop: 14 }}
            onClick={() => exportJournalAsMarkdown(state)}
          >
            <Download size={15} /> Download {state.profile.year} Wrapped (.md)
          </button>
        </div>

        <div className="wrapped-hero-character">
          <SonyBobblehead mode="climber" celebrating={true} size={108} />
        </div>
      </section>

      {/* Big Doto Headline Metrics */}
      <div className="wrapped-kpi-grid">
        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #e5f1ff, #cde1fa)' }}>
          <span className="kpi-label">Self-Study Logged</span>
          <span className="doto-num kpi-val">{totalStudyHours}h</span>
          <span className="kpi-sub">Top track: {topTrack?.name || '—'}</span>
        </div>

        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #fce4ec, #f7c7d8)' }}>
          <span className="kpi-label">Instagram Published</span>
          <span className="doto-num kpi-val">{igPosted}</span>
          <span className="kpi-sub">{state.instagramIdeas.length} total ideas banked</span>
        </div>

        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #efe7ff, #d9c8f7)' }}>
          <span className="kpi-label">2027 Goals Progress</span>
          <span className="doto-num kpi-val">{avgGoalPct}%</span>
          <span className="kpi-sub">{state.goals.length} active 2027 goals</span>
        </div>

        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #dff6ea, #bcead2)' }}>
          <span className="kpi-label">Total Saved</span>
          <span className="doto-num kpi-val">₹{Math.round(totalSavedInr / 1000)}k</span>
          <span className="kpi-sub">₹{totalSavedInr.toLocaleString('en-IN')} in jars</span>
        </div>

        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #fff1dc, #fbd9b0)' }}>
          <span className="kpi-label">Habit Ticks</span>
          <span className="doto-num kpi-val">{totalHabitTicks}</span>
          <span className="kpi-sub">{totalWorkouts} workouts · {state.journalEntries.length} notes</span>
        </div>

        <div className="wrapped-kpi-card" style={{ background: 'linear-gradient(145deg, #f8e5f5, #e6c6ea)' }}>
          <span className="kpi-label">Signature Mood</span>
          <span className="kpi-val-emoji">{MOOD_META[topMood].emoji} {MOOD_META[topMood].label}</span>
          <span className="kpi-sub">{totalMoodDays} days checked in</span>
        </div>
      </div>

      {/* Where Study Time Went + Mood Distribution */}
      <div className="wrapped-charts-grid">
        <section className="glass-panel">
          <div className="panel-header">
            <h2 className="serif-heading" style={{ fontSize: '1.3rem' }}>
              <BarChart3 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Where Your Study Hours Went
            </h2>
          </div>
          <div className="wrapped-bars-stack">
            {state.studyTracks.map((tr) => {
              const hrs = Math.round((tr.loggedMinutes / 60) * 10) / 10;
              const widthPct = Math.round((tr.loggedMinutes / maxTrackMins) * 100);
              return (
                <div key={tr.id} className="wrapped-bar-item">
                  <div className="wrapped-bar-head">
                    <span>{tr.icon} <strong>{tr.name}</strong></span>
                    <span className="doto-num">{hrs}h</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${Math.max(4, widthPct)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="glass-panel">
          <div className="panel-header">
            <h2 className="serif-heading" style={{ fontSize: '1.3rem' }}>
              <Award size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Emotional Landscape ({totalMoodDays} days)
            </h2>
          </div>
          <div className="wrapped-bars-stack">
            {(Object.keys(MOOD_META) as MoodLevel[]).map((m) => {
              const count = moodCounts[m];
              const pct = totalMoodDays > 0 ? Math.round((count / totalMoodDays) * 100) : 0;
              return (
                <div key={m} className="wrapped-bar-item">
                  <div className="wrapped-bar-head">
                    <span>{MOOD_META[m].emoji} {MOOD_META[m].label}</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{pct}% ({count}d)</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: MOOD_META[m].color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
