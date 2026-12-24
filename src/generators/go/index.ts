import type { CodeGenerator, CodeGeneratorOptions } from '@/types';
import {
  buildSnippetsToLength,
  IDENTIFIERS,
  numOrVar,
  pick,
  pickDistinct,
} from '@/generators/shared/random';

function makeEasy(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);
  const val = numOrVar(o, 1, 50);

  return pick([
    `${v1} := ${val}\n${v2} := "${pick(IDENTIFIERS.strings)}"`,
    `func ${fn}(${v1} string) bool {\n\tif ${v1} == "" {\n\t\treturn false\n\t}\n\treturn true\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `type ${cls} struct {\n\tName string\n\t${f1} string\n}\n\nfor _, item := range ${v1} {\n\tif item.${f1} != "" {\n\t\t${v2} = append(${v2}, item)\n\t}\n}`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `func ${fn}(${v1} string) (string, error) {\n\tif ${v1} == "" {\n\t\treturn "", errors.New("empty")\n\t}\n\t${v2} := strings.TrimSpace(${v1})\n\treturn ${v2}, nil\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `func ${fn}[T comparable](${v1} []T, ${v2} T) bool {\n\tfor _, item := range ${v1} {\n\t\tif item == ${v2} {\n\t\t\treturn true\n\t\t}\n\t}\n\treturn false\n}`,
  ]);
}

export const goGenerator: CodeGenerator = {
  generate(options) {
    return buildSnippetsToLength(options, () => {
      switch (options.difficulty) {
        case 'easy':
          return makeEasy(options);
        case 'medium':
          return makeMedium();
        case 'hard':
          return makeHard();
        case 'expert':
          return makeExpert();
      }
    });
  },
};
