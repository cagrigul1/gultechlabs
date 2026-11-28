import { useState } from 'react';
import { Globe, RotateCw, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { GltLogo } from '../GltLogo';
import type { Lang } from '../../data/content';

type TabId = 'about' | 'areas' | 'products';

interface PcBrowserWindowProps {
  lang: Lang;
  onOpenProductInsidePc: (id: 'ngfishing' | 'isradar') => void;
  onOpenMail: () => void;
  onOpenConsulting: () => void;
}

/**
 * Ultra-Clean, De-cluttered GULTECHLABS Website Browser inside GULTECH-PC.
 * Zero fluff — concise, scannable human overview across 3 simple tabs.
 */
export function PcBrowserWindow({
  lang,
  onOpenProductInsidePc,
  onOpenMail,
  onOpenConsulting,
}: PcBrowserWindowProps) {
  const isTr = lang === 'tr';
  const [tab, setTab] = useState<TabId>('about');

  const tabs: { id: TabId; tr: string; en: string; url: string }[] = [
    { id: 'about', tr: 'Biz Kimiz', en: 'About', url: 'https://gultechlabs.com/' },
    { id: 'areas', tr: 'Alanlarımız', en: 'What We Do', url: 'https://gultechlabs.com/alanlar' },
    { id: 'products', tr: 'Ürünler', en: 'Products', url: 'https://gultechlabs.com/urunler' },
  ];

  const activeTab = tabs.find((t) => t.id === tab) ?? tabs[0];

  const simpleAreas = [
    {
      n: '01',
      tr: 'SaaS Uygulamaları',
      en: 'SaaS Products',
      descTr: 'Günlük işi sadeleştiren hızlı bulut yazılımları.',
      descEn: 'Fast, calm cloud software for everyday workflows.',
    },
    {
      n: '02',
      tr: 'Mobil Oyunlar',
      en: 'Mobile Games',
      descTr: 'Reklamsız, akıcı ve tek elle keyifle oynanan iOS oyunları.',
      descEn: 'Ad-free, smooth, one-handed iOS games.',
    },
    {
      n: '03',
      tr: 'Dijital Tarım',
      en: 'Digital AgriTech',
      descTr: 'Üreticiyi yormayan, veri odaklı saha ve sulama araçları.',
      descEn: 'Grounded, data-informed tools built beside growers.',
    },
    {
      n: '04',
      tr: 'Yapay Zekâ',
      en: 'Artificial Intelligence',
      descTr: 'Şeffaf, açıklanabilir ve gerçekten zaman kazandıran sistemler.',
      descEn: 'Explainable, practical AI that saves real time.',
    },
    {
      n: '05',
      tr: 'Yazılım Çözümleri',
      en: 'Software Solutions',
      descTr: 'Temiz mimariyle uzun ömürlü web ve mobil ürünler.',
      descEn: 'Cleanly engineered, dependable web and mobile systems.',
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Classic Browser Address Bar */}
      <div className="px-3 py-1.5 border-b border-black/10 dark:border-white/10 bg-[#F5F5F3] dark:bg-[#151515] flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setTab('about')}
          title="Refresh"
          className="w-6 h-6 rounded border border-black/15 dark:border-white/20 bg-white dark:bg-[#0D0D0D] flex items-center justify-center text-neutral-600 dark:text-neutral-300 cursor-pointer"
        >
          <RotateCw className="w-3 h-3" />
        </button>
        <div className="flex-1 flex items-center gap-2 px-2.5 py-1 rounded border border-black/15 dark:border-white/20 bg-white dark:bg-[#0B0B0B] font-mono-tech text-[11px] text-neutral-600 dark:text-neutral-300">
          <Globe className="w-3 h-3 text-neutral-400 shrink-0" />
          <span className="truncate">{activeTab.url}</span>
        </div>
      </div>

      {/* Minimal Site Header + 3 Clean Tabs */}
      <div className="px-5 py-2.5 border-b border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <GltLogo className="w-5 h-5" />
          <span className="font-display font-bold text-xs tracking-[0.06em]">
            GULTECHLABS
          </span>
        </div>
        <nav className="flex items-center gap-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D]'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              {isTr ? item.tr : item.en}
            </button>
          ))}
        </nav>
      </div>

      {/* Ultra-Simple Scannable Body */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6">
        <div className="max-w-xl mx-auto">
          {tab === 'about' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display font-bold text-2xl tracking-tight text-[#0D0D0D] dark:text-[#F5F5F3]">
                  {isTr
                    ? 'Merakla üretiyor, sade ürünler yapıyoruz.'
                    : 'Built with curiosity, kept simple.'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {isTr
                    ? 'GULTECHLABS; SaaS, oyun, yazılım çözümleri, dijital tarım ve yapay zekâ alanlarında gerçek ihtiyaçlara dokunan ürünler geliştiren bağımsız bir teknoloji laboratuvarıdır.'
                    : 'GULTECHLABS is an independent studio building calm, useful products across SaaS, games, software, digital agriculture, and AI.'}
                </p>
              </div>

              <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10 text-xs sm:text-sm">
                <div className="py-2.5 flex gap-4">
                  <span className="w-16 font-mono-tech text-[11px] text-neutral-400 shrink-0">
                    {isTr ? 'Bugün' : 'Today'}
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300">
                    {isTr
                      ? 'NGFishing iOS oyunu ve İŞRADAR akıllı iş radarı yayında / beta aşamasında.'
                      : 'Shipping NGFishing on iOS and growing İŞRADAR in beta.'}
                  </span>
                </div>
                <div className="py-2.5 flex gap-4">
                  <span className="w-16 font-mono-tech text-[11px] text-neutral-400 shrink-0">
                    {isTr ? 'Hedef' : 'Next'}
                  </span>
                  <span className="text-neutral-700 dark:text-neutral-300">
                    {isTr
                      ? 'Dijital tarım teknolojileri ve açıklanabilir yapay zekâ ürünleri.'
                      : 'Digital agriculture tools and practical, explainable AI products.'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onOpenMail}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85 cursor-pointer"
                >
                  {isTr ? 'Fikirlerinizi Paylaşın' : 'Share Your Ideas'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenConsulting}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-md text-xs font-medium border border-black/20 dark:border-white/25 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                >
                  {isTr ? 'Danışmanlık Alın' : 'Get Consulting'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {tab === 'areas' && (
            <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
              {simpleAreas.map((a) => (
                <div
                  key={a.n}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <div className="sm:w-48 flex items-baseline gap-2.5 shrink-0">
                    <span className="font-mono-tech text-[11px] text-neutral-400">{a.n}</span>
                    <span className="font-display font-semibold text-sm text-[#0D0D0D] dark:text-[#F5F5F3]">
                      {isTr ? a.tr : a.en}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                    {isTr ? a.descTr : a.descEn}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'products' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() =>
                    onOpenProductInsidePc(product.id as 'ngfishing' | 'isradar')
                  }
                  className="group text-left p-4 rounded-xl border border-black/15 dark:border-white/15 hover:border-[#0D0D0D] dark:hover:border-white transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-11 h-11 app-tile border border-black/10 dark:border-white/15 bg-neutral-900 shrink-0">
                      <img
                        src={product.icon}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm text-[#0D0D0D] dark:text-[#F5F5F3] group-hover:underline underline-offset-4">
                        {product.name}
                      </h3>
                      <p className="font-mono-tech text-[10px] text-neutral-500">
                        {isTr ? product.statusLabelTr : product.statusLabelEn}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {isTr ? product.shortDescTr : product.shortDescEn}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
