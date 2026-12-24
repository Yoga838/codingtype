import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAccuracy,
  calculateConsistency,
  calculateNetWpm,
  calculateRawWpm,
  calculateTypingStats,
} from '../../src/engines/statisticsEngine.ts';
import {
  backspace,
  createTypingState,
  insertText,
} from '../../src/engines/typingEngine.ts';

describe('statisticsEngine', () => {
  it('handles zero-input and zero-duration safely without NaN or Infinity', () => {
    assert.equal(calculateNetWpm(0, 0), 0);
    assert.equal(calculateRawWpm(0, 0), 0);
    assert.equal(calculateAccuracy(0, 0), 100);
    assert.equal(calculateConsistency([]), 100);

    const state = createTypingState('const a = 1;');
    const stats = calculateTypingStats(state, 0, []);
    assert.equal(stats.netWpm, 0);
    assert.equal(stats.rawWpm, 0);
    assert.equal(stats.accuracy, 100);
    assert.equal(stats.errors, 0);
  });

  it('calculates WPM and accuracy accurately including corrected typos', () => {
    // 50 chars in 30s (0.5 min) => 20 WPM
    const target = 'a'.repeat(55);
    let state = createTypingState(target);
    state = insertText(state, 'a'.repeat(49) + 'b'); // 1 typo at index 49
    state = backspace(state);
    state = insertText(state, 'a'); // corrected, 50 correct chars

    const stats = calculateTypingStats(state, 30, [
      { second: 2, wpm: 20, rawWpm: 20 },
      { second: 4, wpm: 20, rawWpm: 20 },
    ]);

    assert.equal(stats.netWpm, 20);
    assert.equal(stats.rawWpm, 20); // 51 keystrokes / 5 / 0.5 = 20.4 -> 20
    assert.equal(stats.errors, 0);
    assert.equal(stats.accuracy, 98); // 50 / 51 = 98.039 -> 98.0
    assert.equal(stats.consistency, 100);
  });
});
