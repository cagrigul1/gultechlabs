import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  Globe,
  FileText,
  Mail,
  Gamepad2,
  Briefcase,
  Power,
  Minus,
  Wifi,
  Volume2,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { GltLogo } from './GltLogo';
import { LabRunnerGame } from './LabRunnerGame';
import { ProductWindow } from './windows/ProductWindow';
import { PcBrowserWindow } from './pc/PcBrowserWindow';
import { PcMailWindow } from './pc/PcMailWindow';
import { PcConsultingWindow } from './pc/PcConsultingWindow';
import type { IdeaCategoryId, Lang } from '../data/content';

export type PcAppId =
  | null
  | 'browser'
  | 'mail'
  | 'consulting'
  | 'ngfishing'
  | 'isradar'
  | 'game'
  | 'readme';

interface ComputerScreenProps {
  lang: Lang;
  isDark: boolean;
  initialApp?: PcAppId;
  mailPrefill?: { productName: string; category: IdeaCategoryId; seq: number } | null;
  onClose: () => void;
}

interface DesktopShortcut {
  id: Exclude<PcAppId, null>;
  labelTr: string;
  labelEn: string;
  renderIcon: () => ReactNode;
}

/**
 * Virtual World Inside a Virtual World — GULTECH-PC · CRT 98
 * 1. Plays a realistic monochrome BIOS/OS boot screen on entry.
 * 2. Presents a realistic monochrome desktop where EVERY GULTECHLABS experience is accessible:
 *    - GULTECHLABS (Browser)
 *    - Fikirlerinizi Paylaşın (Real Desktop Mail Client)
 *    - Danışmanlık Alın (Automatic Consulting Email)
 *    - NGFishing & İŞRADAR (Apps right inside the PC)
 *    - Oyun.exe (GULTECH Runner)
 *    - BeniOku.txt (Founder note)
 * 3. Includes a real working Start Menu ("Başlat") + Taskbar + System Tray.
 */
export function ComputerScreen({
  lang,
  isDark,
  initialApp = null,
  mailPrefill = null,
  onClose,
}: ComputerScreenProps) {
  const isTr = lang === 'tr';

  const [booting, setBooting] = useState(true);
  const [bootStep, setBootStep] = useState(0);
  const [openApp, setOpenApp] = useState<PcAppId>(initialApp);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [localMailPrefill, setLocalMailPrefill] = useState(mailPrefill);
  const [clock, setClock] = useState('');

  useEffect(() => {
    setLocalMailPrefill(mailPrefill);
  }, [mailPrefill]);

  // Crisp realistic retro BIOS -> OS boot sequence (click anywhere to skip instantly)
  useEffect(() => {
    const fast = initialApp !== null;
    const t1 = window.setTimeout(() => setBootStep(1), fast ? 140 : 220);
    const t2 = window.setTimeout(() => setBootStep(2), fast ? 320 : 520);
    const t3 = window.setTimeout(() => setBootStep(3), fast ? 500 : 800);
    const t4 = window.setTimeout(() => setBooting(false), fast ? 680 : 1080);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [initialApp]);

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString(isTr ? 'tr-TR' : 'en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, [isTr]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (startMenuOpen) setStartMenuOpen(false);
        else if (openApp) setOpenApp(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openApp, startMenuOpen, onClose]);

  const ngProduct = PRODUCTS.find((p) => p.id === 'ngfishing')!;
  const irProduct = PRODUCTS.find((p) => p.id === 'isradar')!;

  const shortcuts: DesktopShortcut[] = [
    {
      id: 'browser',
      labelTr: 'GULTECHLABS',
      labelEn: 'GULTECHLABS',
      renderIcon: () => <GltLogo className="w-7 h-7" />,
    },
    {
      id: 'mail',
      labelTr: 'Fikirlerinizi Paylaşın',
      labelEn: 'Share Your Ideas',
      renderIcon: () => <Mail className="w-6 h-6 text-[#0D0D0D] dark:text-[#F5F5F3]" />,
    },
    {
      id: 'consulting',
      labelTr: 'Danışmanlık Alın',
      labelEn: 'Get Consulting',
      renderIcon: () => <Briefcase className="w-6 h-6 text-[#0D0D0D] dark:text-[#F5F5F3]" />,
    },
    {
      id: 'ngfishing',
      labelTr: 'NGFishing',
      labelEn: 'NGFishing',
      renderIcon: () => (
        <img
          src={ngProduct.icon}
          alt="NGFishing"
          className="w-9 h-9 rounded-lg object-cover"
        />
      ),
    },
    {
      id: 'isradar',
      labelTr: 'İŞRADAR',
      labelEn: 'İŞRADAR',
      renderIcon: () => (
        <img
          src={irProduct.icon}
          alt="İŞRADAR"
          className="w-9 h-9 rounded-lg object-cover"
        />
      ),
    },
    {
      id: 'game',
      labelTr: 'Oyun.exe',
      labelEn: 'Game.exe',
      renderIcon: () => <Gamepad2 className="w-6 h-6 text-[#0D0D0D] dark:text-[#F5F5F3]" />,
    },
    {
      id: 'readme',
      labelTr: 'BeniOku.txt',
      labelEn: 'ReadMe.txt',
      renderIcon: () => <FileText className="w-6 h-6 text-[#0D0D0D] dark:text-[#F5F5F3]" />,
    },
  ];

  const openDesktopApp = (id: Exclude<PcAppId, null>) => {
    setStartMenuOpen(false);
    setOpenApp(id);
  };

  const handleProductIdeaInsidePc = (productName: string, category: IdeaCategoryId) => {
    setLocalMailPrefill((prev) => ({
      productName,
      category,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setOpenApp('mail');
  };

  const getAppWindowTitle = (app: PcAppId): string => {
    switch (app) {
      case 'browser':
        return isTr ? 'GULTECHLABS — Web Tarayıcı' : 'GULTECHLABS — Web Browser';
      case 'mail':
        return isTr
          ? 'Fikirlerinizi Paylaşın — GULTECH-Mail'
          : 'Share Your Ideas — GULTECH-Mail';
      case 'consulting':
        return isTr ? 'Danışmanlık Alın — GULTECHLABS' : 'Get Consulting — GULTECHLABS';
      case 'ngfishing':
        return 'NGFishing — iOS';
      case 'isradar':
        return 'İŞRADAR — Beta';
      case 'game':
        return 'Oyun.exe — GULTECH Runner';
      case 'readme':
        return isTr ? 'BeniOku.txt — Not Defteri' : 'ReadMe.txt — Notepad';
      default:
        return '';
    }
  };

  const activeWindowProduct =
    openApp === 'ngfishing' ? ngProduct : openApp === 'isradar' ? irProduct : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/55 dark:bg-black/80 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label="GULTECHLABS Retro CRT Computer"
    >
      {/* Classic Chunky Monochrome CRT Monitor Bezel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-5xl h-[92vh] flex flex-col rounded-[26px] p-3 sm:p-5 border-2 border-[#0D0D0D] dark:border-white/30 bg-[#E8E8E2] dark:bg-[#1A1A1A] window-elevation"
      >
        {/* Top CRT Bezel Controls */}
        <div className="flex items-center justify-between gap-3 mb-2.5 px-1 shrink-0">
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
              GULTECH-PC · CRT 98
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isTr ? 'Bilgisayarı Kapat' : 'Power Off'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-black/25 dark:border-white/25 bg-white dark:bg-[#101010] text-[10px] font-mono-tech font-semibold text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
          >
            <Power className="w-3 h-3" />
            <span>OFF</span>
          </button>
        </div>

        {/* Recessed Retro CRT Screen Viewport */}
        <div className="relative flex-1 flex flex-col rounded-2xl border-2 border-[#0D0D0D] dark:border-white/30 bg-[#ECECE7] dark:bg-[#0E0E0E] overflow-hidden shadow-inner">
          {/* ==================== REALISTIC RETRO BIOS / OS BOOT SCREEN ==================== */}
          <AnimatePresence>
            {booting && (
              <motion.div
                key="bios-boot"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setBooting(false)}
                className="absolute inset-0 z-40 bg-[#0B0B0B] text-[#F5F5F3] p-6 sm:p-10 flex flex-col justify-between font-mono-tech cursor-pointer select-none"
              >
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-3 pb-4 border-b border-white/15">
                    <GltLogo className="w-7 h-7" />
                    <div>
                      <p className="font-bold tracking-wider">GULTECH-BIOS v2.6</p>
                      <p className="text-[10px] text-neutral-400">
                        GULTECHLABS Virtual Workstation
                      </p>
                    </div>
                  </div>
                  <p className="pt-3 text-neutral-300">CPU: GLT-98 Architecture ... OK</p>
                  {bootStep >= 1 && (
                    <p className="text-neutral-300">Memory Test: 65536K ... OK</p>
                  )}
                  {bootStep >= 2 && (
                    <p className="text-neutral-300">
                      {initialApp === 'mail'
                        ? isTr
                          ? 'GULTECH-Mail istemcisi başlatılıyor...'
                          : 'Launching GULTECH-Mail client...'
                        : isTr
                          ? 'GULTECH-OS masaüstü yükleniyor...'
                          : 'Loading GULTECH-OS desktop...'}
                    </p>
                  )}
                </div>

                {/* Segmented Monochrome Boot Progress Bar */}
                <div className="max-w-xs space-y-2">
                  <div className="h-3.5 p-0.5 border border-white/60 flex gap-0.5">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((seg) => (
                      <div
                        key={seg}
                        className={`flex-1 transition-opacity duration-150 ${
                          seg < (bootStep + 1) * 3 ? 'bg-[#F5F5F3] opacity-100' : 'opacity-10 bg-white'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-neutral-500">
                    {isTr ? 'Geçmek için tıkla' : 'Click to skip'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ==================== REALISTIC RETRO MONOCHROME DESKTOP ==================== */}
          <div
            onClick={() => startMenuOpen && setStartMenuOpen(false)}
            className="relative flex-1 overflow-hidden p-4 sm:p-6 studio-dots"
          >
            {/* Desktop Icons in 2 Crisp Columns (Every single lab feature accessible!) */}
            <div className="grid grid-cols-2 sm:grid-flow-col sm:grid-rows-4 gap-3 sm:gap-x-4 sm:gap-y-3 w-fit">
              {shortcuts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openDesktopApp(item.id)}
                  className="group w-28 sm:w-30 flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-black/8 dark:hover:bg-white/10 focus:bg-black/10 dark:focus:bg-white/15 focus:outline-none transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl border-2 border-[#0D0D0D] dark:border-white/75 bg-white dark:bg-[#161616] flex items-center justify-center shadow-[3px_3px_0_#0D0D0D] dark:shadow-[3px_3px_0_rgba(255,255,255,0.4)] group-hover:-translate-y-0.5 transition-transform">
                    {item.renderIcon()}
                  </div>
                  <span className="px-1.5 py-0.5 rounded font-mono-tech text-[10px] font-semibold text-center leading-tight bg-white/90 dark:bg-[#141414]/90 text-[#0D0D0D] dark:text-[#F5F5F3] border border-black/10 dark:border-white/15">
                    {isTr ? item.labelTr : item.labelEn}
                  </span>
                </button>
              ))}
            </div>

            {/* Subtle Desktop Watermark Note when Desktop is Clear */}
            {!openApp && (
              <div className="hidden md:block absolute right-6 bottom-6 max-w-xs p-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-white/85 dark:bg-[#141414]/85 font-mono-tech">
                <p className="text-[11px] font-semibold text-[#0D0D0D] dark:text-[#F5F5F3]">
                  GULTECH-OS 98
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {isTr
                    ? 'İstediğin simgeye tıklayarak tarayıcıyı, mail istemcisini, danışmanlık formunu veya oyunları açabilirsin.'
                    : 'Click any icon to open the browser, mail client, consulting request, apps, or runner game.'}
                </p>
              </div>
            )}

            {/* ==================== ACTIVE INNER OS APPLICATION WINDOW ==================== */}
            <AnimatePresence>
              {openApp && (
                <motion.div
                  key={openApp}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className={`absolute flex flex-col rounded-xl border-2 border-[#0D0D0D] dark:border-white/35 bg-white dark:bg-[#0D0D0D] shadow-[6px_6px_0_rgba(0,0,0,0.22)] dark:shadow-[6px_6px_0_rgba(0,0,0,0.85)] overflow-hidden ${
                    openApp === 'readme' || openApp === 'consulting'
                      ? 'inset-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-6 sm:bottom-6 sm:w-[520px]'
                      : 'inset-2.5 sm:inset-4'
                  }`}
                >
                  {/* Classic Retro OS Window Title Bar */}
                  <div className="h-9 px-3 bg-[#0D0D0D] text-white dark:bg-[#F5F5F3] dark:text-[#0D0D0D] flex items-center justify-between gap-2 shrink-0 select-none">
                    <div className="flex items-center gap-2 min-w-0">
                      {openApp === 'browser' && <Globe className="w-3.5 h-3.5 shrink-0" />}
                      {openApp === 'mail' && <Mail className="w-3.5 h-3.5 shrink-0" />}
                      {openApp === 'consulting' && (
                        <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      )}
                      {openApp === 'game' && <Gamepad2 className="w-3.5 h-3.5 shrink-0" />}
                      {openApp === 'readme' && <FileText className="w-3.5 h-3.5 shrink-0" />}
                      <span className="font-mono-tech text-[11px] font-semibold truncate">
                        {getAppWindowTitle(openApp)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenApp(null)}
                        aria-label={isTr ? 'Küçült' : 'Minimize'}
                        className="w-5 h-5 rounded border border-white/35 dark:border-black/35 flex items-center justify-center hover:bg-white/20 dark:hover:bg-black/15 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenApp(null)}
                        aria-label={isTr ? 'Kapat' : 'Close'}
                        className="w-5 h-5 rounded border border-white/35 dark:border-black/35 flex items-center justify-center hover:bg-white/20 dark:hover:bg-black/15 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Inner App Body */}
                  <div className="flex-1 overflow-y-auto">
                    {openApp === 'browser' && (
                      <PcBrowserWindow
                        lang={lang}
                        onOpenProductInsidePc={(id) => setOpenApp(id)}
                        onOpenMail={() => setOpenApp('mail')}
                        onOpenConsulting={() => setOpenApp('consulting')}
                      />
                    )}

                    {openApp === 'mail' && (
                      <PcMailWindow lang={lang} prefill={localMailPrefill} />
                    )}

                    {openApp === 'consulting' && <PcConsultingWindow lang={lang} />}

                    {activeWindowProduct && (
                      <ProductWindow
                        product={activeWindowProduct}
                        lang={lang}
                        onSuggestIdea={handleProductIdeaInsidePc}
                      />
                    )}

                    {openApp === 'game' && (
                      <div className="p-4 sm:p-6">
                        <LabRunnerGame lang={lang} isDark={isDark} />
                      </div>
                    )}

                    {openApp === 'readme' && (
                      <div className="p-5 font-mono-tech text-xs leading-relaxed text-[#0D0D0D] dark:text-[#F5F5F3] space-y-3">
                        <p>{isTr ? 'Merhaba!' : 'Hello!'}</p>
                        <p>
                          {isTr
                            ? 'GULTECH-PC sanal masaüstüne hoş geldin. Buradan bilgi sayfamıza, ürünlerimize, danışmanlık formuna, mail istemcisine ve koşu oyunumuza doğrudan ulaşabilirsin.'
                            : 'Welcome to the GULTECH-PC virtual desktop. Access our web page, apps, consulting form, desktop mail client, and runner game right from here.'}
                        </p>
                        <p className="text-neutral-500">
                          — Çağrı GÜL · gultechlabs@gmail.com
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ==================== REAL WORKING START MENU ("BAŞLAT") ==================== */}
            <AnimatePresence>
              {startMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute left-2 bottom-2 z-30 w-60 rounded-lg border-2 border-[#0D0D0D] dark:border-white/40 bg-white dark:bg-[#121212] shadow-[4px_4px_0_rgba(0,0,0,0.25)] overflow-hidden"
                >
                  <div className="px-3 py-2 bg-[#0D0D0D] text-white dark:bg-[#F5F5F3] dark:text-[#0D0D0D] font-mono-tech text-[11px] font-bold tracking-wider">
                    GULTECH-OS 98
                  </div>
                  <div className="p-1.5 divide-y divide-black/8 dark:divide-white/10">
                    <div className="pb-1 space-y-0.5">
                      {shortcuts.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openDesktopApp(item.id)}
                          className="w-full px-2.5 py-1.5 rounded text-left flex items-center gap-2.5 text-xs font-mono-tech text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
                        >
                          <span className="truncate">
                            {isTr ? item.labelTr : item.labelEn}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={onClose}
                        className="w-full px-2.5 py-1.5 rounded text-left flex items-center gap-2 text-xs font-mono-tech font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>{isTr ? 'Bilgisayarı Kapat' : 'Shut Down PC'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ==================== CLASSIC RETRO OS TASKBAR ==================== */}
          <div className="h-10 px-2.5 border-t-2 border-[#0D0D0D] dark:border-white/25 bg-[#DFDFD9] dark:bg-[#171717] flex items-center justify-between gap-2 shrink-0 select-none">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStartMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#0D0D0D] dark:border-white/40 font-mono-tech text-[11px] font-bold shadow-[2px_2px_0_#0D0D0D] dark:shadow-[2px_2px_0_rgba(255,255,255,0.3)] transition-colors cursor-pointer ${
                  startMenuOpen
                    ? 'bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D]'
                    : 'bg-white dark:bg-[#0D0D0D] text-[#0D0D0D] dark:text-[#F5F5F3]'
                }`}
              >
                <GltLogo className="w-3.5 h-3.5" />
                <span>{isTr ? 'Başlat' : 'Start'}</span>
              </button>

              {openApp && (
                <button
                  type="button"
                  onClick={() => setOpenApp(null)}
                  className="px-2.5 py-1 rounded border border-black/25 dark:border-white/25 bg-white/90 dark:bg-white/12 font-mono-tech text-[10px] font-semibold truncate max-w-[200px] cursor-pointer"
                >
                  {getAppWindowTitle(openApp)}
                </button>
              )}
            </div>

            {/* System Tray (Monochrome Wi-Fi, Sound & Clock) */}
            <div className="flex items-center gap-2 px-2.5 py-0.5 rounded border border-black/20 dark:border-white/20 bg-white/75 dark:bg-black/40 font-mono-tech text-[10px] text-[#0D0D0D] dark:text-[#F5F5F3]">
              <Wifi className="w-3 h-3 opacity-70 hidden sm:block" />
              <Volume2 className="w-3 h-3 opacity-70 hidden sm:block" />
              <span>{clock}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
