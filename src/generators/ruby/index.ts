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
    `${v1} = ${val}\n${v2} = "${pick(IDENTIFIERS.strings)}"`,
    `def check_${v1}(${v2})\n  return ${v2} unless ${v2}.nil?\n  "${pick(IDENTIFIERS.strings)}"\nend`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `${v1} = { ${f1}: "${pick(IDENTIFIERS.strings)}", active: true }\n${v2}.each do |item|\n  puts item[:${f1}] if item[:active]\nend`,
    `${v1} = ${v2}.select { |item| !item.nil? }.map(&:to_s)`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `class ${cls}\n  attr_reader :${f1}\n\n  def initialize(${v1})\n    @${f1} = ${v1}\n  end\n\n  def resolve(${v2})\n    @${f1} || ${v2}\n  end\nend`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `def ${fn}(${v1}, &block)\n  ${v1}.each_with_object({}) do |item, acc|\n    ${v2} = block_given? ? block.call(item) : item\n    acc[item] = ${v2}\n  end\nend`,
  ]);
}

export const rubyGenerator: CodeGenerator = {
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
