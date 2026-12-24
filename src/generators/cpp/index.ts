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
    `int ${v1} = ${val};\nstd::string ${v2} = "${pick(IDENTIFIERS.strings)}";`,
    `if (!${v2}.empty()) {\n    std::cout << ${v2} << "\\n";\n}`,
  ]);
}

function makeMedium(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `std::vector<int> ${v1};\nfor (const auto &item : ${v2}) {\n    if (item > 0) {\n        ${v1}.push_back(item);\n    }\n}`,
    `bool ${fn}(const std::string &${v1}) {\n    return !${v1}.empty();\n}`,
  ]);
}

function makeHard(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const cls = pick(IDENTIFIERS.classes);
  const f1 = pick(IDENTIFIERS.fields);

  return pick([
    `class ${cls} {\nprivate:\n    std::string ${f1};\npublic:\n    explicit ${cls}(std::string ${v1}) : ${f1}(std::move(${v1})) {}\n    const std::string &get() const { return ${f1}; }\n};`,
    `std::optional<int> findValue(const std::vector<int> &${v1}, int ${v2}) {\n    for (int x : ${v1}) {\n        if (x == ${v2}) return x;\n    }\n    return std::nullopt;\n}`,
  ]);
}

function makeExpert(): string {
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const fn = pick(IDENTIFIERS.funcs);

  return pick([
    `template <typename T>\nstd::vector<T> ${fn}(const std::vector<T> &${v1}, const T &${v2}) {\n    std::vector<T> out;\n    std::copy_if(${v1}.begin(), ${v1}.end(), std::back_inserter(out),\n        [&](const T &item) { return item != ${v2}; });\n    return out;\n}`,
  ]);
}

export const cppGenerator: CodeGenerator = {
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
