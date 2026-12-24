import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  backspace,
  createTypingState,
  insertChar,
  insertText,
} from '../../src/engines/typingEngine.ts';

describe('typingEngine', () => {
  it('validates correct and incorrect characters', () => {
    let state = createTypingState('let x = 1;');
    state = insertText(state, 'let y');
    assert.equal(state.cursor, 5);
    assert.equal(state.errors, 1);
    assert.equal(state.totalKeystrokes, 5);
    assert.equal(state.correctKeystrokes, 4);
    assert.equal(state.started, true);
    assert.equal(state.completed, false);
  });

  it('recalculates errors on backspace while keeping keystroke totals', () => {
    let state = createTypingState('abc');
    state = insertChar(state, 'a');
    state = insertChar(state, 'z'); // typo
    assert.equal(state.errors, 1);
    assert.equal(state.totalKeystrokes, 2);
    assert.equal(state.correctKeystrokes, 1);

    state = backspace(state);
    assert.equal(state.cursor, 1);
    assert.equal(state.errors, 0);
    assert.equal(state.totalKeystrokes, 2);
    assert.equal(state.correctKeystrokes, 1);
  });

  it('auto-indents on correct Enter, ignores immediate Tab, and skips auto-indent on Backspace', () => {
    const target = 'if (ok) {\n    return 1;\n}';
    let state = createTypingState(target);
    state = insertText(state, 'if (ok) {\n');
    // Auto-indent should advance cursor past the 4 spaces
    assert.equal(state.cursor, 'if (ok) {\n    '.length);
    assert.equal(state.totalKeystrokes, 'if (ok) {\n'.length);
    assert.equal(state.correctKeystrokes, 'if (ok) {\n'.length);

    // Tab immediately after auto-indent is ignored
    const afterTab = insertChar(state, '\t');
    assert.equal(afterTab.cursor, state.cursor);
    assert.equal(afterTab.totalKeystrokes, state.totalKeystrokes);

    // Backspace at start of auto-indented line removes indent AND newline
    const afterBs = backspace(state);
    assert.equal(afterBs.input, 'if (ok) {');
    assert.equal(afterBs.cursor, 'if (ok) {'.length);
  });

  it('marks completed when full target is typed', () => {
    let state = createTypingState('hi');
    state = insertText(state, 'hi');
    assert.equal(state.completed, true);
    const extra = insertChar(state, '!');
    assert.equal(extra.cursor, 2);
  });
});
