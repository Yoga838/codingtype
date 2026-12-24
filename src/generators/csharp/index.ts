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
  const val = numOrVar(o, 1, 50);

  return pick([
    `var ${v1} = ${val};\nstring ${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `if (!string.IsNullOrEmpty(${v2})) {\n    Console.WriteLine(${v2});\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `var ${v1} = new List<string>();\nforeach (var item in ${v2}) {\n    if (item != null) {\n        ${v1}.Add(item);\n    }\n}`,
    `bool ${fn}(string ${v1}) => !string.IsNullOrWhiteSpace(${v1});`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `public class ${cls} {\n    private readonly List<string> _${v1} = new();\n\n    public async Task<string?> ${fn}(string ${v2}) {\n        await Task.Yield();\n        return _${v1}.FirstOrDefault(x => x == ${v2});\n    }\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `public IEnumerable<T> ${fn}<T>(IEnumerable<T> ${v1}, Func<T, bool> ${v2}) where T : notnull {\n    return ${v1}.Where(${v2}).ToList();\n}`,
  ]);
}

export const csharpGenerator: CodeGenerator = {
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
