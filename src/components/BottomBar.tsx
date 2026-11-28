import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { CONTACT_EMAIL, COPY, type Lang } from '../data/content';

interface BottomBarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export function BottomBar({ lang, setLang }: BottomBarProps) {
  const t = COPY[lang].footer;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <footer className="sticky bottom-0 z-30 border-t border-black/10 dark:border-white/12 bg-[#F5F5F3]/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md px-4 sm:px-6 py-2.5">
      <div className="flex items-center justify-between gap-3 text-xs">
        {/* Left: Direct Email with Copy */}
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono-tech text-[11px] text-[#0D0D0D] dark:text-[#F5F5F3] hover:underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            title={copied ? t.copied : t.copyEmail}
            aria-label={t.copyEmail}
            className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 dark:text-neutral-400 transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-3 h-3 text-[#0D0D0D] dark:text-white" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
          </button>
        </div>

        {/* Right: TR / EN Switcher */}
        <div
          className="inline-flex items-center border border-black/15 dark:border-white/20 rounded-md overflow-hidden bg-white/60 dark:bg-black/40 shrink-0"
          role="group"
          aria-label="Language"
        >
          {(['tr', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase transition-colors cursor-pointer ${
                lang === code
                  ? 'bg-[#0D0D0D] text-[#F5F5F3] dark:bg-[#F5F5F3] dark:text-[#0D0D0D]'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-[#0D0D0D] dark:hover:text-white'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
