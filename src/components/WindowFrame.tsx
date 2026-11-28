import { useEffect, type ReactNode } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, GripHorizontal } from 'lucide-react';

interface WindowFrameProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
}

export function WindowFrame({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-2xl',
}: WindowFrameProps) {
  const dragControls = useDragControls();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/25 dark:bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        drag
        dragControls={dragControls}
        dragListener={false}
        dragMomentum={false}
        dragElastic={0.08}
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidthClass} max-h-[86vh] flex flex-col rounded-2xl border border-[#0D0D0D] dark:border-white/25 bg-[#FFFFFF] dark:bg-[#111111] window-elevation overflow-hidden`}
      >
        {/* Minimal Swiss Window Title Bar (draggable on desktop) */}
        <div
          onPointerDown={(e) => dragControls.start(e)}
          className="h-11 px-4 flex items-center justify-between gap-3 border-b border-black/10 dark:border-white/12 bg-[#F5F5F3] dark:bg-[#161616] select-none cursor-grab active:cursor-grabbing shrink-0"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="w-5 h-5 rounded-full border border-black/25 dark:border-white/30 flex items-center justify-center text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3 h-3" />
            </button>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] dark:text-[#F5F5F3] truncate">
              {title}
            </span>
            {subtitle && (
              <span className="hidden sm:inline font-mono-tech text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                — {subtitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-neutral-400 dark:text-neutral-500 shrink-0">
            <GripHorizontal className="w-4 h-4 hidden sm:block" />
            <span className="font-mono-tech text-[10px] tracking-wider hidden sm:inline">
              ESC
            </span>
          </div>
        </div>

        {/* Scrollable Window Body */}
        <div className="overflow-y-auto flex-1">{children}</div>
      </motion.div>
    </motion.div>
  );
}
