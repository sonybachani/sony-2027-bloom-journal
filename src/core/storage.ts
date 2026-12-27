import type { JournalState } from './types';
import { createPersonalStarterState, createPortfolioDemoState } from './defaultData';

const PERSONAL_KEY = 'sony_2027_journal_personal_v3';
const DEMO_KEY = 'sony_2027_journal_demo_v3';

export function isInitialDemoUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('demo') === '1' || params.get('demo') === 'true' || window.location.pathname === '/demo';
}

export function loadJournalState(isDemo: boolean): JournalState {
  const key = isDemo ? DEMO_KEY : PERSONAL_KEY;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as JournalState;
      if (parsed && parsed.profile && Array.isArray(parsed.habits)) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly if storage is unavailable or corrupted
  }
  return isDemo ? createPortfolioDemoState() : createPersonalStarterState();
}

export function saveJournalState(state: JournalState, isDemo: boolean): void {
  const key = isDemo ? DEMO_KEY : PERSONAL_KEY;
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch (err) {
    console.warn('Storage quota warning:', err);
  }
}

export function resetDemoState(): JournalState {
  const fresh = createPortfolioDemoState();
  saveJournalState(fresh, true);
  return fresh;
}

export function estimateStorageKb(isDemo: boolean): number {
  try {
    const raw = window.localStorage.getItem(isDemo ? DEMO_KEY : PERSONAL_KEY) || '';
    return Math.round((new Blob([raw]).size / 1024) * 10) / 10;
  } catch {
    return 0;
  }
}
