interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export function AboutModal({ open, onClose }: AboutModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="About CodeType"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[8px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[var(--ct-text)]">
            about codetype
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[12px] text-[var(--ct-muted)] transition-colors hover:text-[var(--ct-text)]"
          >
            esc
          </button>
        </div>

        <p className="mb-4 text-[13px] leading-relaxed text-[var(--ct-secondary)]">
          Type Code. Build Speed. Master Precision. CodeType is a minimalist
          programming typing test inspired by Monkeytype, running completely
          offline in your browser.
        </p>

        <div className="space-y-2 border-t border-[var(--ct-border)] pt-4 text-[12px] text-[var(--ct-muted)]">
          <div className="flex justify-between">
            <span>restart same code</span>
            <kbd className="text-[var(--ct-text)]">esc</kbd>
          </div>
          <div className="flex justify-between">
            <span>new random test</span>
            <kbd className="text-[var(--ct-text)]">ctrl + enter</kbd>
          </div>
          <div className="flex justify-between">
            <span>leave typing area</span>
            <kbd className="text-[var(--ct-text)]">shift + tab</kbd>
          </div>
        </div>
      </div>
    </div>
  );
}
