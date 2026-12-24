import type { TypingState, TypingStats, WpmSample } from '@/types';
import { countCorrectCharacters } from './typingEngine.ts';

export function calculateNetWpm(
  correctCharacters: number,
  elapsedSeconds: number,
): number {
  if (elapsedSeconds <= 0 || correctCharacters <= 0) return 0;
  const elapsedMinutes = elapsedSeconds / 60;
  return Math.round(correctCharacters / 5 / elapsedMinutes);
}

export function calculateRawWpm(
  totalKeystrokes: number,
  elapsedSeconds: number,
): number {
  if (elapsedSeconds <= 0 || totalKeystrokes <= 0) return 0;
  const elapsedMinutes = elapsedSeconds / 60;
  return Math.round(totalKeystrokes / 5 / elapsedMinutes);
}

export function calculateAccuracy(
  correctKeystrokes: number,
  totalKeystrokes: number,
): number {
  if (totalKeystrokes <= 0) return 100;
  const pct = (correctKeystrokes / totalKeystrokes) * 100;
  return Math.round(pct * 10) / 10;
}

export function calculateConsistency(samples: WpmSample[]): number {
  if (samples.length < 2) return 100;

  const values = samples.map((s) => s.wpm);
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  if (mean <= 0) return 0;

  const variance =
    values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  const stdDev = Math.sqrt(variance);
  const cv = stdDev / mean; // coefficient of variation
  const consistency = Math.max(0, Math.min(100, Math.round((1 - cv) * 100)));
  return consistency;
}

export function calculateTypingStats(
  state: TypingState,
  elapsedSeconds: number,
  samples: WpmSample[] = [],
): TypingStats {
  const correctCharacters = countCorrectCharacters(state.target, state.input);
  const netWpm = calculateNetWpm(correctCharacters, elapsedSeconds);
  const rawWpm = calculateRawWpm(state.totalKeystrokes, elapsedSeconds);
  const accuracy = calculateAccuracy(
    state.correctKeystrokes,
    state.totalKeystrokes,
  );
  const consistency = calculateConsistency(samples);

  return {
    netWpm,
    rawWpm,
    accuracy,
    errors: state.errors,
    correctCharacters,
    totalCharacters: state.input.length,
    consistency,
  };
}
