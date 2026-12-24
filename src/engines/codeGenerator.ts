import type {
  CodeGenerator,
  Difficulty,
  LanguageId,
  TestMode,
} from '@/types';
import { javascriptGenerator } from '@/generators/javascript';
import { typescriptGenerator } from '@/generators/typescript';
import { pythonGenerator } from '@/generators/python';
import { phpGenerator } from '@/generators/php';
import { javaGenerator } from '@/generators/java';
import { cGenerator } from '@/generators/c';
import { cppGenerator } from '@/generators/cpp';
import { csharpGenerator } from '@/generators/csharp';
import { goGenerator } from '@/generators/go';
import { rustGenerator } from '@/generators/rust';
import { htmlGenerator } from '@/generators/html';
import { cssGenerator } from '@/generators/css';
import { sqlGenerator } from '@/generators/sql';
import { rubyGenerator } from '@/generators/ruby';
import { kotlinGenerator } from '@/generators/kotlin';

const GENERATORS: Record<LanguageId, CodeGenerator> = {
  javascript: javascriptGenerator,
  typescript: typescriptGenerator,
  python: pythonGenerator,
  php: phpGenerator,
  java: javaGenerator,
  c: cGenerator,
  cpp: cppGenerator,
  csharp: csharpGenerator,
  go: goGenerator,
  rust: rustGenerator,
  html: htmlGenerator,
  css: cssGenerator,
  sql: sqlGenerator,
  ruby: rubyGenerator,
  kotlin: kotlinGenerator,
};

export function getMinLengthForDuration(durationSeconds: number): number {
  // ~600 chars/min * duration + buffer so fast typists don't run out
  return Math.max(220, Math.round(durationSeconds * 12));
}

export function countCodeWords(code: string): number {
  const trimmed = code.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function trimCodeToWordCount(code: string, targetWords: number): string {
  const limit = Math.max(1, Math.floor(targetWords));
  let words = 0;
  let inWord = false;

  for (let i = 0; i < code.length; i++) {
    const isSpace = /\s/.test(code[i] ?? '');
    if (!isSpace && !inWord) {
      inWord = true;
      words++;
    } else if (isSpace && inWord) {
      inWord = false;
      if (words === limit) {
        return code.slice(0, i);
      }
    }
  }

  return code.trimEnd();
}

export function generateCode(params: {
  language: LanguageId;
  difficulty: Difficulty;
  punctuation: boolean;
  numbers: boolean;
  durationSeconds: number;
  mode?: TestMode;
  wordCount?: number;
}): string {
  const generator = GENERATORS[params.language];
  if (params.mode === 'words') {
    const targetWords = Math.max(1, Math.min(500, Math.floor(params.wordCount ?? 25)));
    let code = generator.generate({
      difficulty: params.difficulty,
      punctuation: params.punctuation,
      numbers: params.numbers,
      minLength: Math.max(120, targetWords * 10),
    });

    let guard = 0;
    while (countCodeWords(code) < targetWords && guard < 10) {
      guard++;
      code +=
        '\n' +
        generator.generate({
          difficulty: params.difficulty,
          punctuation: params.punctuation,
          numbers: params.numbers,
          minLength: Math.max(120, (targetWords - countCodeWords(code)) * 10),
        });
    }

    return trimCodeToWordCount(code, targetWords);
  }

  return generator.generate({
    difficulty: params.difficulty,
    punctuation: params.punctuation,
    numbers: params.numbers,
    minLength: getMinLengthForDuration(params.durationSeconds),
  });
}
