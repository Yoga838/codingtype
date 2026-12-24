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
    `let ${v1} = ${val};\nlet ${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `fn ${fn}(${v1}: bool) -> &'static str {\n    if ${v1} {\n        return "ok";\n    }\n    "pending"\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `struct ${cls} {\n    ${f1}: String,\n    active: bool,\n}\n\nfor item in &${v1} {\n    if item.active {\n        ${v2}.push(item.${f1}.clone());\n    }\n}`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `fn ${fn}(${v1}: Option<&str>) -> Result<String, &'static str> {\n    match ${v1} {\n        Some(${v2}) => Ok(${v2}.to_string()),\n        None => Err("missing"),\n    }\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `fn ${fn}<T: Clone + PartialEq>(${v1}: &[T], ${v2}: &T) -> Vec<T> {\n    ${v1}.iter()\n        .filter(|item| *item != ${v2})\n        .cloned()\n        .collect()\n}`,
  ]);
}

export const rustGenerator: CodeGenerator = {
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
