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
    `$${v1} = ${val};\n$${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `function ${fn}($${v1}) {\n    if ($${v1}) {\n        return $${v1};\n    }\n    return "${pick(IDENTIFIERS.strings)}";\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2, v3] = pickDistinct(IDENTIFIERS.vars, 3);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `$${v1} = ["${f1}" => "${pick(IDENTIFIERS.strings)}", "valid" => true];\nforeach ($${v2} as $item) {\n    if ($item["${f1}"]) {\n        $${v3}[] = $item;\n    }\n}`,
    `$${v1} = array_filter($${v2}, fn($item) => $item !== null);\n$${v3} = count($${v1});`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `class ${cls} {\n    private array $${v1} = [];\n\n    public function __construct(string $${f1}) {\n        $this->${v1}["${f1}"] = $${f1};\n    }\n\n    public function get(string $${v2}): ?string {\n        return $this->${v1}[$${v2}] ?? null;\n    }\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `interface ${cls}Interface {\n    public function ${fn}(array $${v1}): array;\n}\n\nreadonly class ${cls} implements ${cls}Interface {\n    public function ${fn}(array $${v1}): array {\n        return array_map(fn($${v2}) => $${v2}, $${v1});\n    }\n}`,
  ]);
}

export const phpGenerator: CodeGenerator = {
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
