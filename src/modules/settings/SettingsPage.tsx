import React, { useRef, useState } from 'react';
import {
  Download,
  FileText,
  Upload,
  KeyRound,
  Palette,
  Sparkles,
  Share2,
  Check,
  HardDrive,
} from 'lucide-react';
import type { JournalState, ThemeId, UserProfile } from '../../core/types';
import { THEMES } from '../../core/themes';
import { estimateStorageKb } from '../../core/storage';
import {
  exportJournalAsJson,
  exportJournalAsMarkdown,
  parseImportedJsonBackup,
} from './backupUtils';
import './settings.css';

interface SettingsPageProps {
  state: JournalState;
  isDemo: boolean;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onRestoreState: (restored: JournalState) => void;
  onToggleDemoMode: (nextDemo: boolean) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  state,
  isDemo,
  onUpdateProfile,
  onRestoreState,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [copiedDemo, setCopiedDemo] = useState(false);

  const storageKb = estimateStorageKb(isDemo);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const restored = await parseImportedJsonBackup(file);
      onRestoreState(restored);
      setStatusMsg('Backup restored cleanly! ✨');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Failed to import backup.');
    }
  };

  return (
    <div className="settings-page">
      <section className="glass-panel">
        <h1 className="page-title">Settings, Themes &amp; Backup</h1>
        <p className="page-subtitle">
          Customize your aesthetic, plug in an optional free Gemini key, and export/restore your journal anytime.
        </p>
      </section>

      {/* Mandatory 1-Click Backup & Data Ownership */}
      <section className="glass-panel-strong backup-highlight-panel">
        <div className="panel-header">
          <div>
            <h2 className="serif-heading" style={{ fontSize: '1.35rem' }}>
              1-Click Backup &amp; Data Ownership
            </h2>
            <p className="page-subtitle" style={{ marginTop: 4 }}>
              Your data lives 100% locally in your browser/iPhone—export anytime to iCloud, Files, Notion, or Obsidian.
            </p>
          </div>
          <span className="chip">
            <HardDrive size={13} /> Storage used: <strong>{storageKb} KB</strong>
          </span>
        </div>

        <div className="backup-btn-row">
          <button
            type="button"
            id="btn-export-json"
            className="btn btn-primary"
            onClick={() => {
              exportJournalAsJson(state);
              setStatusMsg('JSON backup downloaded!');
            }}
          >
            <Download size={15} /> Export Full Backup (.json)
          </button>

          <button
            type="button"
            id="btn-export-md"
            className="btn btn-glass"
            onClick={() => {
              exportJournalAsMarkdown(state);
              setStatusMsg('Readable Markdown journal downloaded!');
            }}
          >
            <FileText size={15} /> Export Readable Journal (.md)
          </button>

          <button
            type="button"
            className="btn btn-glass"
            onClick={() => fileRef.current?.click()}
          >
            <Upload size={15} /> Import / Restore (.json)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleImport}
          />
        </div>
        {statusMsg && <p className="backup-status-msg">{statusMsg}</p>}
      </section>

      {/* Profile + Theme Switcher */}
      <div className="settings-grid">
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 12 }}>
            Personal Identity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label className="field-label">Your Name</label>
              <input
                className="glass-input"
                value={state.profile.name}
                onChange={(e) => onUpdateProfile({ name: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label">Word for 2027</label>
              <input
                className="glass-input"
                value={state.profile.wordForYear}
                onChange={(e) => onUpdateProfile({ wordForYear: e.target.value })}
              />
            </div>
          </div>
        </section>

        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 12 }}>
            <Palette size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Color Theme
          </h3>
          <div className="theme-swatches-grid">
            {THEMES.map((th) => (
              <button
                key={th.id}
                type="button"
                className={`theme-swatch-card ${state.profile.theme === th.id ? 'active' : ''}`}
                onClick={() => onUpdateProfile({ theme: th.id as ThemeId })}
              >
                <div className="theme-dots-triple">
                  {th.preview.map((c) => (
                    <span key={c} style={{ background: c }} />
                  ))}
                </div>
                <span>{th.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Optional Free Gemini API Key */}
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 8 }}>
            <KeyRound size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Optional Free Gemini API Key
          </h3>
          <p className="page-subtitle" style={{ marginBottom: 10 }}>
            The app works <strong>100% free without any key</strong>. Optionally paste a free Gemini API key from Google AI Studio to unlock AI-enhanced task breakdowns in the Goal Creator. Stored only on your device.
          </p>
          <input
            type="password"
            className="glass-input"
            placeholder="AIza... (optional)"
            value={state.profile.geminiApiKey || ''}
            onChange={(e) => onUpdateProfile({ geminiApiKey: e.target.value.trim() })}
          />
        </section>

        {/* Portfolio Showcase Sharing */}
        <section className="glass-panel">
          <h3 className="serif-heading" style={{ fontSize: '1.25rem', marginBottom: 8 }}>
            <Sparkles size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Portfolio Showcase &amp; Source Code
          </h3>
          <p className="page-subtitle" style={{ marginBottom: 12 }}>
            This live app opens directly in interactive Portfolio Showcase mode—all visitor interactions stay strictly in their browser.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.origin).catch(() => {});
                setCopiedDemo(true);
                setTimeout(() => setCopiedDemo(false), 2000);
              }}
            >
              {copiedDemo ? <Check size={14} /> : <Share2 size={14} />}
              {copiedDemo ? 'Copied Live URL!' : 'Copy Portfolio URL'}
            </button>
            <a
              href="https://github.com/sonybachani/sony-2027-bloom-journal"
              target="_blank"
              rel="noreferrer"
              className="btn btn-glass btn-sm"
              style={{ textDecoration: 'none' }}
            >
              View GitHub Repo
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
