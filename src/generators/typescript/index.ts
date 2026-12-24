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
  const val = numOrVar(o, 0, 50);
  const s = semi(o);

  return pick([
    `const ${v1}: number = ${val}${s}\nconst ${v2}: string = "${pick(IDENTIFIERS.strings)}"${s}`,
    `function ${fn}(${v1}: string): boolean {\n  return ${v1}.length > ${numOrVar(o, 1, 8)}${s}\n}`,
  ]);
}

function makeMedium(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const cls = pick(IDENTIFIERS.classes);
  const s = semi(o);

  return pick([
    `interface ${cls}Item {\n  ${f1}: string${s}\n  ${f2}: number${s}\n}\nconst ${v1}: ${cls}Item[] = []${s}`,
    `type ${cls}Status = "active" | "pending" | "done"${s}\nfunction check${cls}(${v1}: ${cls}Status): string {\n  const ${v2} = ${v1} === "active" ? "ok" : "wait"${s}\n  return ${v2}${s}\n}`,
  ]);
}

function makeHard(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);
  const f1 = pick(IDENTIFIERS.fields);
  const s = semi(o);

  return pick([
    `async function ${fn}<T extends { ${f1}: string }>(${v1}: T[]): Promise<string[]> {\n  const ${v2} = ${v1}.map((item) => item.${f1})${s}\n  return ${v2}${s}\n}`,
    `class ${cls}<T> {\n  private ${v1}: T[] = []${s}\n  push(${v2}: T): void {\n    this.${v1}.push(${v2})${s}\n  }\n}`,
  ]);
}

function makeExpert(o: CodeGeneratorOptions): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const fn = pick(IDENTIFIERS.funcs);
  const f1 = pick(IDENTIFIERS.fields);
  const s = semi(o);

  return pick([
    `type ${cls}Map<T, K extends keyof T> = Record<string, Pick<T, K>>${s}\nfunction ${fn}<T extends Record<string, unknown>, K extends keyof T>(${v1}: T[], key: K): T[K][] {\n  return ${v1}.map((${v2}) => ${v2}[key])${s}\n}`,
    `interface ${cls}Result<T> {\n  ok: boolean${s}\n  data: Readonly<T>${s}\n  ${f1}?: string${s}\n}`,
  ]);
}

export const typescriptGenerator: CodeGenerator = {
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
