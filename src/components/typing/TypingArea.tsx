import { useEffect, useMemo, useRef, useState } from 'react';
import { countCodeWords } from '@/engines/codeGenerator';
import type { FontSize, TestMode, TypingState } from '@/types';

interface TypingAreaProps {
  state: TypingState;
  charColors: string[];
  fontSize: FontSize;
  mode: TestMode;
  wordCount: number;
  remainingSeconds: number;
  elapsedSeconds: number;
  liveWpm: number;
  modalOpen: boolean;
  onInputText: (text: string) => void;
  onBackspace: () => void;
  onNewTest: () => void;
}

interface LineSlice {
  start: number;
  end: number; // excludes '\n'
  hasNewline: boolean;
}

export function TypingArea({
  state,
  charColors,
  fontSize,
  mode,
  wordCount,
  remainingSeconds,
  elapsedSeconds,
  liveWpm,
  modalOpen,
  onInputText,
  onBackspace,
  onNewTest,
}: TypingAreaProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [focused, setFocused] = useState(true);
  const composingRef = useRef(false);

  const lines = useMemo<LineSlice[]>(() => {
    const result: LineSlice[] = [];
    let lineStart = 0;
    const text = state.target;
    for (let i = 0; i < text.length; i++) {
      if (text[i] === '\n') {
        result.push({ start: lineStart, end: i, hasNewline: true });
        lineStart = i + 1;
      }
    }
    if (lineStart <= text.length) {
      result.push({
        start: lineStart,
        end: text.length,
        hasNewline: false,
      });
    }
    return result;
  }, [state.target]);

  useEffect(() => {
    if (!modalOpen) {
      inputRef.current?.focus();
    }
  }, [modalOpen, state.target]);

  useEffect(() => {
    cursorRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: 'auto',
    });
  }, [state.cursor]);

  const handleFocusArea = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        return; // Allow Shift+Tab to move focus out
      }
      e.preventDefault();
      onInputText('\t');
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        onNewTest();
      } else {
        onInputText('\n');
      }
      return;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      onBackspace();
    }
  };

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    if (composingRef.current) return;
    const value = e.currentTarget.value;
    if (value) {
      e.currentTarget.value = '';
      onInputText(value);
    }
  };

  const displaySeconds = Math.ceil(remainingSeconds);
  const displayElapsed = Math.floor(elapsedSeconds);
  const typedWords = useMemo(
    () =>
      mode === 'words'
        ? Math.min(wordCount, countCodeWords(state.target.slice(0, state.cursor)))
        : 0,
    [mode, wordCount, state.target, state.cursor],
  );

  return (
    <section
      aria-label="Typing area"
      onClick={handleFocusArea}
      className="mx-auto flex w-full max-w-[780px] flex-1 cursor-text flex-col justify-center px-4 py-8 sm:px-8"
    >
      {/* Hidden keyboard capture */}
      <textarea
        ref={inputRef}
        aria-label="Code typing input"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={(e) => {
          composingRef.current = false;
          const value = e.currentTarget.value;
          if (value) {
            e.currentTarget.value = '';
            onInputText(value);
          }
        }}
        className="pointer-events-none fixed top-0 left-0 h-0 w-0 opacity-0"
      />

      {/* Live Stats */}
      <div className="mb-7 flex items-baseline gap-6 select-none">
        {mode === 'time' ? (
          <span className="text-[32px] leading-none font-medium text-[var(--ct-accent)] tabular-nums">
            {displaySeconds}s
          </span>
        ) : (
          <>
            <span className="text-[32px] leading-none font-medium text-[var(--ct-accent)] tabular-nums">
              {typedWords}/{wordCount}
            </span>
            <span className="text-[20px] leading-none font-normal text-[var(--ct-secondary)] tabular-nums">
              {displayElapsed}s
            </span>
          </>
        )}
        <span className="text-[20px] leading-none font-normal text-[var(--ct-muted)] tabular-nums">
          {liveWpm} wpm
        </span>
        {!focused && !modalOpen && (
          <span className="ml-auto text-[12px] text-[var(--ct-muted)]">
            click or press any key to focus
          </span>
        )}
      </div>

      {/* Code Surface */}
      <div
        style={{
          fontSize: `${fontSize}px`,
          lineHeight: 1.8,
          tabSize: 4,
        }}
        className="max-h-[420px] overflow-y-auto pr-2 font-normal break-words whitespace-pre-wrap select-none"
      >
        {lines.map((line, lineIdx) => {
          const chars: React.ReactNode[] = [];

          for (let i = line.start; i < line.end; i++) {
            const targetChar = state.target[i] ?? '';
            const isTyped = i < state.cursor;
            const isCorrect = isTyped && state.input[i] === targetChar;
            const isIncorrect = isTyped && !isCorrect;
            const isCursor = i === state.cursor;

            let color = 'var(--ct-untyped)';
            if (isCorrect) {
              color = charColors[i] ?? 'var(--ct-text)';
            } else if (isIncorrect) {
              color = 'var(--ct-error)';
            }

            chars.push(
              <span key={i} className="relative">
                {isCursor && (
                  <span
                    ref={cursorRef}
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[0.15em] left-0 z-10 h-[1.3em] w-[2px] bg-[var(--ct-cursor)] ${
                      !state.started ? 'ct-cursor-blink' : ''
                    }`}
                  />
                )}
                <span
                  style={{
                    color,
                    backgroundColor: isIncorrect
                      ? 'var(--ct-error-bg)'
                      : undefined,
                    textDecoration: isIncorrect ? 'underline' : undefined,
                    textDecorationColor: isIncorrect
                      ? 'var(--ct-error)'
                      : undefined,
                  }}
                >
                  {targetChar}
                </span>
              </span>,
            );
          }

          // Newline character at line.end
          if (line.hasNewline) {
            const nlIdx = line.end;
            const isTyped = nlIdx < state.cursor;
            const isIncorrect = isTyped && state.input[nlIdx] !== '\n';
            const isCursor = nlIdx === state.cursor;

            chars.push(
              <span key={`nl-${nlIdx}`} className="relative inline-block">
                {isCursor && (
                  <span
                    ref={cursorRef}
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[0.15em] left-0 z-10 h-[1.3em] w-[2px] bg-[var(--ct-cursor)] ${
                      !state.started ? 'ct-cursor-blink' : ''
                    }`}
                  />
                )}
                {isIncorrect ? (
                  <span
                    style={{
                      color: 'var(--ct-error)',
                      backgroundColor: 'var(--ct-error-bg)',
                    }}
                  >
                    ↵
                  </span>
                ) : (
                  <span>&nbsp;</span>
                )}
              </span>,
            );
          } else if (state.cursor === state.target.length) {
            chars.push(
              <span key="end-cursor" className="relative inline-block">
                <span
                  ref={cursorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[0.15em] left-0 z-10 h-[1.3em] w-[2px] bg-[var(--ct-cursor)]"
                />
              </span>,
            );
          }

          return (
            <div key={lineIdx} className="min-h-[1.8em]">
              {chars}
            </div>
          );
        })}
      </div>
    </section>
  );
}
