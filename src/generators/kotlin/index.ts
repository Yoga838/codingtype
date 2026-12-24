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
    `val ${v1} = ${val}\nvar ${v2} = "${pick(IDENTIFIERS.strings)}"`,
    `fun ${fn}(${v1}: String): Boolean {\n    return ${v1}.isNotEmpty()\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `data class ${cls}(val ${f1}: String, val active: Boolean)\n\nval ${v1} = ${v2}.filter { it.active }.map { it.${f1} }`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `suspend fun ${fn}(${v1}: String?): Result<String> {\n    val ${v2} = ${v1} ?: return Result.failure(IllegalArgumentException("empty"))\n    return Result.success(${v2}.trim())\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `inline fun <T, R> List<T>.${fn}(${v1}: (T) -> Boolean, ${v2}: (T) -> R): List<R> {\n    return asSequence().filter(${v1}).map(${v2}).toList()\n}`,
  ]);
}

export const kotlinGenerator: CodeGenerator = {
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
