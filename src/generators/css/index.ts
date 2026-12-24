import type { CodeGenerator, CodeGeneratorOptions } from '@/types';
import {
  buildSnippetsToLength,
  IDENTIFIERS,
  numOrVar,
  pick,
  pickDistinct,
} from '@/generators/shared/random';

function px(o: CodeGeneratorOptions, min = 8, max = 32): string {
  return o.numbers ? `${numOrVar(o, min, max)}px` : 'auto';
}

function makeEasy(o: CodeGeneratorOptions): string {
  const s1 = pick(IDENTIFIERS.strings);
  const pad = px(o, 8, 24);

  return pick([
    `.${s1} {\n  display: flex;\n  padding: ${pad};\n  color: var(--text);\n}`,
    `.btn-${s1} {\n  border: none;\n  cursor: pointer;\n}`,
  ]);
}

function makeMedium(o: CodeGeneratorOptions): string {
  const [s1, s2] = pickDistinct(IDENTIFIERS.strings, 2);
  const gap = px(o, 8, 20);
  const rad = px(o, 4, 12);

  return pick([
    `.${s1}-grid {\n  display: grid;\n  gap: ${gap};\n  border-radius: ${rad};\n  background-color: var(--surface);\n}`,
    `.${s2}:hover {\n  color: var(--accent);\n  border-color: var(--border);\n}`,
  ]);
}

function makeHard(o: CodeGeneratorOptions): string {
  const s1 = pick(IDENTIFIERS.strings);
  const ms = o.numbers ? `${numOrVar(o, 120, 250)}ms` : '0s';

  return pick([
    `.${s1}-panel {\n  display: flex;\n  flex-direction: column;\n  transition: opacity ${ms} ease, transform ${ms} ease;\n}\n\n.${s1}-panel:focus-within {\n  outline: solid var(--accent);\n}`,
  ]);
}

function makeExpert(o: CodeGeneratorOptions): string {
  const s1 = pick(IDENTIFIERS.strings);
  const minW = o.numbers ? `${numOrVar(o, 240, 320)}px` : 'min-content';

  return pick([
    `@media (prefers-reduced-motion: reduce) {\n  .${s1} {\n    transition: none;\n    animation: none;\n  }\n}\n\n.${s1}-layout {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(${minW}, 1fr));\n}`,
  ]);
}

export const cssGenerator: CodeGenerator = {
  generate(options) {
    return buildSnippetsToLength(options, () => {
      switch (options.difficulty) {
        case 'easy':
          return makeEasy(options);
        case 'medium':
          return makeMedium(options);
        case 'hard':
          return makeHard(options);
        case 'expert':
          return makeExpert(options);
      }
    });
  },
};
