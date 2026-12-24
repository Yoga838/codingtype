import type { TypingState } from '@/types';

export function createTypingState(target: string): TypingState {
  return {
    target,
    input: '',
    cursor: 0,
    errors: 0,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    started: false,
    completed: target.length === 0,
    autoIndentCursor: null,
  };
}

export function validateCharacter(
  target: string,
  input: string,
  index: number,
): boolean {
  return target[index] === input[index];
}

export function countErrors(target: string, input: string): number {
  let errors = 0;
  for (let i = 0; i < input.length; i++) {
    if (target[i] !== input[i]) {
      errors++;
    }
  }
  return errors;
}

function getLeadingIndent(target: string, startIndex: number): string {
  let i = startIndex;
  while (i < target.length) {
    const ch = target[i];
    if (ch === ' ' || ch === '\t') {
      i++;
    } else {
      break;
    }
  }
  return target.slice(startIndex, i);
}

export function insertChar(state: TypingState, char: string): TypingState {
  if (state.completed || state.cursor >= state.target.length) {
    return state;
  }

  // Ignore Tab pressed immediately after auto-indent
  if (
    char === '\t' &&
    state.autoIndentCursor !== null &&
    state.cursor === state.autoIndentCursor
  ) {
    return state;
  }

  const index = state.cursor;
  const isCorrect = state.target[index] === char;
  let nextInput = state.input + char;
  let autoIndentCursor: number | null = null;

  if (char === '\n' && isCorrect) {
    const indent = getLeadingIndent(state.target, nextInput.length);
    if (indent.length > 0) {
      nextInput += indent;
      autoIndentCursor = nextInput.length;
    }
  }

  const nextCursor = nextInput.length;
  const completed = nextCursor >= state.target.length;

  return {
    target: state.target,
    input: nextInput,
    cursor: nextCursor,
    errors: state.errors + (isCorrect ? 0 : 1),
    totalKeystrokes: state.totalKeystrokes + 1,
    correctKeystrokes: state.correctKeystrokes + (isCorrect ? 1 : 0),
    started: true,
    completed,
    autoIndentCursor,
  };
}

export function insertText(state: TypingState, text: string): TypingState {
  let current = state;
  for (const ch of text) {
    if (current.completed) break;
    current = insertChar(current, ch);
  }
  return current;
}

export function backspace(state: TypingState): TypingState {
  if (state.completed || state.cursor === 0) {
    return state;
  }

  let nextInput: string;
  const lastNewlineIdx = state.input.lastIndexOf('\n');

  if (lastNewlineIdx !== -1 && lastNewlineIdx + 1 < state.cursor) {
    const afterNewline = state.input.slice(lastNewlineIdx + 1);
    const isAutoIndentOnly =
      /^[ \t]+$/.test(afterNewline) &&
      state.target.slice(lastNewlineIdx + 1, state.cursor) === afterNewline;

    if (isAutoIndentOnly) {
      // Skip auto-indent and remove the previous newline
      nextInput = state.input.slice(0, lastNewlineIdx);
    } else {
      nextInput = state.input.slice(0, -1);
    }
  } else {
    nextInput = state.input.slice(0, -1);
  }

  return {
    target: state.target,
    input: nextInput,
    cursor: nextInput.length,
    errors: countErrors(state.target, nextInput),
    totalKeystrokes: state.totalKeystrokes,
    correctKeystrokes: state.correctKeystrokes,
    started: state.started,
    completed: false,
    autoIndentCursor: null,
  };
}

export function countCorrectCharacters(target: string, input: string): number {
  let correct = 0;
  for (let i = 0; i < input.length; i++) {
    if (target[i] === input[i]) {
      correct++;
    }
  }
  return correct;
}
