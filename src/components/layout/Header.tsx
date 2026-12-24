import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { THEMES } from '@/themes/themes';
import type { ThemeId } from '@/types';

const THEME_IDS: ThemeId[] = ['dark', 'light', 'midnight', 'dracula'];

interface HeaderProps {
  activeTheme: ThemeId;
  themeOpen: boolean;
  onToggleTheme: (open: boolean) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onOpenSettings: () => void;
  onOpenAbout: () => void;
}

export function Header({
  activeTheme,
  themeOpen,
  onToggleTheme,
  onSelectTheme,
  onOpenSettings,
  onOpenAbout,
}: HeaderProps) {
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!themeOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        onToggleTheme(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [themeOpen, onToggleTheme]);

  return (
    <header className="w-full border-b border-[var(--ct-border)]">
      <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2 select-none">
          <span className="text-[20px] font-semibold tracking-tight text-[var(--ct-text)]">
            codetype
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-[19px] w-[10px] bg-[var(--ct-accent)]"
          />
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 text-[14px] font-medium"
        >
          <div className="relative hidden sm:block" ref={themeRef}>
            <button
              type="button"
              onClick={() => onToggleTheme(!themeOpen)}
              aria-expanded={themeOpen}
              aria-haspopup="listbox"
              className="cursor-pointer text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)]"
              title={`Current theme: ${activeTheme}`}
            >
              theme
            </button>

            {themeOpen && (
              <div
                role="listbox"
                aria-label="Select theme"
                className="absolute top-full right-0 z-40 mt-2 w-40 rounded-[8px] border border-[var(--ct-border)] bg-[var(--ct-elevated)] p-1.5 shadow-lg"
              >
                {THEME_IDS.map((id) => {
                  const active = id === activeTheme;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onSelectTheme(id);
                        onToggleTheme(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-3 py-1.5 text-left text-[13px] transition-colors duration-120 ${
                        active
                          ? 'bg-[var(--ct-surface)] text-[var(--ct-accent)]'
                          : 'text-[var(--ct-secondary)] hover:bg-[var(--ct-surface)] hover:text-[var(--ct-text)]'
                      }`}
                    >
                      <span>{THEMES[id].label}</span>
                      {active && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className="cursor-pointer text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)]"
          >
            settings
          </button>
          <button
            type="button"
            onClick={onOpenAbout}
            className="hidden cursor-pointer text-[var(--ct-secondary)] transition-colors duration-120 hover:text-[var(--ct-text)] sm:inline-block"
          >
            about
          </button>
        </nav>
      </div>
    </header>
  );
}
