import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Power } from 'lucide-react';
import { LabRunnerGame } from './LabRunnerGame';
import type { Lang } from '../data/content';

interface ArcadeComputerScreenProps {
  lang: Lang;
  isDark: boolean;
  onClose: () => void;
}

/**
 * Vintage Monochrome CRT Gaming Computer ("Oyun Bilgisayarı")
 * Houses the playable GULTECH Runner game inside a tactile retro CRT bezel.
 */
export function ArcadeComputerScreen({
  lang,
  isDark,
  onClose,
}: ArcadeComputerScreenProps) {
  const isTr = lang === 'tr';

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
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 dark:bg-black/80 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label={isTr ? 'Oyun Bilgisayarı CRT Ekranı' : 'Gaming Computer CRT Screen'}
    >
      {/* Thick Retro Monochrome CRT Housing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-[26px] p-4 sm:p-6 border-2 border-[#0D0D0D] dark:border-white/30 bg-[#E8E8E2] dark:bg-[#1B1B1B] window-elevation"
      >
        {/* Top CRT Bezel Label */}
        <div className="flex items-center justify-between gap-3 mb-3 px-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-black/25 dark:border-white/25 bg-white dark:bg-[#101010] text-[11px] font-mono-tech font-semibold text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              {isTr ? 'Laboratuvara Dön' : 'Back to Lab'}
            </button>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
              {isTr ? 'OYUN BİLGİSAYARI · CRT-88' : 'GAMING PC · CRT-88'}
            </span>
          </div>

          <span className="hidden sm:inline font-mono-tech text-[10px] text-neutral-500 dark:text-neutral-400">
            ESC
          </span>
        </div>

        {/* Recessed Curved CRT Screen Frame */}
        <div className="rounded-2xl p-3 sm:p-4 border-2 border-[#0D0D0D] dark:border-white/25 bg-[#F5F5F3] dark:bg-[#0B0B0B] shadow-inner">
          <LabRunnerGame lang={lang} isDark={isDark} />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono-tech text-[11px] text-neutral-500 dark:text-neutral-400">
            <span>
              {isTr
                ? 'Engeller: Tarla Kaktüsü · Sensör Direği · AI Veri Bloğu'
                : 'Obstacles: Field Cactus · Sensor Mast · AI Data Node'}
            </span>
            <span>SPACE / ↑ / TAP</span>
          </div>
        </div>

        {/* Bottom Vintage CRT Chin (Vents + Power Button) */}
        <div className="mt-4 px-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="w-1 h-3 rounded-full bg-black/20 dark:bg-white/20"
              />
            ))}
          </div>

          <span className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-neutral-600 dark:text-neutral-400">
            GULTECHLABS CRT
          </span>

          <button
            type="button"
            onClick={onClose}
            title={isTr ? 'Bilgisayarı Kapat' : 'Power Off'}
            aria-label={isTr ? 'Bilgisayarı Kapat' : 'Power Off'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-black/25 dark:border-white/25 bg-white dark:bg-[#111111] text-[10px] font-mono-tech font-semibold text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
          >
            <Power className="w-3 h-3" />
            <span>OFF</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
