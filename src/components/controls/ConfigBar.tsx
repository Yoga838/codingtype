import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LANGUAGES } from '@/themes/themes';
import type {
  Difficulty,
  DurationOption,
  LanguageId,
  TestMode,
} from '@/types';

const DURATIONS: DurationOption[] = [15, 30, 60, 120];
const WORD_PRESETS = [10, 25, 50, 100] as const;
const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

interface ConfigBarProps {
  language: LanguageId;
  mode: TestMode;
  duration: DurationOption;
  wordCount: number;
  difficulty: Difficulty;
  punctuation: boolean;
  numbers: boolean;
  disabled: boolean;
  dropdownOpen: boolean;
  onToggleDropdown: (open: boolean) => void;
  onChangeLanguage: (lang: LanguageId) => void;
  onChangeMode: (mode: TestMode) => void;
  onChangeDuration: (dur: DurationOption) => void;
  onChangeWordCount: (count: number) => void;
  onChangeDifficulty: (diff: Difficulty) => void;
  onTogglePunctuation: () => void;
  onToggleNumbers: () => void;
}

export function ConfigBar({
  language,
  mode,
  duration,
  wordCount,
  difficulty,
  punctuation,
  numbers,
  disabled,
  dropdownOpen,
  onToggleDropdown,
  onChangeLanguage,
  onChangeMode,
  onChangeDuration,
  onChangeWordCount,
  onChangeDifficulty,
  onTogglePunctuation,
  onToggleNumbers,
}: ConfigBarProps) {
  const [search, setSearch] = useState('');
  const [customOpen, setCustomOpen] = useState(false);
  const [customValue, setCustomValue] = useState(String(wordCount));
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const customInputRef = useRef<HTMLInputElement>(null);

  const isPresetWordCount = (WORD_PRESETS as readonly number[]).includes(
    wordCount,
  );

  const activeLang = LANGUAGES.find((l) => l.id === language) ?? LANGUAGES[0]!;
  const filteredLangs = LANGUAGES.filter(
    (l) =>
      l.label.toLowerCase().includes(search.trim().toLowerCase()) ||
      l.id.toLowerCase().includes(search.trim().toLowerCase()),
  );

  useEffect(() => {
    if (dropdownOpen) {
      setSearch('');
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  }, [dropdownOpen]);

  useEffect(() => {
    if (customOpen) {
      setCustomValue(String(wordCount));
      setTimeout(() => customInputRef.current?.select(), 0);
    }
  }, [customOpen, wordCount]);

  const applyCustomWords = () => {
    const parsed = Number.parseInt(customValue, 10);
    setCustomOpen(false);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      onChangeWordCount(Math.min(500, parsed));
    }
  };

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onToggleDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen, onToggleDropdown]);

  return (
    <div
      className={`mx-auto w-full max-w-[1100px] px-4 pt-6 sm:px-8 ${
        disabled ? 'pointer-events-none opacity-45' : ''
      } transition-opacity duration-150`}
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px]">
        {/* Language selector */}
        <div className="relative" ref={containerRef}>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onToggleDropdown(!dropdownOpen)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="flex cursor-pointer items-center gap-1.5 font-medium text-[var(--ct-accent)] transition-colors duration-120 hover:opacity-90"
          >
            <span>{activeLang.id}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Select programming language"
              className="absolute top-full left-0 z-40 mt-2 w-60 rounded-[8px] border border-[var(--ct-border)] bg-[var(--ct-elevated)] p-2 shadow-lg"
            >
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.stopPropagation();
                    onToggleDropdown(false);
                  } else if (e.key === 'Enter' && filteredLangs[0]) {
                    e.preventDefault();
                    onChangeLanguage(filteredLangs[0].id);
                    onToggleDropdown(false);
                  }
                }}
                placeholder="search language.."
                className="mb-2 w-full rounded-[6px] border border-[var(--ct-border)] bg-[var(--ct-surface)] px-3 py-1.5 text-[13px] text-[var(--ct-text)] placeholder-[var(--ct-muted)] outline-none focus:border-[var(--ct-accent)]"
              />
              <div className="max-h-72 overflow-y-auto">
                {filteredLangs.map((lang) => {
                  const isActive = lang.id === language;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        onChangeLanguage(lang.id);
                        onToggleDropdown(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-3 py-1.5 text-left text-[13px] transition-colors duration-120 ${
                        isActive
                          ? 'bg-[var(--ct-surface)] text-[var(--ct-accent)]'
                          : 'text-[var(--ct-secondary)] hover:bg-[var(--ct-surface)] hover:text-[var(--ct-text)]'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {isActive && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
                {filteredLangs.length === 0 && (
                  <div className="px-3 py-2 text-[12px] text-[var(--ct-muted)]">
                    no match
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ct-border)] sm:inline-block"
        />

        {/* Mode selector */}
        <div className="flex items-center gap-3.5" role="group" aria-label="Test mode">
          {(['time', 'words'] as const).map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                disabled={disabled}
                onClick={() => {
                  setCustomOpen(false);
                  onChangeMode(m);
                }}
                className={`cursor-pointer transition-colors duration-120 ${
                  active
                    ? 'font-medium text-[var(--ct-accent)]'
                    : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ct-border)] sm:inline-block"
        />

        {/* Time or Word count selector */}
        {mode === 'time' ? (
          <div className="flex items-center gap-3.5" role="group" aria-label="Duration">
            {DURATIONS.map((d) => {
              const active = duration === d;
              return (
                <button
                  key={d}
                  type="button"
                  disabled={disabled}
                  onClick={() => onChangeDuration(d)}
                  className={`cursor-pointer transition-colors duration-120 ${
                    active
                      ? 'font-medium text-[var(--ct-accent)]'
                      : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
                  }`}
                >
                  {d}s
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-3.5" role="group" aria-label="Word count">
            {WORD_PRESETS.map((count) => {
              const active = wordCount === count && !customOpen;
              return (
                <button
                  key={count}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setCustomOpen(false);
                    onChangeWordCount(count);
                  }}
                  className={`cursor-pointer transition-colors duration-120 ${
                    active
                      ? 'font-medium text-[var(--ct-accent)]'
                      : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
                  }`}
                >
                  {count}
                </button>
              );
            })}
            {customOpen ? (
              <input
                ref={customInputRef}
                type="number"
                min={1}
                max={500}
                value={customValue}
                onChange={(e) => setCustomValue(e.target.value)}
                onBlur={applyCustomWords}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    applyCustomWords();
                  } else if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    setCustomOpen(false);
                  }
                }}
                aria-label="Custom word count"
                className="w-16 rounded-[6px] border border-[var(--ct-accent)] bg-[var(--ct-surface)] px-2 py-0.5 text-[13px] text-[var(--ct-text)] tabular-nums outline-none"
              />
            ) : (
              <button
                type="button"
                disabled={disabled}
                onClick={() => setCustomOpen(true)}
                className={`cursor-pointer transition-colors duration-120 ${
                  !isPresetWordCount
                    ? 'font-medium text-[var(--ct-accent)]'
                    : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
                }`}
              >
                {!isPresetWordCount ? `custom (${wordCount})` : 'custom'}
              </button>
            )}
          </div>
        )}

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ct-border)] sm:inline-block"
        />

        {/* Difficulty selector */}
        <div className="flex items-center gap-3.5" role="group" aria-label="Difficulty">
          {DIFFICULTIES.map((diff) => {
            const active = difficulty === diff;
            return (
              <button
                key={diff}
                type="button"
                disabled={disabled}
                onClick={() => onChangeDifficulty(diff)}
                className={`cursor-pointer transition-colors duration-120 ${
                  active
                    ? 'font-medium text-[var(--ct-accent)]'
                    : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
                }`}
              >
                {diff}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ct-border)] sm:inline-block"
        />

        {/* Punctuation & Numbers toggles */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={disabled}
            onClick={onTogglePunctuation}
            aria-pressed={punctuation}
            className={`cursor-pointer transition-colors duration-120 ${
              punctuation
                ? 'font-medium text-[var(--ct-accent)]'
                : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
            }`}
          >
            punctuation
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={onToggleNumbers}
            aria-pressed={numbers}
            className={`cursor-pointer transition-colors duration-120 ${
              numbers
                ? 'font-medium text-[var(--ct-accent)]'
                : 'text-[var(--ct-muted)] hover:text-[var(--ct-text)]'
            }`}
          >
            numbers
          </button>
        </div>
      </div>
    </div>
  );
}
