import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  LayoutGrid,
  ZoomIn,
  ZoomOut,
  FileDown,
  Loader2,
  Maximize2,
  Minimize2,
  ShieldCheck,
  Gauge,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  ArrowRight,
  Columns2,
  Square,
  Truck,
} from 'lucide-react';
import { ALL_PRODUCTS, CATALOG_CATEGORIES, CategoryId, ProductItem } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import { translateProduct } from '../i18n/translateProduct';
import { generateFullCatalogPdf } from '../utils/pdfGenerator';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface ChapterEntry {
  number: string;
  id: CategoryId;
  label: string;
  shortDesc: string;
  startPage: number;
  endPage: number;
  productCount: number;
  coverThumb: string;
  brands: string[];
}

type BookPage =
  | { pageNumber: number; type: 'cover' }
  | { pageNumber: number; type: 'editorial' }
  | { pageNumber: number; type: 'index' }
  | {
      pageNumber: number;
      type: 'products';
      chapterNumber: string;
      categoryId: CategoryId;
      categoryLabel: string;
      categoryDesc: string;
      featuredBrands: string[];
      isChapterStart: boolean;
      products: ProductItem[];
    }
  | { pageNumber: number; type: 'backcover' };

const OPENER_COUNT = 4;
const CONTINUATION_COUNT = 6;

const PARTNER_BRANDS = [
  'SPARCO',
  'OMP',
  'SABELT',
  'RECARO',
  'BILSTEIN',
  'ÖHLINS',
  'BREMBO',
  'AP RACING',
  'AKRAPOVIČ',
  'STILO',
  'SPEEDLINE',
  'BRAID',
];

export const CatalogFlipbookViewer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const numberLocale =
    lang === 'en' ? 'en-GB' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'ca-ES';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [isBookSpread, setIsBookSpread] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward' | null>(null);
  const [flipAnimKey, setFlipAnimKey] = useState<number>(0);
  const [isThumbGridOpen, setIsThumbGridOpen] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(100);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Build localized catalog data & magazine pagination
  const { pages, chapters, localizedByCategory } = useMemo(() => {
    const localizedAll = ALL_PRODUCTS.map((p) => translateProduct(p, lang));

    const catBuckets = CATALOG_CATEGORIES.map((cat, idx) => {
      const catTrans = t.catalog.categories[cat.id];
      const items = localizedAll.filter((p) => p.category === cat.id);
      const uniqueBrands = Array.from(new Set(items.map((p) => p.brand))).slice(0, 5);
      return {
        number: String(idx + 1).padStart(2, '0'),
        id: cat.id,
        label: catTrans?.label ?? cat.label,
        shortDesc: catTrans?.shortDesc ?? cat.shortDesc,
        products: items,
        coverThumb: items[0]?.image ?? '/assets/gr_yaris_rally.jpg',
        brands: uniqueBrands,
      };
    });

    const builtPages: BookPage[] = [
      { pageNumber: 1, type: 'cover' },
      { pageNumber: 2, type: 'editorial' },
      { pageNumber: 3, type: 'index' },
    ];

    const builtChapters: ChapterEntry[] = [];

    let nextPageNum = 4;
    for (const bucket of catBuckets) {
      const startPage = nextPageNum;
      const openerItems = bucket.products.slice(0, OPENER_COUNT);

      builtPages.push({
        pageNumber: nextPageNum,
        type: 'products',
        chapterNumber: bucket.number,
        categoryId: bucket.id,
        categoryLabel: bucket.label,
        categoryDesc: bucket.shortDesc,
        featuredBrands: bucket.brands,
        isChapterStart: true,
        products: openerItems,
      });
      nextPageNum += 1;

      const remaining = bucket.products.slice(OPENER_COUNT);
      const contChunks = Math.ceil(remaining.length / CONTINUATION_COUNT);
      for (let i = 0; i < contChunks; i++) {
        const chunk = remaining.slice(i * CONTINUATION_COUNT, (i + 1) * CONTINUATION_COUNT);
        builtPages.push({
          pageNumber: nextPageNum,
          type: 'products',
          chapterNumber: bucket.number,
          categoryId: bucket.id,
          categoryLabel: bucket.label,
          categoryDesc: bucket.shortDesc,
          featuredBrands: bucket.brands,
          isChapterStart: false,
          products: chunk,
        });
        nextPageNum += 1;
      }

      builtChapters.push({
        number: bucket.number,
        id: bucket.id,
        label: bucket.label,
        shortDesc: bucket.shortDesc,
        startPage,
        endPage: nextPageNum - 1,
        productCount: bucket.products.length,
        coverThumb: bucket.coverThumb,
        brands: bucket.brands,
      });
    }

    builtPages.push({ pageNumber: nextPageNum, type: 'backcover' });

    return {
      pages: builtPages,
      chapters: builtChapters,
      localizedByCategory: catBuckets,
    };
  }, [lang, t]);

  const totalPages = pages.length;

  // Desktop 2-page spreads: [1], [2,3], [4,5], ..., [N]
  const spreads = useMemo(() => {
    const list: BookPage[][] = [];
    if (pages.length === 0) return list;
    list.push([pages[0]]);
    let i = 1;
    while (i < pages.length - 1) {
      if (i + 1 < pages.length - 1) {
        list.push([pages[i], pages[i + 1]]);
        i += 2;
      } else {
        list.push([pages[i]]);
        i += 1;
      }
    }
    if (pages.length > 1) {
      list.push([pages[pages.length - 1]]);
    }
    return list;
  }, [pages]);

  const currentSpreadIndex = useMemo(() => {
    const idx = spreads.findIndex((sp) => sp.some((p) => p.pageNumber === currentPageNum));
    return idx >= 0 ? idx : 0;
  }, [spreads, currentPageNum]);

  const visiblePages: BookPage[] = useMemo(() => {
    if (!isBookSpread) {
      const single = pages[currentPageNum - 1];
      return single ? [single] : [];
    }
    return spreads[currentSpreadIndex] ?? [];
  }, [isBookSpread, pages, currentPageNum, spreads, currentSpreadIndex]);

  const canGoPrev = isBookSpread ? currentSpreadIndex > 0 : currentPageNum > 1;
  const canGoNext = isBookSpread ? currentSpreadIndex < spreads.length - 1 : currentPageNum < totalPages;

  const goToPage = (targetPage: number, forcedDir?: 'forward' | 'backward') => {
    const clamped = Math.max(1, Math.min(totalPages, targetPage));
    setIsThumbGridOpen(false);
    if (clamped === currentPageNum) return;
    const dir = forcedDir ?? (clamped > currentPageNum ? 'forward' : 'backward');
    setFlipDirection(dir);
    setFlipAnimKey((k) => k + 1);
    setCurrentPageNum(clamped);
  };

  const handlePrev = () => {
    if (!canGoPrev) return;
    if (isBookSpread) {
      const prevSpread = spreads[currentSpreadIndex - 1];
      if (prevSpread?.[0]) goToPage(prevSpread[0].pageNumber, 'backward');
    } else {
      goToPage(currentPageNum - 1, 'backward');
    }
  };

  const handleNext = () => {
    if (!canGoNext) return;
    if (isBookSpread) {
      const nextSpread = spreads[currentSpreadIndex + 1];
      if (nextSpread?.[0]) goToPage(nextSpread[0].pageNumber, 'forward');
    } else {
      goToPage(currentPageNum + 1, 'forward');
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevTitle = document.title;
    const prevOverflow = document.body.style.overflow;
    document.title = t.flipbook.docTitle;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        if (isThumbGridOpen) {
          setIsThumbGridOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.title = prevTitle;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  });

  useEffect(() => {
    if (isOpen) {
      setCurrentPageNum(1);
      setFlipDirection(null);
      setIsThumbGridOpen(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleDownloadFullPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await generateFullCatalogPdf({
        coverTitle: t.flipbook.coverTitle,
        coverSubtitle: t.flipbook.coverSubtitle,
        editionLabel: t.flipbook.coverBadge,
        indexTitle: t.flipbook.indexTitle,
        backTitle: t.flipbook.backCoverTitle,
        backAddress: t.flipbook.backCoverAddress,
        backContact: `${t.flipbook.backCoverPhone} · ${t.flipbook.backCoverEmail}`,
        fileName: `PreparadorsEsportius_Cataleg_2026_${lang.toUpperCase()}.pdf`,
        categories: localizedByCategory,
      });
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const displayPageRange = (() => {
    if (visiblePages.length === 2) {
      return `${visiblePages[0].pageNumber} – ${visiblePages[1].pageNumber} / ${totalPages}`;
    }
    const p = visiblePages[0]?.pageNumber ?? currentPageNum;
    return `${p} / ${totalPages}`;
  })();

  const activeChapter = chapters.find(
    (ch) => currentPageNum >= ch.startPage && currentPageNum <= ch.endPage
  );

  // Render an individual printed GT2i-style magazine page
  const renderPrintedPage = (page: BookPage, side: 'left' | 'right' | 'solo') => {
    const spineShadowClass =
      side === 'left'
        ? 'shadow-[inset_-24px_0_32px_-22px_rgba(17,18,21,0.34)]'
        : side === 'right'
        ? 'shadow-[inset_24px_0_32px_-22px_rgba(17,18,21,0.34)]'
        : 'shadow-2xl';

    // 1. PORTADA (GT2i-Inspired Editorial Motorsport Cover)
    if (page.type === 'cover') {
      return (
        <div
          key={`page-${page.pageNumber}`}
          className={`relative w-full h-full bg-[#111215] text-[#FFFFFF] flex flex-col justify-between overflow-hidden select-none ${spineShadowClass}`}
        >
          {/* Full-bleed Rally Photo with Diagonal Red Magazine Geometry */}
          <img
            src="/assets/gr_yaris_rally.jpg"
            alt="PreparadorsEsportius S.A. Rally 2026"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111215] via-[#111215]/55 to-[#111215]/85" />

          {/* Diagonal Motorsport Accent Graphic Top-Right */}
          <div
            className="absolute -top-12 -right-14 w-56 h-56 bg-[#E10600] rotate-12 opacity-95 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -top-10 -right-16 w-56 h-2 bg-[#FFD100] rotate-12 pointer-events-none"
            aria-hidden="true"
          />

          {/* Top Masthead */}
          <div className="relative z-10 p-6 sm:p-7 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#FFFFFF] p-1.5 rounded-md border border-[#CBD2DC]">
                <img
                  src="/assets/aistudio/logo_final_nobg.png"
                  alt="PreparadorsEsportius S.A."
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>
              <div>
                <span className="block font-round-title font-black text-base sm:text-lg tracking-tight uppercase text-[#FFFFFF]">
                  Preparadors<span className="text-[#E10600]">Esportius</span> S.A.
                </span>
                <span className="block text-[9.5px] font-mono tracking-widest text-[#FFD100] uppercase">
                  {t.flipbook.coverTagline}
                </span>
              </div>
            </div>

            <div className="text-right pt-0.5 pr-1">
              <span className="block font-round-title font-black text-2xl sm:text-3xl leading-none tracking-tight text-[#FFFFFF] tabular-nums">
                2026
              </span>
              <span className="block text-[8.5px] font-mono uppercase tracking-widest text-[#FFD100] mt-0.5">
                OFFICIAL
              </span>
            </div>
          </div>

          {/* Center / Lower Editorial Title Block */}
          <div className="relative z-10 px-6 sm:px-7 py-4 space-y-4 my-auto">
            <div className="inline-block bg-[#FFD100] text-[#111215] px-2.5 py-1 text-[10px] font-mono font-extrabold uppercase tracking-widest">
              {t.flipbook.coverBadge}
            </div>

            <h1 className="font-round-title font-black text-3xl sm:text-[38px] leading-[1.0] tracking-tight uppercase text-[#FFFFFF] max-w-md">
              {t.flipbook.coverTitle}
            </h1>

            <div className="w-20 h-1 bg-[#E10600]" />

            <p className="text-xs sm:text-sm text-[#E4E7EC] max-w-md leading-relaxed">
              {t.flipbook.coverSubtitle}
            </p>

            {/* 4 Key Catalog Metrics */}
            <div className="grid grid-cols-4 gap-2 pt-1">
              {t.flipbook.coverStats.map((st, idx) => (
                <div
                  key={idx}
                  className="bg-[#111215]/90 border-t-2 border-[#E10600] px-2 py-2 text-center"
                >
                  <span className="block font-round-title font-black text-lg text-[#FFD100] tabular-nums leading-none">
                    {st.value}
                  </span>
                  <span className="block text-[8.5px] font-mono uppercase tracking-wide text-[#E4E7EC] leading-tight mt-1">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Partner Brands Strip + Open Book CTA */}
          <div className="relative z-10 bg-[#111215]/95 border-t border-white/15 px-6 sm:px-7 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[9px] font-mono font-bold tracking-widest text-[#D1D5DB]">
              {PARTNER_BRANDS.slice(0, 8).map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
              <span className="text-[9.5px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                {t.flipbook.backCoverEditionCode}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t.flipbook.coverOpenBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 2. EDITORIAL OVERVIEW PAGE (Inside Front Cover — Zero Accessible/Pro)
    if (page.type === 'editorial') {
      return (
        <div
          key={`page-${page.pageNumber}`}
          className={`relative w-full h-full bg-[#FFFFFF] text-[#111215] flex flex-col justify-between p-5 sm:p-6 overflow-hidden ${spineShadowClass}`}
        >
          {/* Magazine Running Header */}
          <div className="flex items-center justify-between pb-2 border-b-2 border-[#E10600] text-[9.5px] font-mono uppercase tracking-wider shrink-0">
            <span className="font-bold text-[#E10600]">{t.flipbook.editorialTag}</span>
            <span className="text-[#4B5563]">{t.flipbook.runningHeaderRight}</span>
          </div>

          <div className="flex-1 py-3 flex flex-col justify-between gap-3 overflow-y-auto">
            <div className="space-y-2.5">
              <h2 className="font-round-title font-black text-xl sm:text-2xl text-[#111215] uppercase leading-tight">
                {t.flipbook.editorialTitle}
              </h2>

              <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#111215]">
                <img
                  src="/assets/team_rally.jpg"
                  alt="Equip PreparadorsEsportius Montmeló"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#111215] via-[#111215]/70 to-transparent px-3 py-2 text-[10px] font-mono text-[#FFD100] uppercase tracking-wider">
                  {t.flipbook.coverTagline}
                </div>
              </div>

              <p className="text-xs text-[#374151] leading-relaxed">{t.flipbook.editorialP1}</p>
              <p className="text-xs text-[#374151] leading-relaxed">{t.flipbook.editorialP2}</p>
            </div>

            {/* Technical Pillars + 4x4 Dyno Block */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E10600]">
                {t.flipbook.editorialPillarsTitle}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.flipbook.editorialPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#F4F5F7] border-t-2 border-[#111215] space-y-1"
                  >
                    <div className="flex items-center gap-1.5">
                      {idx === 0 ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                      ) : (
                        <Truck className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                      )}
                      <span className="text-xs font-bold text-[#111215]">{pillar.title}</span>
                    </div>
                    <p className="text-[11px] text-[#4B5563] leading-snug">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-[#111215] text-[#FFFFFF] flex items-start gap-3">
                <Gauge className="w-5 h-5 text-[#FFD100] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-[#FFD100] uppercase tracking-wide">
                    {t.flipbook.dynoSummaryTitle}
                  </div>
                  <p className="text-[11px] text-[#D1D5DB] leading-snug mt-0.5">
                    {t.flipbook.dynoSummaryDesc}
                  </p>
                </div>
              </div>

              {/* Partner Brands Matrix */}
              <div className="pt-1 border-t border-[#E4E7EC]">
                <span className="block text-[9px] font-mono uppercase tracking-wider text-[#6B7280] mb-1">
                  {t.flipbook.brandsFeaturedLabel}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] font-mono font-bold text-[#111215]">
                  {PARTNER_BRANDS.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Running Footer */}
          <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-between text-[10px] font-mono text-[#4B5563] shrink-0">
            <span className="font-bold text-[#111215] tabular-nums">
              {String(page.pageNumber).padStart(2, '0')}
            </span>
            <span>{t.flipbook.runningFooterNote}</span>
          </div>
        </div>
      );
    }

    // 3. ILLUSTRATED VISUAL INDEX PAGE (GT2i Thumbnails + Clickable Chapter Links)
    if (page.type === 'index') {
      return (
        <div
          key={`page-${page.pageNumber}`}
          className={`relative w-full h-full bg-[#FFFFFF] text-[#111215] flex flex-col justify-between p-5 sm:p-6 overflow-hidden ${spineShadowClass}`}
        >
          {/* Magazine Running Header */}
          <div className="flex items-center justify-between pb-2 border-b-2 border-[#E10600] text-[9.5px] font-mono uppercase tracking-wider shrink-0">
            <span className="font-bold text-[#E10600]">{t.flipbook.indexEyebrow}</span>
            <span className="text-[#4B5563]">{t.flipbook.runningHeaderRight}</span>
          </div>

          <div className="flex-1 py-2.5 flex flex-col overflow-y-auto">
            <div className="mb-2.5 flex items-end justify-between gap-2">
              <div>
                <h2 className="font-round-title font-black text-2xl text-[#111215] uppercase tracking-tight leading-none">
                  {t.flipbook.indexTitle}
                </h2>
                <p className="text-[11px] text-[#4B5563] mt-1">{t.flipbook.indexSubtitle}</p>
              </div>
            </div>

            {/* 2-Column Illustrated Chapter Directory */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 content-stretch">
              {chapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goToPage(ch.startPage)}
                  className="group bg-[#F8F9FA] hover:bg-[#111215] border border-[#E4E7EC] hover:border-[#111215] p-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
                >
                  {/* Mini Product Photo Thumbnail */}
                  <div className="relative w-12 h-12 bg-[#FFFFFF] border border-[#E4E7EC] shrink-0 overflow-hidden">
                    <img
                      src={ch.coverThumb}
                      alt={ch.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-0 left-0 bg-[#E10600] text-[#FFFFFF] font-mono font-bold text-[9px] px-1 leading-tight">
                      {ch.number}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold text-[#111215] group-hover:text-[#FFFFFF] leading-tight truncate">
                      {ch.label}
                    </span>
                    <span className="block text-[9.5px] text-[#4B5563] group-hover:text-[#D1D5DB] truncate mt-0.5">
                      {ch.shortDesc}
                    </span>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <span className="text-[9px] font-mono text-[#6B7280] group-hover:text-[#9CA3AF] tabular-nums">
                        {ch.productCount} {t.flipbook.refsWord}
                      </span>
                      <span className="px-1.5 py-0.5 bg-[#E4E7EC] group-hover:bg-[#FFD100] text-[#111215] font-mono font-bold text-[9px] tabular-nums">
                        {t.flipbook.pageShort} {ch.startPage}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Running Footer */}
          <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-between text-[10px] font-mono text-[#4B5563] shrink-0">
            <span className="truncate">{t.flipbook.runningFooterNote}</span>
            <span className="font-bold text-[#111215] tabular-nums">
              {String(page.pageNumber).padStart(2, '0')}
            </span>
          </div>
        </div>
      );
    }

    // 4. CONTRAPORTADA (Matching GT2i Editorial Back Cover)
    if (page.type === 'backcover') {
      return (
        <div
          key={`page-${page.pageNumber}`}
          className={`relative w-full h-full bg-[#111215] text-[#FFFFFF] flex flex-col justify-between p-6 sm:p-7 overflow-hidden select-none ${spineShadowClass}`}
        >
          {/* Top Accent */}
          <div className="flex items-center justify-between border-b border-white/15 pb-3.5 shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFD100]">
              {t.flipbook.backCoverTag}
            </span>
            <span className="font-round-title font-black text-base text-[#E10600]">2026</span>
          </div>

          {/* Center Identity */}
          <div className="my-auto py-3 space-y-4 text-center">
            <div className="inline-flex items-center justify-center bg-[#FFFFFF] px-4 py-2 rounded-md border border-[#CBD2DC]">
              <img
                src="/assets/aistudio/logo_final_nobg.png"
                alt="PreparadorsEsportius S.A."
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-round-title font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#FFFFFF]">
                Preparadors<span className="text-[#E10600]">Esportius</span> S.A.
              </h2>
              <p className="text-sm font-semibold text-[#FFD100]">{t.flipbook.backCoverTitle}</p>
              <p className="text-xs text-[#D1D5DB] max-w-md mx-auto leading-relaxed">
                {t.flipbook.backCoverSubtitle}
              </p>
            </div>

            {/* Structured HQ Contact Panel */}
            <div className="bg-[#181A1F] border-t-2 border-[#E10600] p-4 text-left space-y-2.5 max-w-md mx-auto text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9.5px] font-mono uppercase text-[#9CA3AF]">
                    {t.flipbook.backCoverAddressLabel}
                  </span>
                  <span className="text-[#FFFFFF] font-medium">{t.flipbook.backCoverAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9.5px] font-mono uppercase text-[#9CA3AF]">
                    {t.flipbook.backCoverHoursLabel}
                  </span>
                  <span className="text-[#D1D5DB]">{t.flipbook.backCoverHours}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[9.5px] font-mono uppercase text-[#9CA3AF]">
                    {t.flipbook.backCoverContactLabel}
                  </span>
                  <span className="block text-[#FFFFFF]">{t.flipbook.backCoverPhone}</span>
                  <span className="block text-[#FFD100] font-semibold">
                    {t.flipbook.backCoverEmergency}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#D1D5DB]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#FFD100]" />
                  <span>{t.flipbook.backCoverEmail}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#FFD100]" />
                  <span>{t.flipbook.backCoverWeb}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Certifications + Barcode */}
          <div className="space-y-2.5 pt-3 border-t border-white/15 shrink-0">
            <div className="text-[9.5px] font-mono text-center text-[#FFD100] tracking-wider uppercase">
              {t.flipbook.backCoverCerts}
            </div>

            <div className="flex items-center justify-between gap-4 bg-[#181A1F] px-3 py-2 border border-[#2D313A]">
              <div className="text-[9.5px] font-mono text-[#9CA3AF]">
                <span className="block text-[#FFFFFF] font-bold">
                  {t.flipbook.backCoverEditionCode}
                </span>
                <span>{t.flipbook.backCoverDisclaimer}</span>
              </div>
              <div className="bg-[#FFFFFF] px-2 py-1 shrink-0" aria-hidden="true">
                <svg width="68" height="22" viewBox="0 0 68 22" fill="none">
                  <rect x="2" y="1" width="2" height="20" fill="#111215" />
                  <rect x="6" y="1" width="1" height="20" fill="#111215" />
                  <rect x="9" y="1" width="3" height="20" fill="#111215" />
                  <rect x="14" y="1" width="1" height="20" fill="#111215" />
                  <rect x="17" y="1" width="2" height="20" fill="#111215" />
                  <rect x="22" y="1" width="3" height="20" fill="#111215" />
                  <rect x="27" y="1" width="1" height="20" fill="#111215" />
                  <rect x="30" y="1" width="2" height="20" fill="#111215" />
                  <rect x="34" y="1" width="1" height="20" fill="#111215" />
                  <rect x="37" y="1" width="3" height="20" fill="#111215" />
                  <rect x="42" y="1" width="2" height="20" fill="#111215" />
                  <rect x="46" y="1" width="1" height="20" fill="#111215" />
                  <rect x="49" y="1" width="3" height="20" fill="#111215" />
                  <rect x="54" y="1" width="2" height="20" fill="#111215" />
                  <rect x="58" y="1" width="1" height="20" fill="#111215" />
                  <rect x="61" y="1" width="3" height="20" fill="#111215" />
                </svg>
              </div>
            </div>
          </div>

          <div className="h-2 w-full bg-[#E10600] -mx-6 -mb-6 mt-2 shrink-0" />
        </div>
      );
    }

    // 5. PRODUCT MAGAZINE PAGES (Pure Editorial — NO cart, NO tech sheet btn, NO Accessible/Pro badges)
    const outerTabSide = side === 'left' ? 'left-0' : 'right-0';

    return (
      <div
        key={`page-${page.pageNumber}`}
        className={`relative w-full h-full bg-[#FFFFFF] text-[#111215] flex flex-col justify-between px-5 sm:px-6 py-4 overflow-hidden ${spineShadowClass}`}
      >
        {/* Outer Printed Edge Thumb-Tab Indicator (just like GT2i printed catalogs) */}
        <div
          className={`hidden sm:flex absolute top-14 ${outerTabSide} bg-[#E10600] text-[#FFFFFF] text-[9px] font-mono font-bold px-1 py-2.5 z-10 select-none`}
          style={{ writingMode: 'vertical-rl' }}
          aria-hidden="true"
        >
          {page.chapterNumber} · {page.categoryLabel.split('&')[0].trim().toUpperCase()}
        </div>

        {/* Magazine Running Header */}
        <div className="flex items-center justify-between pb-1.5 border-b border-[#111215] text-[9.5px] font-mono uppercase tracking-wider shrink-0">
          <span className="font-bold text-[#111215] truncate">
            <span className="text-[#E10600] mr-1.5">{page.chapterNumber}</span>
            {page.categoryLabel}
          </span>
          <span className="text-[#6B7280] shrink-0">{t.flipbook.runningHeaderRight}</span>
        </div>

        {/* Shared Uniform Product Card Renderer */}
        {(() => {
          const renderMagazineProductCard = (product: ProductItem) => {
            const imgFailed = failedImages[product.id];
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between pb-2 border-b border-[#E4E7EC] min-w-0 sm:h-[162px]"
              >
                <div className="space-y-1">
                  {/* Studio Photo + Brand/SKU Header */}
                  <div className="flex gap-2.5 items-start">
                    <div className="w-[78px] h-[64px] bg-[#F8F9FA] overflow-hidden shrink-0 flex items-center justify-center">
                      {!imgFailed ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ShieldCheck className="w-5 h-5 text-[#9CA3AF]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[9px] font-mono font-bold uppercase text-[#E10600] truncate">
                          {product.brand}
                        </span>
                        <span className="text-[8.5px] font-mono text-[#6B7280] truncate">
                          {product.sku}
                        </span>
                      </div>

                      <h4 className="text-[11px] font-bold text-[#111215] leading-tight line-clamp-2">
                        {product.name}
                      </h4>

                      <span className="block text-[9px] font-mono text-[#B45309] font-semibold truncate">
                        {product.fiaStandard}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#4B5563] leading-snug line-clamp-2">
                    {product.shortDesc}
                  </p>
                </div>

                {/* Clean Printed Price Footer */}
                <div className="pt-1 flex items-baseline justify-between gap-2">
                  <span className="text-[9px] font-mono text-[#6B7280] truncate">
                    {product.weight} · {product.compatibility[0]}
                  </span>
                  <div className="inline-flex items-baseline gap-1 bg-[#111215] text-[#FFFFFF] px-2 py-0.5 shrink-0">
                    <span className="text-xs font-black font-mono tabular-nums text-[#FFD100]">
                      {product.priceEstimate.toLocaleString(numberLocale)} €
                    </span>
                    <span className="text-[7.5px] font-mono text-[#D1D5DB]">
                      {t.flipbook.vatExclNote}
                    </span>
                  </div>
                </div>
              </article>
            );
          };

          if (page.isChapterStart) {
            return (
              <>
                {/* GT2i-Style Bold Chapter Header Block */}
                <div className="mt-2.5 bg-[#111215] text-[#FFFFFF] p-4 sm:p-5 relative overflow-hidden shrink-0">
                  <div
                    className="absolute right-0 top-0 bottom-0 w-24 bg-[#E10600] -skew-x-12 translate-x-7 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <span className="text-[9.5px] font-mono uppercase tracking-widest text-[#FFD100]">
                        {t.flipbook.chapterPrefix} {page.chapterNumber}
                      </span>
                      <h3 className="font-round-title font-black text-lg sm:text-xl uppercase tracking-tight leading-tight truncate">
                        {page.categoryLabel}
                      </h3>
                      <p className="text-[11px] text-[#D1D5DB] line-clamp-2">{page.categoryDesc}</p>
                    </div>
                    <span className="font-round-title font-black text-4xl text-[#FFFFFF] tabular-nums pr-2 shrink-0">
                      {page.chapterNumber}
                    </span>
                  </div>
                  {page.featuredBrands.length > 0 && (
                    <div className="relative z-10 mt-3 pt-2 border-t border-white/15 flex flex-wrap gap-x-3.5 gap-y-1 text-[9.5px] font-mono font-bold text-[#FFD100]">
                      {page.featuredBrands.map((b) => (
                        <span key={b}>{b}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Same-Sized 2x2 Product Grid on Chapter Start Page */}
                <div className="flex-1 py-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 content-start">
                  {page.products.map(renderMagazineProductCard)}
                </div>
              </>
            );
          }

          return (
            /* Identical 2x3 Editorial Product Grid on Continuation Pages */
            <div className="flex-1 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 content-start">
              {page.products.map(renderMagazineProductCard)}
            </div>
          );
        })()}

        {/* Running Footer */}
        <div className="pt-1.5 border-t border-[#E4E7EC] flex items-center justify-between text-[10px] font-mono text-[#4B5563] shrink-0">
          {side === 'left' ? (
            <>
              <span className="font-bold text-[#111215] tabular-nums">
                {String(page.pageNumber).padStart(2, '0')}
              </span>
              <span className="truncate">{t.flipbook.runningFooterNote}</span>
            </>
          ) : (
            <>
              <span className="truncate">{t.flipbook.runningFooterNote}</span>
              <span className="font-bold text-[#111215] tabular-nums">
                {String(page.pageNumber).padStart(2, '0')}
              </span>
            </>
          )}
        </div>
      </div>
    );
  };

  const animClass =
    flipDirection === 'forward'
      ? 'animate-flip-forward'
      : flipDirection === 'backward'
      ? 'animate-flip-backward'
      : '';

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[45] bg-[#24272E] text-[#FFFFFF] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.flipbook.toolbarSubtitle}
    >
      {/* Top Flipsnack Toolbar */}
      <header className="h-14 bg-[#14161A] border-b border-[#2D313A] px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-4 shrink-0 z-30">
        {/* Left: Grid View + Title */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setIsThumbGridOpen((v) => !v)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer shrink-0 ${
              isThumbGridOpen
                ? 'bg-[#FFD100] border-[#FFD100] text-[#111215]'
                : 'bg-[#22252C] hover:bg-[#2C303A] border-[#353A45] text-[#E4E7EC]'
            }`}
            title={t.flipbook.thumbnailsBtn}
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden sm:inline">{t.flipbook.thumbnailsBtn}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0 pl-1">
            <BookOpen className="w-4 h-4 text-[#FFD100] shrink-0 hidden md:block" />
            <div className="min-w-0">
              <span className="block text-xs sm:text-sm font-bold text-[#FFFFFF] truncate">
                {t.flipbook.toolbarSubtitle}
              </span>
              {activeChapter && (
                <span className="hidden xl:block text-[10px] font-mono text-[#9CA3AF] truncate">
                  {t.flipbook.chapterPrefix} {activeChapter.number} · {activeChapter.label}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Spread Mode, Zoom, Download PDF, Fullscreen & Close */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsBookSpread((v) => !v)}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#22252C] hover:bg-[#2C303A] border border-[#353A45] text-xs font-medium text-[#E4E7EC] cursor-pointer"
            title={isBookSpread ? t.flipbook.singlePageMode : t.flipbook.bookSpreadMode}
          >
            {isBookSpread ? (
              <>
                <Square className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>{t.flipbook.singlePageMode}</span>
              </>
            ) : (
              <>
                <Columns2 className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>{t.flipbook.bookSpreadMode}</span>
              </>
            )}
          </button>

          <div className="hidden sm:flex items-center bg-[#22252C] border border-[#353A45] rounded-md overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
              disabled={zoom <= 80}
              className="p-1.5 text-[#D1D5DB] hover:bg-[#2C303A] disabled:opacity-40 cursor-pointer"
              aria-label={t.flipbook.zoomOutAria}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-mono tabular-nums text-[#FFFFFF]">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              disabled={zoom >= 130}
              className="p-1.5 text-[#D1D5DB] hover:bg-[#2C303A] disabled:opacity-40 cursor-pointer"
              aria-label={t.flipbook.zoomInAria}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadFullPdf}
            disabled={isDownloadingPdf}
            className="px-2.5 sm:px-3 py-1.5 rounded-md bg-[#FFD100] hover:bg-[#E6BC00] disabled:opacity-60 text-[#111215] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            {isDownloadingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span className="hidden sm:inline">{t.flipbook.generatingPdf}</span>
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.flipbook.downloadPdfBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:inline-flex p-1.5 rounded-md bg-[#22252C] hover:bg-[#2C303A] border border-[#353A45] text-[#D1D5DB] cursor-pointer"
            aria-label={t.flipbook.fullscreenAria}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1.5 rounded-md bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
            aria-label={t.flipbook.closeAria}
          >
            <X className="w-4 h-4" />
            <span className="hidden lg:inline">{t.flipbook.closeBtn}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area: Book Stage + Optional Page Thumbnails Overview */}
      <div className="relative flex-1 flex overflow-hidden">

        {/* Flipsnack-Style Page Thumbnails Grid Overlay */}
        {isThumbGridOpen && (
          <div className="absolute inset-0 z-30 bg-[#1B1D23]/95 overflow-y-auto p-6 sm:p-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#2D313A]">
                <div className="flex items-center gap-2.5">
                  <LayoutGrid className="w-5 h-5 text-[#FFD100]" />
                  <h2 className="text-base font-bold uppercase tracking-wider text-[#FFFFFF]">
                    {t.flipbook.thumbnailsBtn} ({totalPages})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsThumbGridOpen(false)}
                  className="p-2 rounded-md bg-[#22252C] hover:bg-[#E10600] text-[#FFFFFF] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {pages.map((p) => {
                  const isCurrent = visiblePages.some((vp) => vp.pageNumber === p.pageNumber);
                  const thumbLabel =
                    p.type === 'cover'
                      ? t.flipbook.coverEntryLabel
                      : p.type === 'editorial'
                      ? t.flipbook.editorialEntryLabel
                      : p.type === 'index'
                      ? t.flipbook.indexEntryLabel
                      : p.type === 'backcover'
                      ? t.flipbook.backCoverEntryLabel
                      : `${p.chapterNumber} · ${p.categoryLabel}`;

                  const thumbImg =
                    p.type === 'cover'
                      ? '/assets/gr_yaris_rally.jpg'
                      : p.type === 'editorial'
                      ? '/assets/team_rally.jpg'
                      : p.type === 'products'
                      ? p.products[0]?.image
                      : null;

                  return (
                    <button
                      key={p.pageNumber}
                      type="button"
                      onClick={() => goToPage(p.pageNumber)}
                      className={`group flex flex-col text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#FFD100] ring-2 ring-[#FFD100]/40 bg-[#14161A]'
                          : 'border-[#353A45] hover:border-[#E10600] bg-[#14161A]'
                      }`}
                    >
                      <div className="aspect-[1/1.25] w-full bg-[#FFFFFF] relative overflow-hidden flex items-center justify-center">
                        {p.type === 'cover' || p.type === 'backcover' ? (
                          <div className="w-full h-full bg-[#111215] relative flex flex-col justify-between p-2">
                            {thumbImg && (
                              <img
                                src={thumbImg}
                                alt={thumbLabel}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-cover opacity-50"
                              />
                            )}
                            <span className="relative z-10 text-[9px] font-mono font-bold text-[#FFD100]">
                              {p.type === 'cover' ? '2026' : 'HQ'}
                            </span>
                            <span className="relative z-10 text-[9px] font-bold text-[#FFFFFF] leading-tight">
                              {thumbLabel}
                            </span>
                          </div>
                        ) : p.type === 'index' ? (
                          <div className="w-full h-full bg-[#FFFFFF] p-2 flex flex-col justify-between">
                            <span className="text-[8px] font-mono font-bold text-[#E10600]">
                              INDEX
                            </span>
                            <div className="space-y-1">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <div key={n} className="h-1.5 bg-[#E4E7EC] w-full" />
                              ))}
                            </div>
                          </div>
                        ) : p.type === 'editorial' ? (
                          <div className="w-full h-full bg-[#111215] relative flex flex-col justify-between p-2">
                            {thumbImg && (
                              <img
                                src={thumbImg}
                                alt={thumbLabel}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-cover opacity-50"
                              />
                            )}
                            <span className="relative z-10 text-[8px] font-mono font-bold text-[#E10600]">
                              TEAM HQ
                            </span>
                            <span className="relative z-10 text-[8px] font-bold text-[#FFFFFF] leading-tight">
                              {thumbLabel}
                            </span>
                          </div>
                        ) : (
                          <div className="w-full h-full bg-[#FFFFFF] p-1.5 flex flex-col justify-between">
                            <div className="text-[7px] font-mono font-bold text-[#E10600] truncate border-b border-[#E4E7EC] pb-0.5">
                              {p.chapterNumber} · {p.categoryLabel}
                            </div>
                            {thumbImg && (
                              <img
                                src={thumbImg}
                                alt={thumbLabel}
                                referrerPolicy="no-referrer"
                                className="w-full h-14 object-cover my-auto"
                              />
                            )}
                            <div className="text-[7px] font-mono text-[#4B5563]">
                              {p.products.length} {t.flipbook.refsWord}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="px-2 py-1.5 flex items-center justify-between gap-1 text-[10px] font-mono">
                        <span className="truncate text-[#D1D5DB]">{thumbLabel}</span>
                        <span className="font-bold text-[#FFD100] tabular-nums shrink-0">
                          {p.pageNumber}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Book Reading Desk Canvas */}
        <div
          className="relative flex-1 overflow-auto flex items-center justify-center p-3 sm:p-6 lg:p-8"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const delta = endX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (delta < -50) handleNext();
            else if (delta > 50) handlePrev();
          }}
        >
          {/* Floating Left Flipsnack Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            className="hidden sm:flex fixed left-3 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#14161A]/90 hover:bg-[#E10600] disabled:opacity-25 disabled:hover:bg-[#14161A]/90 border border-[#353A45] text-[#FFFFFF] items-center justify-center shadow-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.prevPageAria}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Floating Right Flipsnack Arrow */}
          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            className="hidden sm:flex fixed right-3 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#14161A]/90 hover:bg-[#E10600] disabled:opacity-25 disabled:hover:bg-[#14161A]/90 border border-[#353A45] text-[#FFFFFF] items-center justify-center shadow-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.nextPageAria}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* 3D Perspective Book Spread Container */}
          <div
            className="flipbook-stage my-auto flex items-center justify-center"
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'center center',
              transition: 'transform 180ms ease-out',
            }}
          >
            <div
              key={flipAnimKey}
              className={`relative flex items-stretch justify-center ${animClass}`}
            >
              {visiblePages.length === 2 ? (
                /* Open Double-Page Book Spread with Stacked Paper Thickness & Center Binding */
                <div className="relative flex items-stretch bg-[#D1D5DB] p-0.5 sm:p-1 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.9)] border border-[#4B5563]">
                  {/* Stacked paper edge illusion left */}
                  <div className="hidden md:flex flex-col w-2 bg-[#F3F4F6] border-r border-[#9CA3AF]">
                    <div className="flex-1 border-r border-[#D1D5DB]" />
                  </div>

                  {/* Clickable Outer Left Edge Zone to Flip Backward */}
                  <div className="relative w-[46vw] max-w-[505px] min-w-[330px] min-h-[660px]">
                    {renderPrintedPage(visiblePages[0], 'left')}
                    {canGoPrev && (
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={t.flipbook.prevPageAria}
                        className="absolute inset-y-0 left-0 w-7 hover:bg-black/5 transition-colors cursor-pointer z-20"
                      />
                    )}
                  </div>

                  {/* Physical Center Book Spine Fold */}
                  <div className="w-[2px] bg-[#9CA3AF] shrink-0 relative z-10" />

                  {/* Clickable Outer Right Edge Zone to Flip Forward */}
                  <div className="relative w-[46vw] max-w-[505px] min-w-[330px] min-h-[660px]">
                    {renderPrintedPage(visiblePages[1], 'right')}
                    {canGoNext && (
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={t.flipbook.nextPageAria}
                        className="absolute inset-y-0 right-0 w-7 hover:bg-black/5 transition-colors cursor-pointer z-20"
                      />
                    )}
                  </div>

                  {/* Stacked paper edge illusion right */}
                  <div className="hidden md:flex flex-col w-2 bg-[#F3F4F6] border-l border-[#9CA3AF]">
                    <div className="flex-1 border-l border-[#D1D5DB]" />
                  </div>
                </div>
              ) : (
                /* Single Page (Cover / Back Cover / Mobile Single-Page View) */
                visiblePages[0] && (
                  <div className="relative bg-[#D1D5DB] p-0.5 sm:p-1 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.9)] border border-[#4B5563]">
                    <div className="w-[92vw] sm:w-[505px] min-h-[630px] sm:min-h-[675px]">
                      {renderPrintedPage(visiblePages[0], 'solo')}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Flipsnack-Style Page Scrubber Bar */}
      <footer className="h-12 bg-[#14161A] border-t border-[#2D313A] px-3 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-30">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => goToPage(1, 'backward')}
            disabled={!canGoPrev}
            className="p-1.5 rounded text-[#D1D5DB] hover:bg-[#22252C] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.firstPageAria}
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            className="p-1.5 rounded text-[#D1D5DB] hover:bg-[#22252C] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.prevPageAria}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Scrubber Slider */}
        <div className="flex-1 max-w-xl flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={totalPages}
            value={currentPageNum}
            onChange={(e) => goToPage(Number(e.target.value))}
            aria-label={displayPageRange}
            className="w-full accent-[#E10600] cursor-pointer h-1.5 bg-[#2D313A] rounded-lg"
          />
          <span className="text-[11px] sm:text-xs font-mono tabular-nums text-[#E4E7EC] whitespace-nowrap shrink-0">
            {displayPageRange}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            className="p-1.5 rounded text-[#D1D5DB] hover:bg-[#22252C] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.nextPageAria}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goToPage(totalPages, 'forward')}
            disabled={!canGoNext}
            className="p-1.5 rounded text-[#D1D5DB] hover:bg-[#22252C] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            aria-label={t.flipbook.lastPageAria}
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
