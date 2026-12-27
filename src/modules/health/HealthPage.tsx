import React, { useState } from 'react';
import { Droplets, Footprints, Moon, Dumbbell, RotateCcw, Plus } from 'lucide-react';
import type { HealthDayLog } from '../../core/types';
import { getPastDateKey, getTodayKey, uid } from '../../core/imageUtils';
import './health.css';

interface HealthPageProps {
  healthLogs: Record<string, HealthDayLog>;
  onUpdateDay: (date: string, log: HealthDayLog) => void;
  onCelebrate: (message: string) => void;
}

const WORKOUT_TYPES = ['Walk', 'Gym', 'Pilates', 'Yoga', 'Run', 'Trek'];
const DURATIONS = [15, 30, 45, 60];

export const HealthPage: React.FC<HealthPageProps> = ({
  healthLogs,
  onUpdateDay,
  onCelebrate,
}) => {
  const today = getTodayKey();
  const dayLog: HealthDayLog = healthLogs[today] || {
    date: today,
    waterGlasses: 0,
    sleepHours: 7,
    steps: 0,
    workouts: [],
  };

  const [selectedWorkout, setSelectedWorkout] = useState('Gym');
  const [selectedMins, setSelectedMins] = useState(45);

  const update = (patch: Partial<HealthDayLog>) => {
    onUpdateDay(today, { ...dayLog, ...patch });
  };

  const tapWater = () => {
    const next = Math.min(10, dayLog.waterGlasses + 1);
    update({ waterGlasses: next });
    if (next === 8) onCelebrate('Hydration goal hit — 8/8 glasses! 💧');
  };

  const addSteps = (delta: number) => {
    const next = dayLog.steps + delta;
    update({ steps: next });
    if (dayLog.steps < 8000 && next >= 8000) {
      onCelebrate('8,000 steps crushed today! 👟');
    }
  };

  const logWorkout = () => {
    const nextWorkouts = [
      ...dayLog.workouts,
      { id: uid('wo'), type: selectedWorkout, minutes: selectedMins },
    ];
    update({ workouts: nextWorkouts });
    onCelebrate(`Workout logged: ${selectedWorkout} (${selectedMins}m)! 💪`);
  };

  // Last 7 days chart data
  const weekDays = [6, 5, 4, 3, 2, 1, 0].map((offset) => {
    const key = getPastDateKey(offset);
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const label = d.toLocaleDateString('en-IN', { weekday: 'narrow' });
    const entry = healthLogs[key];
    return {
      key,
      label,
      water: entry?.waterGlasses || 0,
      sleep: entry?.sleepHours || 0,
      workouts: entry?.workouts?.length || 0,
    };
  });

  const weeklyWorkouts = weekDays.reduce((s, d) => s + d.workouts, 0);
  const waterPct = Math.min(100, Math.round((dayLog.waterGlasses / 8) * 100));
  const stepsPct = Math.min(100, Math.round((dayLog.steps / 8000) * 100));

  return (
    <div className="health-page">
      <section className="glass-panel">
        <div className="panel-header" style={{ marginBottom: 0 }}>
          <div>
            <h1 className="page-title">Health &amp; Energy</h1>
            <p className="page-subtitle">Tap the glass to hydrate, log movement, and track weekly rhythm.</p>
          </div>
          <div className="study-total-pill">
            <Dumbbell size={15} />
            <span className="doto-num" style={{ fontSize: '1.25rem' }}>{weeklyWorkouts}/4</span>
            <span>workouts this week</span>
          </div>
        </div>
      </section>

      <div className="health-grid">
        {/* Interactive Tap-to-Fill Water Glass */}
        <article className="glass-panel-strong health-card">
          <div className="health-card-head">
            <span className="health-card-label"><Droplets size={15} /> Water</span>
            <span className="health-hint">tap the glass</span>
          </div>
          <div className="water-widget-body">
            <button
              type="button"
              className="water-glass-btn"
              onClick={tapWater}
              aria-label="Add one glass of water"
            >
              <div className="water-liquid" style={{ height: `${waterPct}%` }} />
              <span className="water-drop-icon">💧</span>
            </button>
            <div className="water-stats">
              <div className="doto-num" style={{ fontSize: '2.2rem', lineHeight: 1 }}>
                {dayLog.waterGlasses}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>of 8 glasses</div>
              <button
                type="button"
                className="btn btn-glass btn-sm"
                style={{ marginTop: 8 }}
                onClick={() => update({ waterGlasses: Math.max(0, dayLog.waterGlasses - 1) })}
              >
                Undo
              </button>
            </div>
          </div>
        </article>

        {/* Sleep Card */}
        <article className="glass-panel-strong health-card">
          <div className="health-card-head">
            <span className="health-card-label"><Moon size={15} /> Sleep</span>
            <span className="health-hint">goal 7.5h</span>
          </div>
          <div className="sleep-widget-body">
            <div className="doto-num" style={{ fontSize: '2.4rem', color: 'var(--accent)' }}>
              {dayLog.sleepHours}h
            </div>
            <input
              type="range"
              min={4}
              max={11}
              step={0.5}
              value={dayLog.sleepHours}
              onChange={(e) => update({ sleepHours: Number(e.target.value) })}
              className="sleep-slider"
            />
            <div className="sleep-scale">
              <span>4h</span>
              <span>7.5h ideal</span>
              <span>11h</span>
            </div>
          </div>
        </article>

        {/* This Week Sleep & Water Chart */}
        <article className="glass-panel-strong health-card">
          <div className="health-card-head">
            <span className="health-card-label">This Week</span>
            <span className="health-hint">sleep &amp; water</span>
          </div>
          <div className="week-bars">
            {weekDays.map((d) => (
              <div key={d.key} className="week-bar-col">
                <div className="week-bar-pair">
                  <div
                    className="week-bar sleep"
                    style={{ height: `${Math.min(100, (d.sleep / 10) * 100)}%` }}
                    title={`${d.sleep}h sleep`}
                  />
                  <div
                    className="week-bar water"
                    style={{ height: `${Math.min(100, (d.water / 8) * 100)}%` }}
                    title={`${d.water} glasses`}
                  />
                </div>
                <span className="week-day-lbl">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="week-legend">
            <span><i className="leg-dot sleep" /> Sleep</span>
            <span><i className="leg-dot water" /> Water</span>
          </div>
        </article>

        {/* Steps Counter */}
        <article className="glass-panel-strong health-card">
          <div className="health-card-head">
            <span className="health-card-label"><Footprints size={15} /> Steps</span>
            <span className="health-hint">goal 8,000</span>
          </div>
          <div className="steps-body">
            <div className="steps-ring" style={{ background: `conic-gradient(var(--accent) ${stepsPct}%, rgba(133,88,156,0.14) 0%)` }}>
              <div className="steps-ring-inner">
                <span className="doto-num" style={{ fontSize: '1.25rem' }}>
                  {dayLog.steps.toLocaleString('en-IN')}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--ink-secondary)' }}>of 8,000</span>
              </div>
            </div>
            <div className="steps-btns">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => addSteps(1000)}>
                +1,000
              </button>
              <button type="button" className="btn btn-glass btn-sm" onClick={() => addSteps(500)}>
                +500
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => update({ steps: 0 })}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>
        </article>

        {/* Workouts Logger */}
        <article className="glass-panel-strong health-card health-card--wide">
          <div className="health-card-head">
            <span className="health-card-label"><Dumbbell size={15} /> Log Workout</span>
            <span className="health-hint">{dayLog.workouts.length} logged today</span>
          </div>
          <div className="workout-chips">
            {WORKOUT_TYPES.map((w) => (
              <button
                key={w}
                type="button"
                className={`chip ${selectedWorkout === w ? 'ig-chip-active' : ''}`}
                onClick={() => setSelectedWorkout(w)}
              >
                {w}
              </button>
            ))}
          </div>
          <div className="workout-chips" style={{ marginTop: 8 }}>
            {DURATIONS.map((m) => (
              <button
                key={m}
                type="button"
                className={`chip ${selectedMins === m ? 'ig-chip-active' : ''}`}
                onClick={() => setSelectedMins(m)}
              >
                {m} min
              </button>
            ))}
            <button type="button" className="btn btn-primary btn-sm" onClick={logWorkout}>
              <Plus size={14} /> Log Workout
            </button>
          </div>

          {dayLog.workouts.length > 0 && (
            <div className="logged-workouts-row">
              {dayLog.workouts.map((wo) => (
                <span key={wo.id} className="chip">
                  ✅ {wo.type} · {wo.minutes}m
                </span>
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
