import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { countCodeWords, generateCode } from '../../src/engines/codeGenerator.ts';
import { LANGUAGES } from '../../src/themes/themes.ts';
import type { Difficulty } from '../../src/types/index.ts';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

describe('codeGenerator', () => {
  it('generates non-empty code for all 15 languages and 4 difficulties', () => {
    assert.equal(LANGUAGES.length, 15);
    for (const lang of LANGUAGES) {
      for (const difficulty of DIFFICULTIES) {
        const code = generateCode({
          language: lang.id,
          difficulty,
          punctuation: true,
          numbers: true,
          durationSeconds: 30,
        });
        assert.ok(
          code.length >= 200,
          `${lang.id}/${difficulty} too short: ${code.length}`,
        );
      }
    }
  });

  it('respects numbers: false by omitting numeric literals in JS easy', () => {
    for (let i = 0; i < 10; i++) {
      const code = generateCode({
        language: 'javascript',
        difficulty: 'easy',
        punctuation: false,
        numbers: false,
        durationSeconds: 15,
      });
      assert.equal(
        /\b\d+\b/.test(code),
        false,
        `unexpected number in: ${code}`,
      );
    }
  });

  it('generates exact word counts for words mode presets and custom counts', () => {
    for (const target of [10, 25, 50, 100, 73]) {
      const code = generateCode({
        language: 'typescript',
        difficulty: 'medium',
        punctuation: true,
        numbers: true,
        durationSeconds: 30,
        mode: 'words',
        wordCount: target,
      });
      assert.equal(countCodeWords(code), target);
    }
  });
});
