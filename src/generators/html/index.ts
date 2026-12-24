import type { CodeGenerator, CodeGeneratorOptions } from '@/types';
import {
  buildSnippetsToLength,
  IDENTIFIERS,
  numOrVar,
  pick,
  pickDistinct,
} from '@/generators/shared/random';

function makeEasy(o: CodeGeneratorOptions): string {
  const [s1, s2] = pickDistinct(IDENTIFIERS.strings, 2);
  const v1 = pick(IDENTIFIERS.vars);
  const idAttr = o.numbers ? ` id="${v1}-${numOrVar(o, 1, 9)}"` : ` id="${v1}"`;

  return pick([
    `<div class="card"${idAttr}>\n  <h2>${s1}</h2>\n  <p>${s2}</p>\n</div>`,
    `<button type="button" class="btn-${s1}">${s2}</button>`,
  ]);
}

function makeMedium(): string {
  const [s1, s2] = pickDistinct(IDENTIFIERS.strings, 2);
  const v1 = pick(IDENTIFIERS.vars);

  return pick([
    `<section class="panel">\n  <header class="panel-header">${s1}</header>\n  <ul class="list">\n    <li data-state="${s2}">${v1}</li>\n  </ul>\n</section>`,
    `<form class="search-form" method="get">\n  <label for="${v1}">${s1}</label>\n  <input id="${v1}" name="${v1}" type="text" />\n</form>`,
  ]);
}

function makeHard(o: CodeGeneratorOptions): string {
  const [s1, s2] = pickDistinct(IDENTIFIERS.strings, 2);
  const v1 = pick(IDENTIFIERS.vars);
  const rows = o.numbers ? ` rows="${numOrVar(o, 2, 6)}"` : '';

  return pick([
    `<article class="post" aria-label="${s1}">\n  <header>\n    <h3>${v1}</h3>\n    <span class="badge">${s2}</span>\n  </header>\n  <textarea name="${v1}"${rows}></textarea>\n</article>`,
  ]);
}

function makeExpert(o: CodeGeneratorOptions): string {
  const [s1, s2] = pickDistinct(IDENTIFIERS.strings, 2);
  const [v1, v2] = pickDistinct(IDENTIFIERS.vars, 2);
  const idx = o.numbers ? ` tabindex="${numOrVar(o, 0, 0)}"` : '';

  return pick([
    `<dialog class="modal" role="dialog" aria-modal="true" aria-labelledby="${v1}"${idx}>\n  <div class="modal-body">\n    <h2 id="${v1}">${s1}</h2>\n    <p data-key="${v2}">${s2}</p>\n  </div>\n</dialog>`,
  ]);
}

export const htmlGenerator: CodeGenerator = {
  generate(options) {
    return buildSnippetsToLength(options, () => {
      switch (options.difficulty) {
        case 'easy':
          return makeEasy(options);
        case 'medium':
          return makeMedium();
        case 'hard':
          return makeHard(options);
        case 'expert':
          return makeExpert(options);
      }
    });
  },
};
