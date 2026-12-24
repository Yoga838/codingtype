import type { CodeGeneratorOptions } from '@/types';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(items: readonly T[]): T {
  const idx = Math.floor(Math.random() * items.length);
  return items[idx] as T;
}

export function pickDistinct<T>(items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  while (result.length < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    const [picked] = pool.splice(idx, 1);
    if (picked !== undefined) result.push(picked);
  }
  return result;
}

export function chance(probability: number): boolean {
  return Math.random() < probability;
}

export const IDENTIFIERS = {
  vars: [
    'total',
    'count',
    'users',
    'items',
    'result',
    'status',
    'index',
    'limit',
    'offset',
    'score',
    'price',
    'active',
    'valid',
    'token',
    'cache',
    'config',
    'payload',
    'record',
    'filter',
    'buffer',
    'target',
    'source',
    'delta',
    'output',
  ],
  funcs: [
    'fetchUsers',
    'parseData',
    'calculateTotal',
    'validateInput',
    'formatOutput',
    'buildQuery',
    'syncState',
    'processBatch',
    'filterItems',
    'resolveConfig',
    'updateRecord',
    'checkAccess',
    'mergeResults',
    'loadProfile',
    'transformItem',
  ],
  classes: [
    'UserService',
    'CacheStore',
    'TaskRunner',
    'QueryBuilder',
    'EventBus',
    'TokenManager',
    'DataParser',
    'RateLimiter',
    'ConfigLoader',
    'SessionStore',
  ],
  fields: [
    'id',
    'name',
    'email',
    'score',
    'active',
    'role',
    'status',
    'label',
    'value',
    'title',
    'level',
    'price',
  ],
  strings: [
    'active',
    'pending',
    'ready',
    'admin',
    'guest',
    'default',
    'done',
    'ok',
    'error',
    'cache',
    'users',
    'items',
  ],
} as const;

export function numOrVar(options: CodeGeneratorOptions, min = 1, max = 99): string {
  if (!options.numbers) {
    return pick(['limit', 'offset', 'count', 'size', 'step', 'base']);
  }
  return String(randInt(min, max));
}

export function buildSnippetsToLength(
  options: CodeGeneratorOptions,
  makeBlock: (index: number) => string,
  separator = '\n',
): string {
  const blocks: string[] = [];
  let totalLen = 0;
  let lastBlock = '';
  const maxIterations = 80;

  for (let i = 0; i < maxIterations && totalLen < options.minLength; i++) {
    let block = makeBlock(i);
    if (block === lastBlock) {
      block = makeBlock(i + 1);
    }
    lastBlock = block;
    blocks.push(block);
    totalLen += block.length + separator.length;
  }

  return blocks.join(separator);
}
