import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ImagePlus,
  Sparkles,
  Palette,
} from 'lucide-react';
import { FLOW_BACKGROUNDS } from '../../core/themes';
import type { StudyTrack } from '../../core/types';
import { compressImageFile } from '../../core/imageUtils';
import { SonyBobblehead } from '../character/SonyBobblehead';

interface FlowTimerProps {
  tracks: StudyTrack[];
  flowBgId: string;
  customFlowBgDataUrl?: string;
  initialContext?: { goalId?: string; taskId?: string; trackId?: string; label?: string } | null;
  onChangeBg: (bgId: string, customDataUrl?: string) => void;
  onCompleteSession: (payload: {
    minutes: number;
    trackId?: string;
    goalId?: string;
    taskId?: string;
    label: string;
  }) => void;
}

const PRESETS = [
  { label: '15m Sprint', mins: 15 },
  { label: '25m Pomodoro', mins: 25 },
  { label: '50m Deep Flow', mins: 50 },
];

export const FlowTimer: React.FC<FlowTimerProps> = ({
  tracks,
  flowBgId,
  customFlowBgDataUrl,
  initialContext,
  onChangeBg,
  onCompleteSession,
}) => {
  const [durationMins, setDurationMins] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [justFinished, setJustFinished] = useState(false);
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    initialContext?.trackId || tracks[0]?.id || ''
  );
  const [sessionLabel, setSessionLabel] = useState(
    initialContext?.label || 'Self-study focus session'
  );
  const [showBgPicker, setShowBgPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialContext?.label) {
      setSessionLabel(initialContext.label);
    }
    if (initialContext?.trackId) {
      setSelectedTrackId(initialContext.trackId);
    }
  }, [initialContext]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          setJustFinished(true);
          onCompleteSession({
            minutes: durationMins,
            trackId: selectedTrackId || undefined,
            goalId: initialContext?.goalId,
            taskId: initialContext?.taskId,
            label: sessionLabel.trim() || 'Study Flow Session',
          });
          window.setTimeout(() => setJustFinished(false), 3800);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, durationMins, selectedTrackId, sessionLabel, initialContext, onCompleteSession]);

  const handleSelectPreset = (mins: number) => {
    setRunning(false);
    setJustFinished(false);
    setDurationMins(mins);
    setSecondsLeft(mins * 60);
  };

  const handleLogNow = () => {
    const elapsedMins = Math.max(1, Math.round((durationMins * 60 - secondsLeft) / 60) || durationMins);
    setRunning(false);
    setJustFinished(true);
    onCompleteSession({
      minutes: elapsedMins,
      trackId: selectedTrackId || undefined,
      goalId: initialContext?.goalId,
      taskId: initialContext?.taskId,
      label: sessionLabel.trim() || 'Study Flow Session',
    });
    setSecondsLeft(durationMins * 60);
    window.setTimeout(() => setJustFinished(false), 3500);
  };

  const handleUploadBg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1280, 0.78);
      onChangeBg('custom', dataUrl);
    } catch {
      // ignore invalid file
    }
  };

  const activeBg = FLOW_BACKGROUNDS.find((b) => b.id === flowBgId) || FLOW_BACKGROUNDS[0];
  const isCustomBg = flowBgId === 'custom' && !!customFlowBgDataUrl;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const pct = Math.round(((durationMins * 60 - secondsLeft) / (durationMins * 60)) * 100);

  return (
    <section
      className="flow-timer-stage"
      style={
        isCustomBg
          ? {
              backgroundImage: `linear-gradient(rgba(36,24,54,0.34), rgba(36,24,54,0.44)), url(${customFlowBgDataUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: '#ffffff',
            }
          : {
              background: `${activeBg.accentOverlay}, ${activeBg.gradient}`,
              color: activeBg.textColor,
            }
      }
    >
      {/* Top Bar */}
      <div className="flow-timer-topbar">
        <div className="flow-badge">
          <Sparkles size={14} />
          <span>{running ? 'In Deep Flow…' : justFinished ? 'Hurray! Session Logged 🎉' : 'Aesthetic Flow Timer'}</span>
        </div>

        <button
          type="button"
          className="btn btn-glass btn-sm"
          onClick={() => setShowBgPicker(!showBgPicker)}
        >
          <Palette size={14} /> Background
        </button>
      </div>

      {/* Background Picker Popover */}
      {showBgPicker && (
        <div className="flow-bg-picker">
          {FLOW_BACKGROUNDS.map((bg) => (
            <button
              key={bg.id}
              type="button"
              className={`flow-bg-swatch ${flowBgId === bg.id ? 'active' : ''}`}
              style={{ background: bg.gradient }}
              onClick={() => onChangeBg(bg.id, customFlowBgDataUrl)}
              title={bg.name}
            >
              <span>{bg.name}</span>
            </button>
          ))}
          <button
            type="button"
            className={`flow-bg-swatch flow-bg-upload ${flowBgId === 'custom' ? 'active' : ''}`}
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={14} />
            <span>Upload Photo</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleUploadBg}
          />
        </div>
      )}

      {/* Main Flow Body: Sony Study Bobblehead + Timer Display */}
      <div className="flow-timer-main">
        <div className="flow-character-stage">
          <SonyBobblehead
            mode="study"
            studying={running}
            celebrating={justFinished}
            size={112}
          />
        </div>

        <div className="flow-controls-panel">
          <div className="flow-presets-row">
            {PRESETS.map((p) => (
              <button
                key={p.mins}
                type="button"
                className={`flow-preset-btn ${durationMins === p.mins ? 'active' : ''}`}
                onClick={() => handleSelectPreset(p.mins)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="doto-num flow-clock-digits" aria-live="polite">
            {mm}:{ss}
          </div>

          <div className="flow-progress-bar">
            <div className="flow-progress-inner" style={{ width: `${pct}%` }} />
          </div>

          <div className="flow-session-inputs">
            <input
              className="flow-glass-field"
              value={sessionLabel}
              onChange={(e) => setSessionLabel(e.target.value)}
              placeholder="What are you studying? (e.g. SQL Window Functions)"
            />
            <select
              className="flow-glass-field"
              value={selectedTrackId}
              onChange={(e) => setSelectedTrackId(e.target.value)}
            >
              <option value="">General Self-Study</option>
              {tracks.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {tr.icon} {tr.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flow-action-buttons">
            <button
              type="button"
              id="btn-flow-toggle"
              className="btn btn-primary"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(durationMins * 60);
                setRunning(!running);
              }}
            >
              {running ? <Pause size={16} /> : <Play size={16} />}
              {running ? 'Pause Flow' : 'Start Flow'}
            </button>

            <button
              type="button"
              className="btn btn-glass"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(durationMins * 60);
              }}
              aria-label="Reset timer"
            >
              <RotateCcw size={15} />
            </button>

            <button type="button" className="btn btn-glass" onClick={handleLogNow}>
              <CheckCircle2 size={15} /> Finish &amp; Log
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
