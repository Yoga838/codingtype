export type LanguageId =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'php'
  | 'java'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'go'
  | 'rust'
  | 'html'
  | 'css'
  | 'sql'
  | 'ruby'
  | 'kotlin';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type ThemeId = 'dark' | 'light' | 'midnight' | 'dracula';

export type FontSize = 16 | 20 | 24 | 28;

export type DurationOption = 15 | 30 | 60 | 120;

export type TestMode = 'time' | 'words';

export interface LanguageMeta {
  id: LanguageId;
  label: string;
  shikiLang: string;
}

export interface TestSettings {
  language: LanguageId;
  mode: TestMode;
  duration: DurationOption;
  wordCount: number;
  difficulty: Difficulty;
  theme: ThemeId;
  fontSize: FontSize;
  punctuation: boolean;
  numbers: boolean;
}

export interface TypingState {
  target: string;
  input: string;
  cursor: number;
  errors: number;
  totalKeystrokes: number;
  correctKeystrokes: number;
  started: boolean;
  completed: boolean;
  /** Cursor index immediately after auto-indent; Tab here is ignored. */
  autoIndentCursor: number | null;
}

export interface WpmSample {
  second: number;
  wpm: number;
  rawWpm: number;
}

export interface TypingStats {
  netWpm: number;
  rawWpm: number;
  accuracy: number;
  errors: number;
  correctCharacters: number;
  totalCharacters: number;
  consistency: number;
}

export interface TestResult extends TypingStats {
  mode: TestMode;
  duration: number;
  wordCount?: number;
  elapsedSeconds: number;
  language: LanguageId;
  difficulty: Difficulty;
  samples: WpmSample[];
  timestamp: number;
}

export interface CodeGeneratorOptions {
  difficulty: Difficulty;
  punctuation: boolean;
  numbers: boolean;
  minLength: number;
}

export interface CodeGenerator {
  generate(options: CodeGeneratorOptions): string;
}

export interface SyntaxTokenChar {
  char: string;
  color: string;
}
