import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT_SRC = resolve(dirname(fileURLToPath(import.meta.url)), '../src');

function resolveTsTarget(basePath) {
  if (existsSync(basePath) && !basePath.endsWith('.ts')) {
    const idx = resolve(basePath, 'index.ts');
    if (existsSync(idx)) return pathToFileURL(idx).href;
  }
  if (existsSync(`${basePath}.ts`)) {
    return pathToFileURL(`${basePath}.ts`).href;
  }
  if (existsSync(basePath)) {
    return pathToFileURL(basePath).href;
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      const target = resolveTsTarget(resolve(ROOT_SRC, specifier.slice(2)));
      if (target) return { url: target, shortCircuit: true };
    }
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !specifier.endsWith('.ts') &&
      !specifier.endsWith('.js') &&
      !specifier.endsWith('.mjs') &&
      context.parentURL?.startsWith('file://')
    ) {
      const parentDir = dirname(fileURLToPath(context.parentURL));
      const target = resolveTsTarget(resolve(parentDir, specifier));
      if (target) return { url: target, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});
