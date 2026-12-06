import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { WindowFrame } from './components/WindowFrame';
import { LabScene } from './components/LabScene';
import { ComputerScreen, type PcAppId } from './components/ComputerScreen';
import { ArcadeComputerScreen } from './components/ArcadeComputerScreen';
import { ProductWindow } from './components/windows/ProductWindow';
import { NGFISHING_APPSTORE_URL, PRODUCTS } from './data/products';
import type { IdeaCategoryId, Lang } from './data/content';

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  // Daylight pure white lab by default; toggled via the physical wall "Işık" switch!
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('gultechlabs-mono');
    return saved ? saved === 'dark' : false;
  });

  const [activeWindow, setActiveWindow] = useState<string | null>(null);
  const [pcInitialApp, setPcInitialApp] = useState<PcAppId>(null);
  const [zoomTarget, setZoomTarget] = useState<'computer' | 'arcade' | 'idea' | null>(null);
  const [liftedCloche, setLiftedCloche] = useState<'ngfishing' | 'isradar' | null>(null);

  const [mailPrefill, setMailPrefill] = useState<{
    productName: string;
    category: IdeaCategoryId;
    seq: number;
  } | null>(null);

  const revealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('gultechlabs-mono', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('gultechlabs-mono', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    };
  }, []);

  const clearPendingTimer = () => {
    if (revealTimerRef.current) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const handleArriveStation = (
    stationId: 'computer' | 'arcade' | 'ngfishing' | 'isradar' | 'idea'
  ) => {
    clearPendingTimer();

    if (stationId === 'computer') {
      setPcInitialApp(null);
      setZoomTarget('computer');
      revealTimerRef.current = window.setTimeout(() => {
        setActiveWindow('computer');
      }, 340);
      return;
    }

    if (stationId === 'idea') {
      // Clicking "Fikirlerinizi Paylaşın" triggers a computer-entry zoom into GULTECH-Mail!
      setPcInitialApp('mail');
      setZoomTarget('idea');
      revealTimerRef.current = window.setTimeout(() => {
        setActiveWindow('computer');
      }, 340);
      return;
    }

    if (stationId === 'arcade') {
      setZoomTarget('arcade');
      revealTimerRef.current = window.setTimeout(() => {
        setActiveWindow('arcade');
      }, 340);
      return;
    }

    if (stationId === 'ngfishing') {
      // Lift the glass cloche and redirect directly to the live App Store download page
      setLiftedCloche('ngfishing');
      revealTimerRef.current = window.setTimeout(() => {
        window.location.assign(NGFISHING_APPSTORE_URL);
      }, 360);
      return;
    }

    if (stationId === 'isradar') {
      setLiftedCloche('isradar');
      revealTimerRef.current = window.setTimeout(() => {
        setActiveWindow('isradar');
      }, 360);
    }
  };

  const handleCloseWindow = () => {
    clearPendingTimer();
    setActiveWindow(null);
    setZoomTarget(null);
    setLiftedCloche(null);
  };

  const handleSuggestForProduct = (productName: string, category: IdeaCategoryId) => {
    clearPendingTimer();
    setLiftedCloche(null);
    setMailPrefill((prev) => ({
      productName,
      category,
      seq: (prev?.seq ?? 0) + 1,
    }));
    setPcInitialApp('mail');
    setZoomTarget('computer');
    setActiveWindow('computer');
  };

  const activeProduct = PRODUCTS.find((p) => p.id === activeWindow) ?? null;
  const isTr = lang === 'tr';

  const getWindowMeta = () => {
    if (activeWindow === 'computer') {
      return {
        title:
          pcInitialApp === 'mail'
            ? isTr
              ? 'GULTECH-Mail'
              : 'GULTECH-Mail'
            : 'GULTECH-PC',
        subtitle: 'CRT 98',
      };
    }
    if (activeWindow === 'arcade') {
      return {
        title: isTr ? 'Oyun Bilgisayarı' : 'Gaming PC',
        subtitle: 'CRT-88',
      };
    }
    if (activeProduct) {
      return {
        title: activeProduct.name,
        subtitle: isTr ? activeProduct.taglineTr : activeProduct.taglineEn,
      };
    }
    return null;
  };

  const windowMeta = getWindowMeta();

  return (
    <div className="min-h-screen flex flex-col studio-dots overflow-x-hidden">
      <TopBar activeTitle={windowMeta?.title ?? null} />

      {/* Interactive Isometric Monochrome Lab Stage */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-3 sm:py-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-xl mb-1"
        >
          <h1 className="font-display font-bold tracking-tight text-xl sm:text-2xl text-[#0D0D0D] dark:text-[#F5F5F3]">
            {isTr
              ? 'GULTECHLABS Laboratuvarına Hoş Geldin.'
              : 'Welcome to the GULTECHLABS Room.'}
          </h1>
          <p className="mt-0.5 text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400">
            {isTr
              ? 'Bilgisayara gir, cam fanusları kaldır, oyun bilgisayarında koş ya da fikirlerini paylaş.'
              : 'Boot the PC, lift the glass cloches, play on the CRT Gaming PC, or share your ideas.'}
          </p>
        </motion.div>

        <LabScene
          lang={lang}
          isDark={isDark}
          liftedCloche={liftedCloche}
          zoomTarget={zoomTarget}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onArriveStation={handleArriveStation}
        />
      </main>

      {/* Retro CRT Computer OS (BIOS Boot -> Desktop with ALL apps, GULTECH-Mail & Consulting) */}
      <AnimatePresence>
        {activeWindow === 'computer' && (
          <ComputerScreen
            lang={lang}
            isDark={isDark}
            initialApp={pcInitialApp}
            mailPrefill={mailPrefill}
            onClose={handleCloseWindow}
          />
        )}
      </AnimatePresence>

      {/* Dedicated Retro CRT Gaming Computer ("Oyun Bilgisayarı") */}
      <AnimatePresence>
        {activeWindow === 'arcade' && (
          <ArcadeComputerScreen
            lang={lang}
            isDark={isDark}
            onClose={handleCloseWindow}
          />
        )}
      </AnimatePresence>

      {/* Museum Artifact Glass-Cloche Showcase Window (NGFishing & İŞRADAR) */}
      <AnimatePresence>
        {activeProduct && windowMeta && (
          <WindowFrame
            key={activeProduct.id}
            title={windowMeta.title}
            subtitle={windowMeta.subtitle}
            onClose={handleCloseWindow}
            maxWidthClass="max-w-2xl"
          >
            <ProductWindow
              product={activeProduct}
              lang={lang}
              onSuggestIdea={handleSuggestForProduct}
            />
          </WindowFrame>
        )}
      </AnimatePresence>

      <BottomBar lang={lang} setLang={setLang} />
    </div>
  );
}
