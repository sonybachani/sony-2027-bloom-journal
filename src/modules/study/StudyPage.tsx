import React, { useState } from 'react';
import { Clock, Plus, Trash2, BookOpen } from 'lucide-react';
import type { StudySessionLog, StudyTopic, StudyTrack } from '../../core/types';
import { CARD_COLORS } from '../../core/themes';
import { uid } from '../../core/imageUtils';
import { FlowTimer } from './FlowTimer';
import './study.css';

interface StudyPageProps {
  tracks: StudyTrack[];
  logs: StudySessionLog[];
  flowBgId: string;
  customFlowBgDataUrl?: string;
  flowContext?: { goalId?: string; taskId?: string; trackId?: string; label?: string } | null;
  onChangeBg: (bgId: string, customDataUrl?: string) => void;
  onChangeTracks: (next: StudyTrack[]) => void;
  onCompleteSession: (payload: {
    minutes: number;
    trackId?: string;
    goalId?: string;
    taskId?: string;
    label: string;
  }) => void;
  onCelebrate: (message: string) => void;
}

const NEXT_STATUS: Record<StudyTopic['status'], StudyTopic['status']> = {
  not_started: 'learning',
  learning: 'needs_revision',
  needs_revision: 'mastered',
  mastered: 'not_started',
};

const STATUS_LABEL: Record<StudyTopic['status'], string> = {
  not_started: 'To Learn',
  learning: 'Learning',
  needs_revision: 'Revise',
  mastered: 'Mastered ✨',
};

export const StudyPage: React.FC<StudyPageProps> = ({
  tracks,
  logs,
  flowBgId,
  customFlowBgDataUrl,
  flowContext,
  onChangeBg,
  onChangeTracks,
  onCompleteSession,
  onCelebrate,
}) => {
  const [newTrackName, setNewTrackName] = useState('');
  const [newTrackHours, setNewTrackHours] = useState(25);
  const [topicDrafts, setTopicDrafts] = useState<Record<string, string>>({});

  const totalHours = Math.round((tracks.reduce((s, t) => s + t.loggedMinutes, 0) / 60) * 10) / 10;

  const addTrack = () => {
    if (!newTrackName.trim()) return;
    const colors: Array<StudyTrack['color']> = ['sky', 'mint', 'peach', 'lavender', 'blush', 'butter'];
    const created: StudyTrack = {
      id: uid('track'),
      name: newTrackName.trim(),
      icon: '📘',
      color: colors[tracks.length % colors.length],
      targetHours: Math.max(1, newTrackHours),
      loggedMinutes: 0,
      topics: [],
    };
    onChangeTracks([...tracks, created]);
    setNewTrackName('');
  };

  const cycleTopicStatus = (trackId: string, topicId: string) => {
    onChangeTracks(
      tracks.map((tr) => {
        if (tr.id !== trackId) return tr;
        return {
          ...tr,
          topics: tr.topics.map((top) => {
            if (top.id !== topicId) return top;
            const nextStatus = NEXT_STATUS[top.status];
            if (nextStatus === 'mastered') {
              onCelebrate(`Mastered: ${top.title}!`);
            }
            return { ...top, status: nextStatus };
          }),
        };
      })
    );
  };

  const addTopic = (trackId: string) => {
    const title = (topicDrafts[trackId] || '').trim();
    if (!title) return;
    onChangeTracks(
      tracks.map((tr) =>
        tr.id === trackId
          ? { ...tr, topics: [...tr.topics, { id: uid('top'), title, status: 'not_started' }] }
          : tr
      )
    );
    setTopicDrafts({ ...topicDrafts, [trackId]: '' });
  };

  return (
    <div className="study-page">
      <FlowTimer
        tracks={tracks}
        flowBgId={flowBgId}
        customFlowBgDataUrl={customFlowBgDataUrl}
        initialContext={flowContext}
        onChangeBg={onChangeBg}
        onCompleteSession={onCompleteSession}
      />

      {/* Skill Tracks Header */}
      <section className="glass-panel">
        <div className="panel-header">
          <div>
            <h1 className="page-title" style={{ fontSize: '1.85rem' }}>
              Data Analyst Self-Study Tracks
            </h1>
            <p className="page-subtitle">
              Click any topic pill to cycle through <strong>To Learn → Learning → Revise → Mastered ✨</strong>
            </p>
          </div>
          <div className="study-total-pill">
            <Clock size={16} />
            <span className="doto-num" style={{ fontSize: '1.3rem' }}>
              {totalHours}h
            </span>
            <span>logged in 2027</span>
          </div>
        </div>

        <div className="study-tracks-grid">
          {tracks.map((tr) => {
            const hrs = Math.round((tr.loggedMinutes / 60) * 10) / 10;
            const pct = Math.min(100, Math.round((hrs / Math.max(1, tr.targetHours)) * 100));
            const palette = CARD_COLORS[tr.color] || CARD_COLORS.sky;
            const mastered = tr.topics.filter((t) => t.status === 'mastered').length;

            return (
              <article
                key={tr.id}
                className="study-track-card"
                style={{ background: palette.bg, borderColor: palette.border }}
              >
                <div className="study-track-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="goal-emoji-badge">{tr.icon}</span>
                    <div>
                      <h2 className="serif-heading" style={{ fontSize: '1.15rem' }}>
                        {tr.name}
                      </h2>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                        {hrs}h / {tr.targetHours}h · {mastered}/{tr.topics.length} mastered
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-circle-btn"
                    onClick={() => onChangeTracks(tracks.filter((x) => x.id !== tr.id))}
                    aria-label={`Delete ${tr.name}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: palette.accent }} />
                </div>

                <div className="topics-list">
                  {tr.topics.map((top) => (
                    <div key={top.id} className="topic-row">
                      <span className="topic-title">{top.title}</span>
                      <button
                        type="button"
                        className={`topic-status-pill status--${top.status}`}
                        onClick={() => cycleTopicStatus(tr.id, top.id)}
                      >
                        {STATUS_LABEL[top.status]}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="quick-add-task-inline">
                  <input
                    className="inline-glass-input"
                    placeholder="+ Add study topic..."
                    value={topicDrafts[tr.id] || ''}
                    onChange={(e) => setTopicDrafts({ ...topicDrafts, [tr.id]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && addTopic(tr.id)}
                  />
                  <button
                    type="button"
                    className="icon-circle-btn"
                    onClick={() => addTopic(tr.id)}
                    aria-label="Add topic"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Add Custom Skill Track */}
        <div className="add-track-bar">
          <input
            className="glass-input"
            placeholder="Add new skill track (e.g. dbt, Snowflake, GenAI Agents)..."
            value={newTrackName}
            onChange={(e) => setNewTrackName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTrack()}
          />
          <input
            type="number"
            className="glass-input"
            style={{ width: 110 }}
            value={newTrackHours}
            onChange={(e) => setNewTrackHours(Number(e.target.value) || 10)}
            aria-label="Target hours"
          />
          <button type="button" className="btn btn-primary" onClick={addTrack}>
            <Plus size={15} /> Add Track
          </button>
        </div>
      </section>

      {/* Recent Study Log */}
      <section className="glass-panel">
        <div className="panel-header">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem' }}>
            <BookOpen size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Recent Self-Study Sessions
          </h3>
        </div>
        <div className="study-logs-list">
          {logs.slice(0, 8).map((log) => {
            const tr = tracks.find((t) => t.id === log.trackId);
            return (
              <div key={log.id} className="study-log-row">
                <div>
                  <strong>{log.label}</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                    {log.date} {tr ? `· ${tr.icon} ${tr.name}` : ''}
                  </div>
                </div>
                <span className="chip">{log.minutes} min</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
