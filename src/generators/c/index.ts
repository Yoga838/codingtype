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
    `int ${v1} = ${val};\nconst char *${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `if (${v1} > ${numOrVar(o, 0, 10)}) {\n    printf("%s\\n", ${v2});\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2, v3] = pickDistinct(IDENTIFIERS.vars, 3);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `int ${fn}(const int *${v1}, int ${v2}) {\n    int ${v3} = 0;\n    for (int i = 0; i < ${v2}; i++) {\n        ${v3} += ${v1}[i];\n    }\n    return ${v3};\n}`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `typedef struct {\n    int ${f1};\n    const char *label;\n} ${cls};\n\nvoid update(${cls} *${v1}, int ${v2}) {\n    if (${v1} != NULL) {\n        ${v1}->${f1} = ${v2};\n    }\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `void *${fn}(void *${v1}, size_t ${v2}) {\n    char *ptr = (char *)malloc(${v2});\n    if (!ptr) return NULL;\n    memcpy(ptr, ${v1}, ${v2});\n    return ptr;\n}`,
  ]);
}

export const cGenerator: CodeGenerator = {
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
