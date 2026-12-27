import type { MoodLevel, ThemeId } from './types';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  preview: [string, string, string];
  vars: Record<string, string>;
}

export const THEMES: ThemePalette[] = [
  {
    id: 'bloom-dusk',
    name: 'Bloom Dusk (Reference)',
    preview: ['#f4c6bc', '#c8a7cb', '#7c6aa4'],
    vars: {
      '--bg-grad': 'linear-gradient(140deg, #f3d5d1 0%, #e7c9da 38%, #d4c6e8 74%, #c6cef0 100%)',
      '--glass-bg': 'rgba(255, 255, 255, 0.56)',
      '--glass-bg-strong': 'rgba(255, 255, 255, 0.74)',
      '--glass-border': 'rgba(255, 255, 255, 0.72)',
      '--ink-primary': '#372947',
      '--ink-secondary': '#6f5f82',
      '--ink-muted': '#8f7fa3',
      '--accent': '#85589c',
      '--accent-soft': 'rgba(133, 88, 156, 0.14)',
      '--accent-warm': '#df8599',
    },
  },
  {
    id: 'matcha-mist',
    name: 'Matcha Morning',
    preview: ['#d6eadb', '#e9edd7', '#89ad96'],
    vars: {
      '--bg-grad': 'linear-gradient(140deg, #e5f1e7 0%, #eff2e1 44%, #d6e9e4 100%)',
      '--glass-bg': 'rgba(255, 255, 255, 0.62)',
      '--glass-bg-strong': 'rgba(255, 255, 255, 0.80)',
      '--glass-border': 'rgba(255, 255, 255, 0.78)',
      '--ink-primary': '#22372c',
      '--ink-secondary': '#4f6d5c',
      '--ink-muted': '#749181',
      '--accent': '#457a5e',
      '--accent-soft': 'rgba(69, 122, 94, 0.14)',
      '--accent-warm': '#c48f65',
    },
  },
  {
    id: 'lavender-cloud',
    name: 'Lavender Cloud',
    preview: ['#dcd5f7', '#f0d8ee', '#9b8cd6'],
    vars: {
      '--bg-grad': 'linear-gradient(140deg, #e6e1fb 0%, #f2e0f5 48%, #d7e3fc 100%)',
      '--glass-bg': 'rgba(255, 255, 255, 0.60)',
      '--glass-bg-strong': 'rgba(255, 255, 255, 0.78)',
      '--glass-border': 'rgba(255, 255, 255, 0.76)',
      '--ink-primary': '#2f274c',
      '--ink-secondary': '#615785',
      '--ink-muted': '#857ca6',
      '--accent': '#6c56b8',
      '--accent-soft': 'rgba(108, 86, 184, 0.14)',
      '--accent-warm': '#d47db4',
    },
  },
  {
    id: 'peach-sunrise',
    name: 'Warm Peach Cream',
    preview: ['#f9d7c2', '#f7e5cf', '#e49880'],
    vars: {
      '--bg-grad': 'linear-gradient(140deg, #fbe2d1 0%, #f8ebd9 48%, #f3d2d8 100%)',
      '--glass-bg': 'rgba(255, 253, 250, 0.64)',
      '--glass-bg-strong': 'rgba(255, 253, 250, 0.82)',
      '--glass-border': 'rgba(255, 255, 255, 0.8)',
      '--ink-primary': '#452b27',
      '--ink-secondary': '#7d5b54',
      '--ink-muted': '#9f7d75',
      '--accent': '#c46657',
      '--accent-soft': 'rgba(196, 102, 87, 0.14)',
      '--accent-warm': '#e39664',
    },
  },
  {
    id: 'midnight-aurora',
    name: 'Twilight Rose',
    preview: ['#b5a8d5', '#d9a7c7', '#534778'],
    vars: {
      '--bg-grad': 'linear-gradient(140deg, #cfc5e8 0%, #e1c0da 45%, #b8c6e8 100%)',
      '--glass-bg': 'rgba(255, 255, 255, 0.52)',
      '--glass-bg-strong': 'rgba(255, 255, 255, 0.72)',
      '--glass-border': 'rgba(255, 255, 255, 0.68)',
      '--ink-primary': '#2a2242',
      '--ink-secondary': '#574c78',
      '--ink-muted': '#7a6f9c',
      '--accent': '#5c4b99',
      '--accent-soft': 'rgba(92, 75, 153, 0.15)',
      '--accent-warm': '#cc6c95',
    },
  },
];

export interface FlowBackgroundOption {
  id: string;
  name: string;
  gradient: string;
  textColor: string;
  accentOverlay: string;
}

export const FLOW_BACKGROUNDS: FlowBackgroundOption[] = [
  {
    id: 'pastel-dusk',
    name: 'Pastel Dusk',
    gradient: 'linear-gradient(155deg, #f3c4b7 0%, #c898b9 42%, #715e96 100%)',
    textColor: '#ffffff',
    accentOverlay: 'radial-gradient(circle at 22% 22%, rgba(255,244,218,0.52), transparent 55%)',
  },
  {
    id: 'alpine-sunrise',
    name: 'Alpine Sunrise',
    gradient: 'linear-gradient(155deg, #fbd7ba 0%, #f0b7c2 45%, #8f96cb 100%)',
    textColor: '#372947',
    accentOverlay: 'radial-gradient(circle at 78% 18%, rgba(255,250,224,0.6), transparent 50%)',
  },
  {
    id: 'rainy-cafe',
    name: 'Cozy Cafe',
    gradient: 'linear-gradient(155deg, #d7c3b7 0%, #9b8892 48%, #544b63 100%)',
    textColor: '#ffffff',
    accentOverlay: 'radial-gradient(circle at 30% 80%, rgba(255,213,165,0.34), transparent 55%)',
  },
  {
    id: 'starry-night',
    name: 'Starry Summit',
    gradient: 'linear-gradient(155deg, #4b3d73 0%, #372d5c 50%, #241f40 100%)',
    textColor: '#ffffff',
    accentOverlay: 'radial-gradient(circle at 75% 24%, rgba(244,200,224,0.32), transparent 52%)',
  },
  {
    id: 'sage-breeze',
    name: 'Sage Focus',
    gradient: 'linear-gradient(155deg, #d2eadb 0%, #a5ccb8 52%, #5c8a79 100%)',
    textColor: '#1f362d',
    accentOverlay: 'radial-gradient(circle at 20% 25%, rgba(255,255,255,0.45), transparent 55%)',
  },
];

export const MOOD_META: Record<
  MoodLevel,
  { label: string; emoji: string; color: string; bg: string }
> = {
  radiant: { label: 'Radiant', emoji: '✨', color: '#e47c96', bg: '#fce1e8' },
  calm: { label: 'Calm', emoji: '🌿', color: '#56a882', bg: '#dff5ea' },
  focused: { label: 'Focused', emoji: '🎯', color: '#6b8fd4', bg: '#e0ebfc' },
  tired: { label: 'Tired', emoji: '🌙', color: '#b89452', bg: '#faf0d7' },
  overwhelmed: { label: 'Low', emoji: '🌧️', color: '#9b7bc4', bg: '#eee5fa' },
};

export const CARD_COLORS: Record<
  string,
  { bg: string; border: string; accent: string; dot: string }
> = {
  peach: {
    bg: 'linear-gradient(145deg, rgba(255,227,214,0.88) 0%, rgba(248,175,152,0.72) 100%)',
    border: 'rgba(255,255,255,0.72)',
    accent: '#c45b44',
    dot: '#913c2a',
  },
  butter: {
    bg: 'linear-gradient(145deg, rgba(255,246,214,0.9) 0%, rgba(247,217,138,0.74) 100%)',
    border: 'rgba(255,255,255,0.75)',
    accent: '#9f6e18',
    dot: '#7a520d',
  },
  mint: {
    bg: 'linear-gradient(145deg, rgba(220,247,232,0.9) 0%, rgba(144,218,179,0.72) 100%)',
    border: 'rgba(255,255,255,0.74)',
    accent: '#277852',
    dot: '#1b593c',
  },
  sky: {
    bg: 'linear-gradient(145deg, rgba(221,239,255,0.9) 0%, rgba(145,193,246,0.74) 100%)',
    border: 'rgba(255,255,255,0.75)',
    accent: '#2c629c',
    dot: '#1d4675',
  },
  lavender: {
    bg: 'linear-gradient(145deg, rgba(236,227,255,0.9) 0%, rgba(196,173,242,0.74) 100%)',
    border: 'rgba(255,255,255,0.74)',
    accent: '#63439e',
    dot: '#482d78',
  },
  blush: {
    bg: 'linear-gradient(145deg, rgba(255,226,240,0.9) 0%, rgba(242,174,209,0.74) 100%)',
    border: 'rgba(255,255,255,0.74)',
    accent: '#a63e70',
    dot: '#7c2850',
  },
};
