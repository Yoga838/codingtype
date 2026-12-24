import { useCallback, useEffect, useRef, useState } from 'react';
import { ConfigBar } from '@/components/controls/ConfigBar';
import { SettingsModal } from '@/components/controls/SettingsModal';
import { AboutModal } from '@/components/controls/AboutModal';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ResultScreen } from '@/components/results/ResultScreen';
import { TypingArea } from '@/components/typing/TypingArea';
import { generateCode } from '@/engines/codeGenerator';
import {
  calculateNetWpm,
  calculateRawWpm,
  calculateTypingStats,
} from '@/engines/statisticsEngine';
import {
  createFallbackCharColors,
  tokenizeCodeToCharColors,
} from '@/engines/syntaxEngine';
import { createTimerEngine, type TimerEngine } from '@/engines/timerEngine';
import {
  backspace,
  countCorrectCharacters,
  createTypingState,
  insertText,
} from '@/engines/typingEngine';
import {
  appendHistory,
  updatePersonalBest,
} from '@/storage/historyStorage';
import { loadSettings, saveSettings } from '@/storage/settingsStorage';
import { applyThemeToDocument } from '@/themes/themes';
import type {
  Difficulty,
  DurationOption,
  FontSize,
  LanguageId,
  TestMode,
  TestResult,
  TestSettings,
  ThemeId,
  TypingState,
  WpmSample,
} from '@/types';

function generateTarget(s: TestSettings): string {
  return generateCode({
    language: s.language,
    difficulty: s.difficulty,
    punctuation: s.punctuation,
    numbers: s.numbers,
    durationSeconds: s.duration,
    mode: s.mode,
    wordCount: s.wordCount,
  });
}

export function App() {
  const [settings, setSettings] = useState<TestSettings>(() => {
    const loaded = loadSettings();
    applyThemeToDocument(loaded.theme);
    return loaded;
  });

  const [typingState, setTypingState] = useState<TypingState>(() =>
    createTypingState(generateTarget(settings)),
  );
  const [charColors, setCharColors] = useState<string[]>(() =>
    createFallbackCharColors(typingState.target, settings.theme),
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    settings.duration,
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [liveWpm, setLiveWpm] = useState<number>(0);
  const [result, setResult] = useState<TestResult | null>(null);
  const [isNewBest, setIsNewBest] = useState(false);

  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const stateRef = useRef(typingState);
  stateRef.current = typingState;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const samplesRef = useRef<WpmSample[]>([]);
  const lastSampleSecondRef = useRef(0);
  const finishedRef = useRef(false);
  const timerRef = useRef<TimerEngine | null>(null);

  const finishTest = useCallback((elapsedSeconds: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timerRef.current?.stop();

    const current = stateRef.current;
    const s = settingsRef.current;
    const stats = calculateTypingStats(
      current,
      Math.max(1, elapsedSeconds),
      samplesRef.current,
    );

    const finalResult: TestResult = {
      ...stats,
      mode: s.mode,
      duration: s.duration,
      wordCount: s.mode === 'words' ? s.wordCount : undefined,
      elapsedSeconds: Math.round(elapsedSeconds * 10) / 10,
      language: s.language,
      difficulty: s.difficulty,
      samples: [...samplesRef.current],
      timestamp: Date.now(),
    };

    appendHistory(finalResult);
    const pb = updatePersonalBest(finalResult);
    setIsNewBest(pb.isNewBest);
    setResult(finalResult);
  }, []);

  // Initialize / update timer callbacks
  useEffect(() => {
    const timer = createTimerEngine(
      settings.mode === 'time' ? settings.duration : null,
      {
        onTick: (remaining, elapsed) => {
          setRemainingSeconds(remaining);
          setElapsedSeconds(elapsed);
          const current = stateRef.current;
          const correctChars = countCorrectCharacters(
            current.target,
            current.input,
          );
          const wpm = calculateNetWpm(correctChars, elapsed);
          setLiveWpm(wpm);

          const wholeSec = Math.floor(elapsed);
          if (wholeSec >= 2 && wholeSec - lastSampleSecondRef.current >= 2) {
            lastSampleSecondRef.current = wholeSec;
            samplesRef.current.push({
              second: wholeSec,
              wpm,
              rawWpm: calculateRawWpm(current.totalKeystrokes, elapsed),
            });
          }
        },
        onComplete: (elapsed) => {
          finishTest(elapsed);
        },
      },
    );

    timerRef.current = timer;
    return () => {
      timer.stop();
    };
  }, [settings.mode, settings.duration, finishTest]);

  // Apply theme & persist settings
  useEffect(() => {
    applyThemeToDocument(settings.theme);
    saveSettings(settings);
  }, [settings]);

  // Syntax highlight only when target, language, or theme changes
  useEffect(() => {
    let cancelled = false;
    setCharColors(
      createFallbackCharColors(typingState.target, settings.theme),
    );
    tokenizeCodeToCharColors(
      typingState.target,
      settings.language,
      settings.theme,
    ).then((colors) => {
      if (!cancelled) {
        setCharColors(colors);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [typingState.target, settings.language, settings.theme]);

  const resetSession = useCallback(
    (targetCode: string, nextDuration?: DurationOption, nextMode?: TestMode) => {
      const dur = nextDuration ?? settingsRef.current.duration;
      const activeMode = nextMode ?? settingsRef.current.mode;
      timerRef.current?.reset(activeMode === 'time' ? dur : null);
      samplesRef.current = [];
      lastSampleSecondRef.current = 0;
      finishedRef.current = false;
      setRemainingSeconds(dur);
      setElapsedSeconds(0);
      setLiveWpm(0);
      setResult(null);
      setIsNewBest(false);
      setTypingState(createTypingState(targetCode));
    },
    [],
  );

  const handleRestartSameCode = useCallback(() => {
    resetSession(stateRef.current.target);
  }, [resetSession]);

  const handleNewTest = useCallback(
    (overrideSettings?: TestSettings) => {
      const s = overrideSettings ?? settingsRef.current;
      const nextCode = generateTarget(s);
      resetSession(nextCode, s.duration, s.mode);
    },
    [resetSession],
  );

  // Global keyboard shortcuts: Esc & Ctrl/Cmd+Enter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (settingsOpen) {
          setSettingsOpen(false);
          return;
        }
        if (aboutOpen) {
          setAboutOpen(false);
          return;
        }
        if (langDropdownOpen) {
          setLangDropdownOpen(false);
          return;
        }
        if (themeOpen) {
          setThemeOpen(false);
          return;
        }
        handleRestartSameCode();
        return;
      }

      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setSettingsOpen(false);
        setAboutOpen(false);
        setLangDropdownOpen(false);
        setThemeOpen(false);
        handleNewTest();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    settingsOpen,
    aboutOpen,
    langDropdownOpen,
    themeOpen,
    handleRestartSameCode,
    handleNewTest,
  ]);

  const handleInputText = useCallback(
    (text: string) => {
      if (finishedRef.current) return;
      const prev = stateRef.current;
      const next = insertText(prev, text);
      if (next === prev) return;

      if (!prev.started && next.started) {
        timerRef.current?.start();
      }

      stateRef.current = next;
      setTypingState(next);

      if (next.completed) {
        const elapsed = Math.max(
          0.5,
          timerRef.current?.getElapsedSeconds() ?? 0.5,
        );
        finishTest(elapsed);
      }
    },
    [finishTest],
  );

  const handleBackspace = useCallback(() => {
    if (finishedRef.current) return;
    const prev = stateRef.current;
    const next = backspace(prev);
    if (next === prev) return;
    stateRef.current = next;
    setTypingState(next);
  }, []);

  const updateSettingsAndRegenerate = (patch: Partial<TestSettings>) => {
    const next: TestSettings = { ...settings, ...patch };
    setSettings(next);
    handleNewTest(next);
  };

  const isRunning = typingState.started && result === null;
  const modalOpen =
    settingsOpen || aboutOpen || langDropdownOpen || themeOpen;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ct-bg)] text-[var(--ct-text)]">
      <Header
        activeTheme={settings.theme}
        themeOpen={themeOpen}
        onToggleTheme={setThemeOpen}
        onSelectTheme={(theme: ThemeId) =>
          setSettings((prev) => ({ ...prev, theme }))
        }
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
      />

      {result === null ? (
        <>
          <ConfigBar
            language={settings.language}
            mode={settings.mode}
            duration={settings.duration}
            wordCount={settings.wordCount}
            difficulty={settings.difficulty}
            punctuation={settings.punctuation}
            numbers={settings.numbers}
            disabled={isRunning}
            dropdownOpen={langDropdownOpen}
            onToggleDropdown={setLangDropdownOpen}
            onChangeLanguage={(language: LanguageId) =>
              updateSettingsAndRegenerate({ language })
            }
            onChangeMode={(mode: TestMode) =>
              updateSettingsAndRegenerate({ mode })
            }
            onChangeDuration={(duration: DurationOption) =>
              updateSettingsAndRegenerate({ duration })
            }
            onChangeWordCount={(wordCount: number) =>
              updateSettingsAndRegenerate({ wordCount })
            }
            onChangeDifficulty={(difficulty: Difficulty) =>
              updateSettingsAndRegenerate({ difficulty })
            }
            onTogglePunctuation={() =>
              updateSettingsAndRegenerate({
                punctuation: !settings.punctuation,
              })
            }
            onToggleNumbers={() =>
              updateSettingsAndRegenerate({ numbers: !settings.numbers })
            }
          />
          <TypingArea
            state={typingState}
            charColors={charColors}
            fontSize={settings.fontSize}
            mode={settings.mode}
            wordCount={settings.wordCount}
            remainingSeconds={remainingSeconds}
            elapsedSeconds={elapsedSeconds}
            liveWpm={liveWpm}
            modalOpen={modalOpen}
            onInputText={handleInputText}
            onBackspace={handleBackspace}
            onNewTest={() => handleNewTest()}
          />
        </>
      ) : (
        <ResultScreen
          result={result}
          isNewBest={isNewBest}
          onRestart={handleRestartSameCode}
          onNewTest={() => handleNewTest()}
          onChangeLanguage={() => {
            handleRestartSameCode();
            setLangDropdownOpen(true);
          }}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      <Footer />

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onChangeFontSize={(fontSize: FontSize) =>
          setSettings((prev) => ({ ...prev, fontSize }))
        }
        onChangeTheme={(theme: ThemeId) =>
          setSettings((prev) => ({ ...prev, theme }))
        }
        onTogglePunctuation={() =>
          updateSettingsAndRegenerate({ punctuation: !settings.punctuation })
        }
        onToggleNumbers={() =>
          updateSettingsAndRegenerate({ numbers: !settings.numbers })
        }
      />

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}
