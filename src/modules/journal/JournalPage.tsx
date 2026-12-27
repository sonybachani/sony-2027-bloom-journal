import React, { useState } from 'react';
import { BookHeart, Plus, Search, Sparkles, Trash2 } from 'lucide-react';
import type { JournalEntry, MoodLevel } from '../../core/types';
import { MOOD_META } from '../../core/themes';
import { getTodayKey, uid } from '../../core/imageUtils';
import './journal.css';

interface JournalPageProps {
  year: number;
  entries: JournalEntry[];
  moodByDate: Record<string, MoodLevel>;
  onChangeEntries: (next: JournalEntry[]) => void;
  onSetMoodForDate: (date: string, mood: MoodLevel) => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const JournalPage: React.FC<JournalPageProps> = ({
  year,
  entries,
  moodByDate,
  onChangeEntries,
  onSetMoodForDate,
}) => {
  const [search, setSearch] = useState('');
  const [draftText, setDraftText] = useState('');
  const [draftTags, setDraftTags] = useState('');
  const [draftMood, setDraftMood] = useState<MoodLevel>('calm');
  const [selectedDotDate, setSelectedDotDate] = useState<string | null>(null);

  const addEntry = (isReset = false) => {
    const content = isReset
      ? draftText.trim() ||
        'Monthly Reset:\n• 3 wins I am proud of:\n• Where my energy went:\n• Top 2 priorities for next month:'
      : draftText.trim();
    if (!content) return;
    const today = getTodayKey();
    const tags = draftTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (isReset && !tags.includes('monthly-reset')) tags.push('monthly-reset');

    onChangeEntries([
      {
        id: uid('j'),
        date: today,
        mood: draftMood,
        text: content,
        tags,
        isMonthlyReset: isReset,
        monthKey: today.slice(0, 7),
      },
      ...entries,
    ]);
    onSetMoodForDate(today, draftMood);
    setDraftText('');
    setDraftTags('');
  };

  const filtered = entries.filter((e) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return e.text.toLowerCase().includes(q) || e.tags.some((t) => t.toLowerCase().includes(q));
  });

  // Build 365 days of 2027 (plus map recent days onto their month/day slot so Year in Dots looks alive!)
  const dotYear = year || 2027;
  const moodByMonthDay: Record<string, MoodLevel> = {};
  Object.entries(moodByDate).forEach(([k, m]) => {
    moodByMonthDay[k.slice(5)] = m; // MM-DD
  });

  return (
    <div className="journal-page">
      {/* Year in Dots Panel */}
      <section className="glass-panel">
        <div className="panel-header">
          <div>
            <h1 className="page-title">{dotYear} Year in Dots &amp; Journal</h1>
            <p className="page-subtitle">
              One dot for every day of {dotYear}. Tap any dot to log or update its mood color.
            </p>
          </div>
          <div className="mood-legend-row">
            {(Object.keys(MOOD_META) as MoodLevel[]).map((m) => (
              <span key={m} className="chip">
                <i className="legend-dot" style={{ background: MOOD_META[m].color }} />
                {MOOD_META[m].label}
              </span>
            ))}
          </div>
        </div>

        <div className="year-dots-grid">
          {MONTHS.map((mName, mIdx) => {
            const days = new Date(dotYear, mIdx + 1, 0).getDate();
            return (
              <div key={mName} className="year-month-row">
                <span className="year-month-label">{mName}</span>
                <div className="year-month-dots">
                  {Array.from({ length: days }).map((_, dIdx) => {
                    const mm = String(mIdx + 1).padStart(2, '0');
                    const dd = String(dIdx + 1).padStart(2, '0');
                    const fullKey = `${dotYear}-${mm}-${dd}`;
                    const mood = moodByDate[fullKey] || moodByMonthDay[`${mm}-${dd}`];
                    return (
                      <button
                        key={fullKey}
                        type="button"
                        className={`year-dot-btn ${selectedDotDate === fullKey ? 'selected' : ''}`}
                        style={mood ? { background: MOOD_META[mood].color } : undefined}
                        title={`${fullKey}${mood ? ` · ${MOOD_META[mood].label}` : ''}`}
                        onClick={() => setSelectedDotDate(fullKey)}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {selectedDotDate && (
          <div className="dot-mood-bar">
            <span>Set mood for <strong>{selectedDotDate}</strong>:</span>
            <div className="mood-picker-row">
              {(Object.keys(MOOD_META) as MoodLevel[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className="mood-pill"
                  onClick={() => {
                    onSetMoodForDate(selectedDotDate, m);
                    setSelectedDotDate(null);
                  }}
                >
                  {MOOD_META[m].emoji} {MOOD_META[m].label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* New Reflection + Monthly Reset */}
      <section className="glass-panel">
        <div className="panel-header">
          <h2 className="serif-heading" style={{ fontSize: '1.35rem' }}>
            <BookHeart size={17} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            New Reflection
          </h2>
          <button
            type="button"
            className="btn btn-glass btn-sm"
            onClick={() =>
              setDraftText(
                'Monthly Reset:\n• 3 wins I am proud of:\n• What drained vs energized me:\n• Top 2 goals for next month:'
              )
            }
          >
            <Sparkles size={13} /> Load Monthly Reset Prompt
          </button>
        </div>

        <textarea
          className="glass-textarea"
          style={{ minHeight: 105 }}
          placeholder="Write freely about your day, career thoughts, gratitude, or lessons learned..."
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
        />

        <div className="journal-composer-footer">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
            <select
              className="glass-select"
              style={{ width: 145 }}
              value={draftMood}
              onChange={(e) => setDraftMood(e.target.value as MoodLevel)}
            >
              {(Object.keys(MOOD_META) as MoodLevel[]).map((m) => (
                <option key={m} value={m}>
                  {MOOD_META[m].emoji} {MOOD_META[m].label}
                </option>
              ))}
            </select>
            <input
              className="glass-input"
              style={{ flex: 1, minWidth: 160 }}
              placeholder="Tags (comma-separated, e.g. study, wins, gratitude)"
              value={draftTags}
              onChange={(e) => setDraftTags(e.target.value)}
            />
          </div>
          <button type="button" className="btn btn-primary" onClick={() => addEntry(false)}>
            <Plus size={15} /> Save Entry
          </button>
        </div>
      </section>

      {/* Searchable Archive */}
      <section className="glass-panel">
        <div className="panel-header">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem' }}>
            Journal Archive ({filtered.length})
          </h3>
          <div className="journal-search-wrap">
            <Search size={14} />
            <input
              className="inline-search-input"
              placeholder="Search notes or tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="journal-entries-list">
          {filtered.map((entry) => (
            <article key={entry.id} className="journal-entry-card">
              <div className="journal-entry-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong>{entry.date}</strong>
                  {entry.mood && (
                    <span className="chip" style={{ background: MOOD_META[entry.mood].bg }}>
                      {MOOD_META[entry.mood].emoji} {MOOD_META[entry.mood].label}
                    </span>
                  )}
                  {entry.tags.map((t) => (
                    <span key={t} className="chip">#{t}</span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onChangeEntries(entries.filter((x) => x.id !== entry.id))}
                  aria-label="Delete entry"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <p className="journal-entry-body">{entry.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
