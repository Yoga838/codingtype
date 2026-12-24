import { DEFAULT_SETTINGS, LANGUAGES, THEMES } from '@/themes/themes';
import type {
  Difficulty,
  DurationOption,
  FontSize,
  LanguageId,
  TestMode,
  TestSettings,
  ThemeId,
} from '@/types';

const STORAGE_KEY = 'codetype.settings.v1';

const VALID_MODES = new Set<TestMode>(['time', 'words']);
const VALID_DURATIONS = new Set<DurationOption>([15, 30, 60, 120]);
const VALID_DIFFICULTIES = new Set<Difficulty>([
  'easy',
  'medium',
  'hard',
  'expert',
]);
const VALID_FONT_SIZES = new Set<FontSize>([16, 20, 24, 28]);
const VALID_LANGUAGES = new Set<LanguageId>(LANGUAGES.map((l) => l.id));
const VALID_THEMES = new Set<ThemeId>(Object.keys(THEMES) as ThemeId[]);

export function loadSettings(): TestSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<TestSettings>;

    return {
      language:
        parsed.language && VALID_LANGUAGES.has(parsed.language)
          ? parsed.language
          : DEFAULT_SETTINGS.language,
      mode:
        parsed.mode && VALID_MODES.has(parsed.mode)
          ? parsed.mode
          : DEFAULT_SETTINGS.mode,
      duration:
        parsed.duration && VALID_DURATIONS.has(parsed.duration)
          ? parsed.duration
          : DEFAULT_SETTINGS.duration,
      wordCount:
        typeof parsed.wordCount === 'number' &&
        Number.isInteger(parsed.wordCount) &&
        parsed.wordCount >= 1 &&
        parsed.wordCount <= 500
          ? parsed.wordCount
          : DEFAULT_SETTINGS.wordCount,
      difficulty:
        parsed.difficulty && VALID_DIFFICULTIES.has(parsed.difficulty)
          ? parsed.difficulty
          : DEFAULT_SETTINGS.difficulty,
      theme:
        parsed.theme && VALID_THEMES.has(parsed.theme)
          ? parsed.theme
          : DEFAULT_SETTINGS.theme,
      fontSize:
        parsed.fontSize && VALID_FONT_SIZES.has(parsed.fontSize)
          ? parsed.fontSize
          : DEFAULT_SETTINGS.fontSize,
      punctuation:
        typeof parsed.punctuation === 'boolean'
          ? parsed.punctuation
          : DEFAULT_SETTINGS.punctuation,
      numbers:
        typeof parsed.numbers === 'boolean'
          ? parsed.numbers
          : DEFAULT_SETTINGS.numbers,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: TestSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
