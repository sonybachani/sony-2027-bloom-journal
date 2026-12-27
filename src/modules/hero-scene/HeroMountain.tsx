import React from 'react';
import { Flame, Sparkles, Sun, Sunset, Moon, Sunrise } from 'lucide-react';
import type { TimeScene } from '../../core/types';
import { SonyBobblehead } from '../character/SonyBobblehead';
import './hero-scene.css';

export interface HeroMountainProps {
  name: string;
  wordForYear: string;
  year: number;
  streakDays: number;
  points: number;
  doneCount: number;
  totalCount: number;
  scene: TimeScene;
  celebrating: boolean;
  onSceneChange: (scene: TimeScene) => void;
}

function resolveEffectiveScene(scene: TimeScene): 'dawn' | 'day' | 'dusk' | 'night' {
  if (scene !== 'auto') return scene;
  const h = new Date().getHours();
  if (h >= 5 && h < 10) return 'dawn';
  if (h >= 10 && h < 17) return 'day';
  if (h >= 17 && h < 21) return 'dusk';
  return 'night';
}

function getGreeting(effective: 'dawn' | 'day' | 'dusk' | 'night'): string {
  if (effective === 'dawn') return 'Good morning';
  if (effective === 'day') return 'Good afternoon';
  if (effective === 'dusk') return 'Good evening';
  return 'Peaceful night';
}

/**
 * Exact quadratic Bezier point along the dotted mountain trail:
 * Basecamp (365, 286) -> control (438, 224) -> Summit (505, 102)
 */
function getTrailPoint(t: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const u = 1 - clamped;
  const p0 = { x: 365, y: 286 };
  const p1 = { x: 438, y: 224 };
  const p2 = { x: 505, y: 102 };
  return {
    x: u * u * p0.x + 2 * u * clamped * p1.x + clamped * clamped * p2.x,
    y: u * u * p0.y + 2 * u * clamped * p1.y + clamped * clamped * p2.y,
  };
}

export const HeroMountain: React.FC<HeroMountainProps> = ({
  name,
  wordForYear,
  year,
  streakDays,
  points,
  doneCount,
  totalCount,
  scene,
  celebrating,
  onSceneChange,
}) => {
  const effective = resolveEffectiveScene(scene);
  const ratio = totalCount > 0 ? Math.min(1, doneCount / totalCount) : 0;
  const level = Math.max(1, Math.floor(points / 800) + 1);

  // Exact point on the dotted white trail!
  const pt = getTrailPoint(ratio);
  // Desktop canvas viewBox: 0 0 1000 360
  const desktopLeftPct = (pt.x / 1000) * 100;
  const desktopTopPct = (pt.y / 360) * 100;
  // Mobile dedicated climb canvas viewBox: 280 42 440 318
  const mobileLeftPct = ((pt.x - 280) / 440) * 100;
  const mobileTopPct = ((pt.y - 42) / 318) * 100;

  const now = new Date();
  const dateLabel = now
    .toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
    .toUpperCase();
  const timeLabel = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });

  const renderLandscapeArtwork = (idPrefix: string) => (
    <>
      <defs>
        <linearGradient id={`${idPrefix}-mtnBack`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--mtn-back-top)" />
          <stop offset="100%" stopColor="var(--mtn-back-bot)" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-mtnMid`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--mtn-mid-top)" />
          <stop offset="100%" stopColor="var(--mtn-mid-bot)" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-mtnMainLight`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8f4" />
          <stop offset="35%" stopColor="var(--mtn-main-light)" />
          <stop offset="100%" stopColor="var(--mtn-main-mid)" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-mtnMainShadow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--mtn-shadow-top)" />
          <stop offset="100%" stopColor="var(--mtn-shadow-bot)" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-meadowGrad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--meadow-top)" />
          <stop offset="100%" stopColor="var(--meadow-bot)" />
        </linearGradient>
      </defs>

      {/* Soft Sun/Moon Orb */}
      <circle cx="290" cy="215" r="54" fill="var(--orb-color)" opacity="0.88" />

      {/* Distant Pastel Peaks */}
      <polygon
        points="0,300 130,175 260,255 370,150 510,275 680,170 830,245 960,155 1000,210 1000,360 0,360"
        fill={`url(#${idPrefix}-mtnBack)`}
        opacity="0.65"
      />

      {/* Mid-ground Peaks */}
      <polygon points="100,310 250,185 380,310" fill={`url(#${idPrefix}-mtnMid)`} opacity="0.8" />
      <polygon points="640,310 770,175 910,310" fill={`url(#${idPrefix}-mtnMid)`} opacity="0.82" />

      {/* Central Summit Mountain */}
      <polygon points="295,312 505,74 510,312" fill={`url(#${idPrefix}-mtnMainLight)`} />
      <polygon points="505,74 715,312 505,312" fill={`url(#${idPrefix}-mtnMainShadow)`} />
      <polygon points="505,74 452,135 486,128 505,146 530,126 558,136" fill="#fffaf7" opacity="0.88" />

      {/* Climbing Trail Dotted Line (matches getTrailPoint quadratic curve exactly!) */}
      <path
        d="M365,286 Q438,224 505,102"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeDasharray="2 9"
        opacity="0.95"
      />

      {/* Summit Goal Flag */}
      <line x1="505" y1="74" x2="505" y2="48" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="506,49 528,56 506,63" fill="#f08398" />

      {/* Basecamp Red Flag */}
      <line x1="365" y1="286" x2="365" y2="262" stroke="#f08398" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="366,262 384,268 366,274" fill="#f08398" />

      {/* Meadow Ground */}
      <path d="M0,290 Q280,275 560,288 T1000,282 L1000,360 L0,360 Z" fill={`url(#${idPrefix}-meadowGrad)`} />

      {/* Cozy Mountain Cabin */}
      <g transform="translate(652, 248)">
        <rect x="10" y="18" width="54" height="30" rx="3" fill="#7c6278" />
        <polygon points="4,20 37,0 70,20" fill="#544263" />
        <rect x="20" y="26" width="11" height="10" rx="2" fill="#ffe19c" />
        <rect x="42" y="26" width="11" height="10" rx="2" fill="#ffe19c" />
        <rect x="32" y="33" width="8" height="15" rx="2" fill="#593f57" />
      </g>

      {/* Alpine Pine Trees */}
      {[120, 175, 225, 315, 765, 815, 865, 920].map((tx, idx) => (
        <g key={tx} transform={`translate(${tx}, ${252 + (idx % 3) * 8})`}>
          <polygon points="0,34 12,0 24,34" fill="var(--pine-color)" opacity={0.86} />
          <rect x="10" y="32" width="4" height="7" fill="#5a455d" />
        </g>
      ))}
    </>
  );

  return (
    <section className={`hero-mountain hero-mountain--${effective}`} aria-label="2027 Mountain Climb">
      {/* Atmospheric sun / moon / light rays */}
      <div className="hero-sky-glow" aria-hidden="true" />
      <div className="hero-sun-rays" aria-hidden="true" />
      {effective === 'night' && (
        <div className="hero-stars" aria-hidden="true">
          <span style={{ left: '14%', top: '18%' }} />
          <span style={{ left: '29%', top: '12%' }} />
          <span style={{ left: '58%', top: '14%' }} />
          <span style={{ left: '72%', top: '20%' }} />
          <span style={{ left: '84%', top: '11%' }} />
          <span style={{ left: '42%', top: '22%' }} />
        </div>
      )}

      {/* DESKTOP Full-Bleed Mountain + Climber Track */}
      <div className="hero-desktop-canvas">
        <svg
          className="hero-landscape-svg"
          viewBox="0 0 1000 360"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {renderLandscapeArtwork('desk')}
        </svg>
        <div
          className="hero-climber-anchor"
          style={{
            left: `${desktopLeftPct}%`,
            top: `${desktopTopPct}%`,
          }}
        >
          <SonyBobblehead mode="climber" celebrating={celebrating} size={82} />
        </div>
      </div>

      {/* Top Row: Greeting + Streak/Points Pills */}
      <div className="hero-top-row">
        <div className="hero-greeting-block">
          <div className="hero-meta-date">
            {dateLabel} <span className="hero-meta-sep">|</span> {timeLabel}
          </div>
          <h1 className="hero-title">
            {getGreeting(effective)},<br />
            {name}
          </h1>
          <p className="hero-word-line">
            My word for {year} is <em>{wordForYear}</em>
          </p>
        </div>

        <div className="hero-right-controls">
          <div className="hero-badges-row">
            <div className="hero-pill">
              <Flame size={15} color="#eb774b" />
              <strong>{streakDays}</strong>
              <span>day streak</span>
            </div>
            <div className="hero-pill">
              <Sparkles size={15} color="#d99a26" />
              <strong>{points.toLocaleString('en-IN')}</strong>
              <span>pts</span>
              <span className="hero-level-sep">|</span>
              <span>lvl {level}</span>
            </div>
          </div>

          <div className="hero-scene-bar">
            <div className="hero-ring-badge" title={`${doneCount} of ${totalCount} done today`}>
              <span className="hero-ring-num">{doneCount}</span>
              <span className="hero-ring-text">
                <strong>{doneCount} of {totalCount}</strong> done
              </span>
            </div>

            <div className="hero-scene-icons" role="group" aria-label="Change sky scene">
              <button
                type="button"
                className={`scene-icon-btn ${effective === 'dawn' ? 'active' : ''}`}
                onClick={() => onSceneChange('dawn')}
                title="Morning Dawn"
              >
                <Sunrise size={15} />
              </button>
              <button
                type="button"
                className={`scene-icon-btn ${effective === 'day' ? 'active' : ''}`}
                onClick={() => onSceneChange('day')}
                title="Bright Day"
              >
                <Sun size={15} />
              </button>
              <button
                type="button"
                className={`scene-icon-btn ${effective === 'dusk' ? 'active' : ''}`}
                onClick={() => onSceneChange('dusk')}
                title="Pastel Dusk"
              >
                <Sunset size={15} />
              </button>
              <button
                type="button"
                className={`scene-icon-btn ${effective === 'night' ? 'active' : ''}`}
                onClick={() => onSceneChange('night')}
                title="Starry Night"
              >
                <Moon size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE Dedicated Climb Canvas (climber stands ON the dotted trail and walks UP as tasks tick!) */}
      <div className="hero-mobile-canvas">
        <svg
          className="hero-mobile-svg"
          viewBox="280 42 440 318"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {renderLandscapeArtwork('mob')}
        </svg>
        <div
          className="hero-climber-anchor hero-climber-anchor--mobile"
          style={{
            left: `${mobileLeftPct}%`,
            top: `${mobileTopPct}%`,
          }}
        >
          <SonyBobblehead mode="climber" celebrating={celebrating} size={74} />
        </div>
      </div>

      <div className="hero-bottom-caption">
        <span>every tick takes you higher</span>
        {celebrating && <span className="hero-hurray-tag">Hurray! 🎉</span>}
      </div>
    </section>
  );
};
