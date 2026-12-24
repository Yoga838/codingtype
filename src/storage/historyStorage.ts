import type { Difficulty, LanguageId, TestMode, TestResult } from '@/types';

const HISTORY_KEY = 'codetype.history.v1';
const PB_KEY = 'codetype.pb.v1';
const MAX_HISTORY_ENTRIES = 100;

export interface HistoryEntry {
  timestamp: number;
  language: LanguageId;
  difficulty: Difficulty;
  mode: TestMode;
  duration: number;
  wordCount?: number;
  netWpm: number;
  rawWpm: number;
  accuracy: number;
  consistency: number;
  errors: number;
}

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendHistory(result: TestResult): HistoryEntry[] {
  const entry: HistoryEntry = {
    timestamp: result.timestamp,
    language: result.language,
    difficulty: result.difficulty,
    mode: result.mode,
    duration: result.duration,
    wordCount: result.wordCount,
    netWpm: result.netWpm,
    rawWpm: result.rawWpm,
    accuracy: result.accuracy,
    consistency: result.consistency,
    errors: result.errors,
  };
  const next = [entry, ...loadHistory()].slice(0, MAX_HISTORY_ENTRIES);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export type PersonalBestMap = Record<string, number>;

function pbKey(result: TestResult): string {
  const target =
    result.mode === 'words'
      ? `words:${result.wordCount ?? 25}`
      : `time:${result.duration}`;
  return `${result.language}:${result.difficulty}:${target}`;
}

export function loadPersonalBests(): PersonalBestMap {
  try {
    const raw = localStorage.getItem(PB_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function updatePersonalBest(result: TestResult): {
  isNewBest: boolean;
  bestWpm: number;
} {
  const map = loadPersonalBests();
  const key = pbKey(result);
  const prev = map[key] ?? 0;
  const isNewBest = result.netWpm > prev && result.netWpm > 0;
  const bestWpm = isNewBest ? result.netWpm : prev;

  if (isNewBest) {
    map[key] = bestWpm;
    try {
      localStorage.setItem(PB_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  return { isNewBest, bestWpm };
}
