import { useState, useEffect } from 'react';
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import type { IdeaCategoryId, Lang } from '../../data/content';
import type { ProductCategory, ProductItem } from '../../data/products';

interface ProductWindowProps {
  product: ProductItem;
  lang: Lang;
  onSuggestIdea: (productName: string, category: IdeaCategoryId) => void;
}

export function ProductWindow({ product, lang, onSuggestIdea }: ProductWindowProps) {
  const isTr = lang === 'tr';
  const [activeShot, setActiveShot] = useState(0);

  useEffect(() => {
    setActiveShot(0);
  }, [product.id]);

  const mapCategory = (cat: ProductCategory): IdeaCategoryId => {
    if (cat === 'game') return 'game';
    if (cat === 'saas') return 'saas';
    if (cat === 'agritech') return 'agritech';
    return 'ai';
  };

  return (
    <div className="p-6 sm:p-8 space-y-7">
      {/* Header Row with Real App Icon */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-black/10 dark:border-white/10">
        <div className="w-20 h-20 sm:w-24 sm:h-24 app-tile shrink-0 border border-black/10 dark:border-white/15 bg-neutral-900">
          <img
            src={product.icon}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-black/20 dark:border-white/25 text-[#0D0D0D] dark:text-[#F5F5F3]">
              {isTr ? product.statusLabelTr : product.statusLabelEn}
            </span>
            <span className="font-mono-tech text-[11px] text-neutral-500 dark:text-neutral-400">
              {product.version}
            </span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#0D0D0D] dark:text-[#F5F5F3]">
            {product.name}
          </h2>
          <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
            {isTr ? product.taglineTr : product.taglineEn}
          </p>
        </div>
      </div>

      {/* Human Description */}
      <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
        {isTr ? product.fullDescTr : product.fullDescEn}
      </p>

      {/* Real Screenshots Gallery (NGFishing) */}
      {product.screenshots && product.screenshots.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
              {isTr ? 'EKRAN GÖRÜNTÜLERİ' : 'SCREENSHOTS'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setActiveShot((prev) =>
                    prev === 0 ? product.screenshots!.length - 1 : prev - 1
                  )
                }
                aria-label="Previous"
                className="w-7 h-7 rounded-md border border-black/15 dark:border-white/20 flex items-center justify-center hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveShot((prev) => (prev + 1) % product.screenshots!.length)
                }
                aria-label="Next"
                className="w-7 h-7 rounded-md border border-black/15 dark:border-white/20 flex items-center justify-center hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {product.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveShot(idx)}
                className={`rounded-xl overflow-hidden border transition-all cursor-pointer aspect-[9/19.5] bg-neutral-950 ${
                  activeShot === idx
                    ? 'border-[#0D0D0D] dark:border-white ring-2 ring-black/20 dark:ring-white/30'
                    : 'border-black/10 dark:border-white/10 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={shot.src}
                  alt={isTr ? shot.captionTr : shot.captionEn}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
          <p className="mt-2 font-mono-tech text-[11px] text-center text-neutral-500 dark:text-neutral-400">
            {isTr
              ? product.screenshots[activeShot]?.captionTr
              : product.screenshots[activeShot]?.captionEn}
          </p>
        </div>
      )}

      {/* Key Highlights */}
      <div>
        <span className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-3">
          {isTr ? 'ÖNE ÇIKANLAR' : 'HIGHLIGHTS'}
        </span>
        <ul className="divide-y divide-black/8 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
          {(isTr ? product.highlightsTr : product.highlightsEn).map((item, idx) => (
            <li
              key={item}
              className="py-2.5 flex items-baseline gap-3 text-sm text-neutral-700 dark:text-neutral-300"
            >
              <span className="font-mono-tech text-[10px] text-neutral-400 shrink-0">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="pt-2 flex flex-wrap items-center gap-2.5">
        {product.links?.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              link.primary
                ? 'bg-[#0D0D0D] text-white dark:bg-white dark:text-[#0D0D0D] hover:opacity-85'
                : 'border border-black/15 dark:border-white/20 text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            {isTr ? link.labelTr : link.labelEn}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ))}

        <button
          type="button"
          onClick={() => onSuggestIdea(product.name, mapCategory(product.category))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-black/20 dark:border-white/25 text-[#0D0D0D] dark:text-[#F5F5F3] hover:bg-[#0D0D0D] hover:text-white dark:hover:bg-white dark:hover:text-[#0D0D0D] transition-colors cursor-pointer"
        >
          {isTr ? 'Bu ürün hakkında fikrini paylaş' : 'Share an idea for this app'}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
