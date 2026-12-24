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
    `${v1} = ${val}\n${v2} = "${pick(IDENTIFIERS.strings)}"\nif ${v1}:\n    print(${v2})`,
    `def ${fn}(${v1}):\n    if ${v1} is None:\n        return "${pick(IDENTIFIERS.strings)}"\n    return ${v1}`,
  ]);
}

function makeMedium(o: CodeGeneratorOptions): string {
  const [v1, v2, v3] = pickDistinct(IDENTIFIERS.vars, 3);
  const f1 = pick(IDENTIFIERS.fields);
  const val = numOrVar(o, 1, 20);

  return pick([
    `${v1} = {"${f1}": ${val}, "status": "${pick(IDENTIFIERS.strings)}"}\nfor item in ${v2}:\n    if item.get("${f1}"):\n        ${v3}.append(item)`,
    `${v1} = [item for item in ${v2} if item != "${pick(IDENTIFIERS.strings)}"]\n${v3} = len(${v1})`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `class ${cls}:\n    def __init__(self, ${v1}):\n        self.${f1} = ${v1}\n\n    def resolve(self, ${v2}):\n        return self.${f1} or ${v2}`,
    `async def ${fn}(${v1}):\n    try:\n        ${v2} = await fetch(${v1})\n        return ${v2}\n    except ValueError:\n        return None`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `from typing import TypeVar, Generic\n\nT = TypeVar("T")\n\ndef ${fn}(${v1}: list[T], ${v2}: str = "${f1}") -> dict[str, T]:\n    return {${v2}: item for item in ${v1}}`,
    `def ${fn}(*args, **kwargs):\n    ${v1} = {k: v for k, v in kwargs.items() if v is not None}\n    return [arg for arg in args if arg in ${v1}]`,
  ]);
}

export const pythonGenerator: CodeGenerator = {
  generate(options) {
    return buildSnippetsToLength(options, () => {
      switch (options.difficulty) {
        case 'easy':
          return makeEasy(options);
        case 'medium':
          return makeMedium(options);
        case 'hard':
          return makeHard();
        case 'expert':
          return makeExpert();
      }
    });
  },
};
