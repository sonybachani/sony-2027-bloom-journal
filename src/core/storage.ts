import type { JournalState } from './types';
import { createPortfolioDemoState } from './defaultData';

const PORTFOLIO_STORAGE_KEY = 'sony_2027_portfolio_showcase_v4';

export function isInitialDemoUrl(): boolean {
  // Always open directly into the interactive Portfolio Showcase at /
  return true;
}

export function loadJournalState(_isDemo?: boolean): JournalState {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as JournalState;
      if (parsed && parsed.profile && Array.isArray(parsed.habits)) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return createPortfolioDemoState();
}

export function saveJournalState(state: JournalState, _isDemo?: boolean): void {
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Storage quota warning:', err);
  }
}

export function resetDemoState(): JournalState {
  const fresh = createPortfolioDemoState();
  saveJournalState(fresh, true);
  return fresh;
}

export function estimateStorageKb(_isDemo?: boolean): number {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY) || '';
    return Math.round((new Blob([raw]).size / 1024) * 10) / 10;
  } catch {
    return 0;
  }
}
