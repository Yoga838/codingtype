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
    `int ${v1} = ${val};\nString ${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `if (${v1} != null) {\n    System.out.println(${v1});\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `List<String> ${v1} = new ArrayList<>();\nfor (String item : ${v2}) {\n    if (!item.isEmpty()) {\n        ${v1}.add(item);\n    }\n}`,
    `public boolean ${fn}(String ${v1}) {\n    return ${v1} != null && !${v1}.isBlank();\n}`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `public class ${cls} {\n    private final String ${f1};\n\n    public ${cls}(String ${v1}) {\n        this.${f1} = ${v1};\n    }\n\n    public Optional<String> resolve(String ${v2}) {\n        return Optional.ofNullable(this.${f1});\n    }\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `public <T extends Comparable<T>> List<T> ${fn}(List<T> ${v1}, T ${v2}) {\n    return ${v1}.stream()\n        .filter(item -> item.compareTo(${v2}) > 0)\n        .toList();\n}`,
  ]);
}

export const javaGenerator: CodeGenerator = {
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
