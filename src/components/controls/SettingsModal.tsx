import { THEMES } from '@/themes/themes';
import type { FontSize, TestSettings, ThemeId } from '@/types';

const FONT_SIZES: FontSize[] = [16, 20, 24, 28];
const THEME_IDS: ThemeId[] = ['dark', 'light', 'midnight', 'dracula'];

interface SettingsModalProps {
  open: boolean;
  settings: TestSettings;
  onClose: () => void;
  onChangeFontSize: (size: FontSize) => void;
  onChangeTheme: (theme: ThemeId) => void;
  onTogglePunctuation: () => void;
  onToggleNumbers: () => void;
}

export function SettingsModal({
  open,
  settings,
  onClose,
  onChangeFontSize,
  onChangeTheme,
  onTogglePunctuation,
  onToggleNumbers,
}: SettingsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[8px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[var(--ct-text)]">
            settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[12px] text-[var(--ct-muted)] transition-colors hover:text-[var(--ct-text)]"
          >
            esc
          </button>
        </div>

        <div className="space-y-6">
          {/* Font Size */}
          <div>
            <div className="mb-2.5 text-[12px] text-[var(--ct-muted)]">
              font size
            </div>
            <div className="flex items-center gap-2">
              {FONT_SIZES.map((size) => {
                const active = settings.fontSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onChangeFontSize(size)}
                    className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[13px] transition-colors duration-120 ${
                      active
                        ? 'border-[var(--ct-accent)] bg-[var(--ct-elevated)] text-[var(--ct-accent)]'
                        : 'border-[var(--ct-border)] bg-[var(--ct-bg)] text-[var(--ct-secondary)] hover:text-[var(--ct-text)]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme */}
          <div>
            <div className="mb-2.5 text-[12px] text-[var(--ct-muted)]">
              theme
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {THEME_IDS.map((id) => {
                const active = settings.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeTheme(id)}
                    className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[13px] transition-colors duration-120 ${
                      active
                        ? 'border-[var(--ct-accent)] bg-[var(--ct-elevated)] text-[var(--ct-accent)]'
                        : 'border-[var(--ct-border)] bg-[var(--ct-bg)] text-[var(--ct-secondary)] hover:text-[var(--ct-text)]'
                    }`}
                  >
                    {THEMES[id].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-4 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[var(--ct-text)]">
                punctuation
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.punctuation}
                onClick={onTogglePunctuation}
                className={`relative h-5 w-9 cursor-pointer rounded-full transition-colors duration-120 ${
                  settings.punctuation
                    ? 'bg-[var(--ct-accent)]'
                    : 'bg-[var(--ct-border)]'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-[var(--ct-bg)] transition-transform duration-120 ${
                    settings.punctuation ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[var(--ct-text)]">numbers</span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.numbers}
                onClick={onToggleNumbers}
                className={`relative h-5 w-9 cursor-pointer rounded-full transition-colors duration-120 ${
                  settings.numbers
                    ? 'bg-[var(--ct-accent)]'
                    : 'bg-[var(--ct-border)]'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-[var(--ct-bg)] transition-transform duration-120 ${
                    settings.numbers ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
