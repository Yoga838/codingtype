import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadSettings,
  saveSettings,
} from '../../src/storage/settingsStorage.ts';
import { DEFAULT_SETTINGS } from '../../src/themes/themes.ts';

const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
  },
  configurable: true,
});

describe('settingsStorage', () => {
  beforeEach(() => {
    store.clear();
  });

  it('returns DEFAULT_SETTINGS when storage is empty or corrupted', () => {
    assert.deepEqual(loadSettings(), DEFAULT_SETTINGS);
    store.set('codetype.settings.v1', '{invalid json');
    assert.deepEqual(loadSettings(), DEFAULT_SETTINGS);
  });

  it('persists valid settings and falls back per-field for invalid values', () => {
    const custom = {
      ...DEFAULT_SETTINGS,
      language: 'rust' as const,
      duration: 60 as const,
      difficulty: 'hard' as const,
      theme: 'dracula' as const,
      fontSize: 24 as const,
      punctuation: false,
      numbers: false,
    };
    saveSettings(custom);
    assert.deepEqual(loadSettings(), custom);

    store.set(
      'codetype.settings.v1',
      JSON.stringify({ language: 'unknown', duration: 999, theme: 'dracula' }),
    );
    const loaded = loadSettings();
    assert.equal(loaded.language, DEFAULT_SETTINGS.language);
    assert.equal(loaded.duration, DEFAULT_SETTINGS.duration);
    assert.equal(loaded.theme, 'dracula');
  });
});
