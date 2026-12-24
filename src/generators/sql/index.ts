import type { CodeGenerator, CodeGeneratorOptions } from '@/types';
import {
  buildSnippetsToLength,
  IDENTIFIERS,
  numOrVar,
  pick,
  pickDistinct,
} from '@/generators/shared/random';

function makeEasy(o: CodeGeneratorOptions): string {
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const tbl = pick(['users', 'orders', 'items', 'sessions', 'events']);
  const lim = o.numbers ? ` LIMIT ${numOrVar(o, 5, 50)}` : '';

  return pick([
    `SELECT ${f1}, ${f2}\nFROM ${tbl}\nWHERE active = TRUE${lim};`,
    `DELETE FROM ${tbl}\nWHERE ${f1} = '${pick(IDENTIFIERS.strings)}';`,
  ]);
}

function makeMedium(o: CodeGeneratorOptions): string {
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const tbl = pick(['users', 'orders', 'items', 'sessions']);
  const val = o.numbers ? numOrVar(o, 1, 100) : `'${pick(IDENTIFIERS.strings)}'`;

  return pick([
    `SELECT ${f1}, COUNT(*) AS total\nFROM ${tbl}\nGROUP BY ${f1}\nORDER BY total DESC;`,
    `UPDATE ${tbl}\nSET ${f1} = ${val}\nWHERE ${f2} IS NOT NULL;`,
  ]);
}

function makeHard(o: CodeGeneratorOptions): string {
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const lim = o.numbers ? `\nLIMIT ${numOrVar(o, 10, 50)}` : '';

  return pick([
    `SELECT u.${f1}, o.${f2}\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE u.status = '${pick(IDENTIFIERS.strings)}'${lim};`,
  ]);
}

function makeExpert(o: CodeGeneratorOptions): string {
  const [f1, f2] = pickDistinct(IDENTIFIERS.fields, 2);
  const lim = o.numbers ? ` WHERE rank_num <= ${numOrVar(o, 3, 10)}` : '';

  return pick([
    `WITH ranked_items AS (\n    SELECT ${f1}, ${f2},\n           ROW_NUMBER() OVER (PARTITION BY ${f1} ORDER BY ${f2} DESC) AS rank_num\n    FROM records\n)\nSELECT ${f1}, ${f2}\nFROM ranked_items${lim};`,
  ]);
}

export const sqlGenerator: CodeGenerator = {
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
