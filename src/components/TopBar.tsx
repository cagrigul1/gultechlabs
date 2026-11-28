import { GltLogo } from './GltLogo';

interface TopBarProps {
  activeTitle?: string | null;
}

export function TopBar({ activeTitle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-11 px-4 sm:px-6 flex items-center justify-between border-b border-black/10 dark:border-white/12 bg-[#F5F5F3]/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md select-none">
      {/* Left: Geometric G·L·T Stamp + Wordmark (Right corner intentionally kept completely empty) */}
      <div className="flex items-center gap-2.5 min-w-0">
        <GltLogo className="w-6 h-6 shrink-0" />
        <span className="font-display font-bold text-xs sm:text-sm tracking-[0.06em] uppercase text-[#0D0D0D] dark:text-[#F5F5F3]">
          GULTECHLABS
        </span>
        {activeTitle && (
          <span className="hidden sm:inline-flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 truncate">
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            <span className="font-mono-tech text-[11px] truncate">{activeTitle}</span>
          </span>
        )}
      </div>
    </header>
  );
}
