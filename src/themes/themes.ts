import type { LanguageMeta, TestSettings, ThemeId } from '@/types';

export interface ThemeTokens {
  id: ThemeId;
  label: string;
  bg: string;
  surface: string;
  elevated: string;
  text: string;
  secondary: string;
  untyped: string;
  muted: string;
  border: string;
  accent: string;
  success: string;
  error: string;
  errorBg: string;
  cursor: string;
}

export const THEMES: Record<ThemeId, ThemeTokens> = {
  dark: {
    id: 'dark',
    label: 'dark',
    bg: '#17191D',
    surface: '#202329',
    elevated: '#282C34',
    text: '#D1D5DB',
    secondary: '#858B98',
    untyped: '#858B98',
    muted: '#646B78',
    border: '#30343D',
    accent: '#E5C76B',
    success: '#A6E3A1',
    error: '#F38BA8',
    errorBg: 'rgba(243, 139, 168, 0.22)',
    cursor: '#E5C76B',
  },
  light: {
    id: 'light',
    label: 'light',
    bg: '#F5F5F2',
    surface: '#FFFFFF',
    elevated: '#ECEDE9',
    text: '#30343B',
    secondary: '#686E77',
    untyped: '#686E77',
    muted: '#9A9FA6',
    border: '#E0E2DE',
    accent: '#B18B32',
    success: '#438B62',
    error: '#C23A52',
    errorBg: 'rgba(194, 58, 82, 0.16)',
    cursor: '#B18B32',
  },
  midnight: {
    id: 'midnight',
    label: 'midnight',
    bg: '#0D1117',
    surface: '#161B22',
    elevated: '#1F2630',
    text: '#C9D1D9',
    secondary: '#7D8590',
    untyped: '#7D8590',
    muted: '#545D68',
    border: '#2A313C',
    accent: '#7AA2F7',
    success: '#9ECE6A',
    error: '#FF7B93',
    errorBg: 'rgba(255, 123, 147, 0.22)',
    cursor: '#7AA2F7',
  },
  dracula: {
    id: 'dracula',
    label: 'dracula',
    bg: '#282A36',
    surface: '#21222C',
    elevated: '#44475A',
    text: '#F8F8F2',
    secondary: '#9AA0BC',
    untyped: '#9AA0BC',
    muted: '#6272A4',
    border: '#44475A',
    accent: '#BD93F9',
    success: '#50FA7B',
    error: '#FF6E6E',
    errorBg: 'rgba(255, 110, 110, 0.22)',
    cursor: '#BD93F9',
  },
};

export const LANGUAGES: LanguageMeta[] = [
  { id: 'javascript', label: 'JavaScript', shikiLang: 'javascript' },
  { id: 'typescript', label: 'TypeScript', shikiLang: 'typescript' },
  { id: 'python', label: 'Python', shikiLang: 'python' },
  { id: 'php', label: 'PHP', shikiLang: 'php' },
  { id: 'java', label: 'Java', shikiLang: 'java' },
  { id: 'c', label: 'C', shikiLang: 'c' },
  { id: 'cpp', label: 'C++', shikiLang: 'cpp' },
  { id: 'csharp', label: 'C#', shikiLang: 'csharp' },
  { id: 'go', label: 'Go', shikiLang: 'go' },
  { id: 'rust', label: 'Rust', shikiLang: 'rust' },
  { id: 'html', label: 'HTML', shikiLang: 'html' },
  { id: 'css', label: 'CSS', shikiLang: 'css' },
  { id: 'sql', label: 'SQL', shikiLang: 'sql' },
  { id: 'ruby', label: 'Ruby', shikiLang: 'ruby' },
  { id: 'kotlin', label: 'Kotlin', shikiLang: 'kotlin' },
];

export const DEFAULT_SETTINGS: TestSettings = {
  language: 'javascript',
  mode: 'time',
  duration: 30,
  wordCount: 25,
  difficulty: 'medium',
  theme: 'dark',
  fontSize: 20,
  punctuation: true,
  numbers: true,
};

export function applyThemeToDocument(themeId: ThemeId): void {
  const t = THEMES[themeId];
  const root = document.documentElement;
  root.setAttribute('data-theme', themeId);
  root.style.setProperty('--ct-bg', t.bg);
  root.style.setProperty('--ct-surface', t.surface);
  root.setAttribute('style', [
    `--ct-bg: ${t.bg}`,
    `--ct-surface: ${t.surface}`,
    `--ct-elevated: ${t.elevated}`,
    `--ct-text: ${t.text}`,
    `--ct-secondary: ${t.secondary}`,
    `--ct-untyped: ${t.untyped}`,
    `--ct-muted: ${t.muted}`,
    `--ct-border: ${t.border}`,
    `--ct-accent: ${t.accent}`,
    `--ct-success: ${t.success}`,
    `--ct-error: ${t.error}`,
    `--ct-error-bg: ${t.errorBg}`,
    `--ct-cursor: ${t.cursor}`,
  ].join('; '));
}
