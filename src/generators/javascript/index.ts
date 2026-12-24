import type { CodeGenerator, CodeGeneratorOptions } from '@/types';
import {
  buildSnippetsToLength,
  IDENTIFIERS,
  numOrVar,
  pick,
  pickDistinct,
} from '@/generators/shared/random';

function semi(o: CodeGeneratorOptions): string {
  return o.punctuation ? ';' : '';
}

function makeEasy(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);
  const str = pick(IDENTIFIERS.strings);
  const val = numOrVar(o, 0, 50);
  const s = semi(o);

  return pick([
    `let ${v1} = ${val}${s}\nconst ${v2} = "${str}"${s}`,
    `function ${fn}(${v1}) {\n  if (${v1}) {\n    return ${v1}${s}\n  }\n  return "${str}"${s}\n}`,
    `const ${v1} = ${val}${s}\nif (${v1} === ${val}) {\n  console.log("${str}")${s}\n}`,
  ]);
}

function makeMedium(o: CodeGeneratorOptions): string {
  const [v1, v2, v3] = pickDistinct(IDENTIFIERS.vars, 3);
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const fn = pick(IDENTIFIERS.funcs);
  const val = numOrVar(o, 1, 30);
  const s = semi(o);

  return pick([
    `const ${v1} = { ${f1}: "${pick(IDENTIFIERS.strings)}", ${f2}: ${val} }${s}\nfor (const item of ${v2}) {\n  if (item.${f2}) {\n    ${v3} += item.${f2}${s}\n  }\n}`,
    `const ${v1} = ${v2}.filter((item) => item.${f1} !== "${pick(IDENTIFIERS.strings)}")${s}\nconst ${v3} = ${v1}.map((item) => item.${f2})${s}`,
    `function ${fn}(${v1}, ${v2}) {\n  let ${v3} = ${numOrVar(o, 0, 10)}${s}\n  while (${v3} < ${v1}) {\n    ${v3} += ${v2}${s}\n  }\n  return ${v3}${s}\n}`,
  ]);
}

function makeHard(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);
  const f1 = pick(IDENTIFIERS.fields);
  const s = semi(o);

  return pick([
    `async function ${fn}(${v1}) {\n  try {\n    const ${v2} = await fetch(${v1})${s}\n    return await ${v2}.json()${s}\n  } catch (err) {\n    console.error(err)${s}\n    return null${s}\n  }\n}`,
    `class ${cls} {\n  constructor(${v1}) {\n    this.${f1} = ${v1}${s}\n  }\n  resolve(${v2}) {\n    return this.${f1} && ${v2}.${f1}${s}\n  }\n}`,
  ]);
}

function makeExpert(o: CodeGeneratorOptions): string {
  const [v1, v2, v3] = pickDistinct(IDENTIFIERS.vars, 3);
  const fn = pick(IDENTIFIERS.funcs);
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const s = semi(o);

  return pick([
    `const ${fn} = (${v1}) => async (${v2}) => {\n  const ${v3} = ${v1}.reduce((acc, item) => ({\n    ...acc,\n    [item.${f1}]: item.${f2} ?? ${v2}\n  }), {})${s}\n  return Object.entries(${v3})${s}\n}${s}`,
    `function ${fn}(${v1}, { ${f1}, ${f2} } = {}) {\n  return Promise.all(\n    ${v1}.map(async (entry) => entry?.${f1} ?? ${f2})\n  )${s}\n}`,
  ]);
}

export const javascriptGenerator: CodeGenerator = {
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
