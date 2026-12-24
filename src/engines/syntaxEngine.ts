import { createHighlighter, type Highlighter } from 'shiki';
import { LANGUAGES, THEMES } from '@/themes/themes';
import type { LanguageId, ThemeId } from '@/types';

const SHIKI_THEMES = [
  'catppuccin-mocha',
  'github-light',
  'dracula',
] as const;

const THEME_MAP: Record<ThemeId, (typeof SHIKI_THEMES)[number]> = {
  dark: 'catppuccin-mocha',
  midnight: 'catppuccin-mocha',
  light: 'github-light',
  dracula: 'dracula',
};

let highlighterPromise: Promise<Highlighter> | null = null;
let cachedHighlighter: Highlighter | null = null;
const loadedLangs = new Set<string>();

async function getHighlighter(): Promise<Highlighter> {
  if (cachedHighlighter) return cachedHighlighter;
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [...SHIKI_THEMES],
      langs: ['javascript'],
    }).then((h) => {
      loadedLangs.add('javascript');
      cachedHighlighter = h;
      return h;
    });
  }
  return highlighterPromise;
}

export function createFallbackCharColors(
  code: string,
  themeId: ThemeId,
): string[] {
  const defaultColor = THEMES[themeId].text;
  return new Array<string>(code.length).fill(defaultColor);
}

export async function tokenizeCodeToCharColors(
  code: string,
  languageId: LanguageId,
  themeId: ThemeId,
): Promise<string[]> {
  const fallbackColor = THEMES[themeId].text;
  const langMeta = LANGUAGES.find((l) => l.id === languageId);
  const shikiLang = langMeta?.shikiLang ?? 'javascript';
  const shikiTheme = THEME_MAP[themeId];

  try {
    const highlighter = await getHighlighter();
    if (!loadedLangs.has(shikiLang)) {
      await highlighter.loadLanguage(
        shikiLang as Parameters<Highlighter['loadLanguage']>[0],
      );
      loadedLangs.add(shikiLang);
    }

    const { tokens } = highlighter.codeToTokens(code, {
      lang: shikiLang as Parameters<Highlighter['codeToTokens']>[1]['lang'],
      theme: shikiTheme,
    });

    const colors: string[] = [];
    for (let lineIdx = 0; lineIdx < tokens.length; lineIdx++) {
      const line = tokens[lineIdx] ?? [];
      for (const token of line) {
        let color = token.color ?? fallbackColor;
        // design.md: Dracula overrides comment #6272a4 -> #B0B8D1 for contrast
        if (
          themeId === 'dracula' &&
          color.toLowerCase() === '#6272a4'
        ) {
          color = '#B0B8D1';
        }
        for (let i = 0; i < token.content.length; i++) {
          colors.push(color);
        }
      }
      if (lineIdx < tokens.length - 1) {
        colors.push(fallbackColor); // '\n'
      }
    }

    // Guarantee exact length match with `code`
    while (colors.length < code.length) {
      colors.push(fallbackColor);
    }
    if (colors.length > code.length) {
      colors.length = code.length;
    }

    return colors;
  } catch {
    return createFallbackCharColors(code, themeId);
  }
}
