export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--ct-border)]">
      <div className="mx-auto flex h-12 max-w-[1100px] items-center justify-between px-4 text-[12px] text-[var(--ct-muted)] sm:px-8">
        <div className="hidden items-center gap-6 sm:flex">
          <span>
            <kbd className="text-[var(--ct-secondary)]">esc</kbd>: restart
          </span>
          <span>
            <kbd className="text-[var(--ct-secondary)]">ctrl+enter</kbd>: new
            test
          </span>
        </div>
        <div className="w-full text-center sm:hidden">
          tap code to open keyboard
        </div>
        <span className="hidden sm:inline">v1.1</span>
      </div>
    </footer>
  );
}
