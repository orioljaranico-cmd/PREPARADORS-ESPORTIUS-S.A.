import React, { useMemo, useState, useEffect } from 'react';
import {
  ShieldCheck,
  FileText,
  ShoppingBag,
  Check,
  ArrowRight,
  Search,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Car,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  FileDown,
  Loader2,
} from 'lucide-react';
import {
  ALL_PRODUCTS,
  CATALOG_CATEGORIES,
  RALLY_VEHICLES,
  CategoryId,
  VehicleId,
  ProductItem,
} from '../data/mockData';
import { generateProductPdf } from '../utils/pdfGenerator';

interface Props {
  onOpenSpecsModal: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
  cartProductIds: string[];
  onConsultEngineer: () => void;
}

const ITEMS_PER_PAGE = 24; // 12 parells (Opció Accessible + Opció Pro) per pàgina = 1 cotxe complet en 1 pàgina

export const CatalogSection: React.FC<Props> = ({
  onOpenSpecsModal,
  onAddToCart,
  cartProductIds,
  onConsultEngineer,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'tots' | CategoryId>('tots');
  const [selectedVehicle, setSelectedVehicle] = useState<'tots' | VehicleId>('tots');
  const [tierFilter, setTierFilter] = useState<'tots' | 'estandar' | 'pro'>('tots');
  const [streetLegalFilter, setStreetLegalFilter] = useState<'tots' | 'street' | 'race'>('tots');
  const [downloadingPdfId, setDownloadingPdfId] = useState<string | null>(null);

  const handleDownloadProductPdf = async (product: ProductItem) => {
    if (downloadingPdfId) return;
    setDownloadingPdfId(product.id);
    try {
      await generateProductPdf(product);
    } finally {
      setDownloadingPdfId(null);
    }
  };
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name-asc'>('default');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Map each pairId -> [cheaperPrice, proPrice] to display real price differential cleanly
  const pairPriceRangeMap = useMemo(() => {
    const map = new Map<string, { min: number; max: number }>();
    for (const p of ALL_PRODUCTS) {
      const curr = map.get(p.pairId);
      if (!curr) {
        map.set(p.pairId, { min: p.priceEstimate, max: p.priceEstimate });
      } else {
        map.set(p.pairId, {
          min: Math.min(curr.min, p.priceEstimate),
          max: Math.max(curr.max, p.priceEstimate),
        });
      }
    }
    return map;
  }, []);

  // Category counts respecting active filters (except category itself)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { tots: 0 };
    for (const cat of CATALOG_CATEGORIES) counts[cat.id] = 0;

    for (const p of ALL_PRODUCTS) {
      const matchesVehicle = selectedVehicle === 'tots' || p.vehicleIds.includes(selectedVehicle);
      const matchesTier = tierFilter === 'tots' || p.tier === tierFilter;
      const matchesStreet =
        streetLegalFilter === 'tots' ||
        (streetLegalFilter === 'street' ? p.streetLegal : !p.streetLegal);

      if (matchesVehicle && matchesTier && matchesStreet) {
        counts.tots += 1;
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    }
    return counts;
  }, [selectedVehicle, tierFilter, streetLegalFilter]);

  // Filtered & sorted list (default keeps Estàndard + Pro pairs side-by-side per vehicle & category)
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = ALL_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'tots' && p.category !== selectedCategory) return false;
      if (selectedVehicle !== 'tots' && !p.vehicleIds.includes(selectedVehicle)) return false;
      if (tierFilter !== 'tots' && p.tier !== tierFilter) return false;
      if (streetLegalFilter === 'street' && !p.streetLegal) return false;
      if (streetLegalFilter === 'race' && p.streetLegal) return false;

      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.sku,
          p.categoryLabel,
          p.tierLabel,
          p.fiaStandard,
          p.homologationNumber,
          p.shortDesc,
          p.streetLegalLabel,
          ...p.compatibility,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceEstimate - b.priceEstimate);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceEstimate - a.priceEstimate);
    }
    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'ca'));
    }

    // Default: keep pairId together (accessible first, pro second)
    const catOrder = new Map(CATALOG_CATEGORIES.map((c, idx) => [c.id, idx]));
    const vehOrder = new Map(RALLY_VEHICLES.map((v, idx) => [v.id, idx]));
    return [...filtered].sort((a, b) => {
      const va = vehOrder.get(a.vehicleIds[0]) ?? 99;
      const vb = vehOrder.get(b.vehicleIds[0]) ?? 99;
      if (va !== vb) return va - vb;
      const ca = catOrder.get(a.category) ?? 99;
      const cb = catOrder.get(b.category) ?? 99;
      if (ca !== cb) return ca - cb;
      return a.priceEstimate - b.priceEstimate;
    });
  }, [selectedCategory, selectedVehicle, tierFilter, streetLegalFilter, searchQuery, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedVehicle, tierFilter, streetLegalFilter, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const el = document.getElementById('cataleg-resultats');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetAllFilters = () => {
    setSelectedCategory('tots');
    setSelectedVehicle('tots');
    setTierFilter('tots');
    setStreetLegalFilter('tots');
    setSearchQuery('');
    setSortBy('default');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedCategory !== 'tots' ||
    selectedVehicle !== 'tots' ||
    tierFilter !== 'tots' ||
    streetLegalFilter !== 'tots' ||
    searchQuery.trim() !== '';

  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('ellipsis');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  const isPairedView = tierFilter === 'tots' && sortBy === 'default';

  return (
    <section id="cataleg" className="relative overflow-hidden py-14 lg:py-20 bg-[#111215] text-[#F4F5F7] border-b border-[#2A2D36]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2A2D36]">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FFD100] font-mono">
              Catàleg Tècnic Oficial · {ALL_PRODUCTS.length} Referències ({RALLY_VEHICLES.length} vehicles × {CATALOG_CATEGORIES.length} apartats × 2 gammes)
            </p>
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#F4F5F7] uppercase">
              Catàleg Comparatiu de Ral·li & Competició
            </h2>
            <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
              Per a cada vehicle i cada apartat disposem de <strong className="text-[#F4F5F7]">2 opcions reals de mercat</strong>: una alternativa <strong className="text-[#FFD100]">Accessible / Clubman</strong> i una alternativa <strong className="text-[#E10600]">Pro / Competició Top</strong>, amb diferències de preu reals (petites en volants o llantes, majors en suspensions 3 vies o baquets de carboni).
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#9CA3AF] shrink-0 font-mono tabular-nums">
            <span>{RALLY_VEHICLES.length} vehicles</span>
            <span aria-hidden="true">·</span>
            <span>2 opcions/apartat</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F5F7] font-bold">{ALL_PRODUCTS.length} productes</span>
          </div>
        </div>

        {/* Multi-Dimensional Filter Console */}
        <div className="mt-8 space-y-6 bg-[#1C1E24] border border-[#2A2D36] rounded-2xl p-4 sm:p-6">
          {/* Row 1: Search + Tier Comparison Filter + Sort */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="relative lg:col-span-5">
              <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Cercar producte, marca (Sparco, Öhlins, Braid...), cotxe o norma FIA..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors"
              />
            </div>

            {/* Tier filter: Both (Comparison), Accessible, Pro */}
            <div className="lg:col-span-4 flex items-center bg-[#111215] p-1 rounded-xl border border-[#2A2D36]">
              {(
                [
                  { id: 'tots', label: '2 Opcions (Comparar)' },
                  { id: 'estandar', label: 'Accessible' },
                  { id: 'pro', label: 'Pro Top' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setTierFilter(tab.id)}
                  className={`flex-1 px-2 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    tierFilter === tab.id
                      ? tab.id === 'pro'
                        ? 'bg-[#E10600] text-[#F4F5F7]'
                        : tab.id === 'estandar'
                        ? 'bg-[#FFD100] text-[#111215]'
                        : 'bg-[#1C1E24] text-[#F4F5F7] border border-[#2A2D36]'
                      : 'text-[#9CA3AF] hover:text-[#F4F5F7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort selector */}
            <div className="lg:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Ordenar productes"
                className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#FFD100] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F5F7] focus:outline-none cursor-pointer"
              >
                <option value="default">Ordenar: Parelles (Accessible vs Pro)</option>
                <option value="price-asc">Preu: De menor a major</option>
                <option value="price-desc">Preu: De major a menor</option>
                <option value="name-asc">Nom alfabètic (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Rally Vehicles Filter */}
          <div className="space-y-2.5 pt-4 border-t border-[#2A2D36]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F4F5F7]">
                <Car className="w-4 h-4 text-[#E10600] shrink-0" />
                <span>Tria Vehicle (24 productes per cotxe: 2 per cada apartat)</span>
              </div>

              {/* Street-legal / Competition filter */}
              <div className="flex items-center gap-1.5 text-xs">
                {(
                  [
                    { id: 'tots', label: 'Tots els usos' },
                    { id: 'street', label: 'Homologat Carrer' },
                    { id: 'race', label: 'Només Competició' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setStreetLegalFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      streetLegalFilter === tab.id
                        ? tab.id === 'street'
                          ? 'bg-[#FFD100] text-[#111215] border-[#FFD100] font-semibold'
                          : tab.id === 'race'
                          ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600] font-semibold'
                          : 'bg-[#111215] text-[#F4F5F7] border-[#F4F5F7]'
                        : 'bg-[#111215] text-[#9CA3AF] border-[#2A2D36] hover:border-[#9CA3AF] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedVehicle('tots')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  selectedVehicle === 'tots'
                    ? 'bg-[#FFD100] text-[#111215] border-[#FFD100]'
                    : 'bg-[#111215] text-[#9CA3AF] border-[#2A2D36] hover:border-[#9CA3AF] hover:text-[#F4F5F7]'
                }`}
              >
                Tots els cotxes ({ALL_PRODUCTS.length})
              </button>
              {RALLY_VEHICLES.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVehicle(v.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    selectedVehicle === v.id
                      ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600]'
                      : 'bg-[#111215] text-[#9CA3AF] border-[#2A2D36] hover:border-[#9CA3AF] hover:text-[#F4F5F7]'
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>

          {/* Row 3: 12 Categories */}
          <div className="space-y-2.5 pt-4 border-t border-[#2A2D36]">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#F4F5F7]">
              Apartats del Catàleg (2 opcions comparatives per apartat i cotxe)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
              <button
                onClick={() => setSelectedCategory('tots')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer border flex items-center justify-between gap-1 ${
                  selectedCategory === 'tots'
                    ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600]'
                    : 'bg-[#111215] text-[#9CA3AF] border-[#2A2D36] hover:border-[#9CA3AF] hover:text-[#F4F5F7]'
                }`}
              >
                <span className="truncate">Tots</span>
                <span className="font-mono tabular-nums text-[11px]">{categoryCounts.tots}</span>
              </button>
              {CATALOG_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer border flex items-center justify-between gap-1 ${
                    selectedCategory === cat.id
                      ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600] font-semibold'
                      : 'bg-[#111215] text-[#9CA3AF] border-[#2A2D36] hover:border-[#9CA3AF] hover:text-[#F4F5F7]'
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <span className="font-mono tabular-nums text-[11px] shrink-0">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Status Bar + Top Pagination */}
        <div
          id="cataleg-resultats"
          className="mt-8 pb-4 border-b border-[#2A2D36] flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#9CA3AF]">
            <span className="font-mono tabular-nums">
              {filteredProducts.length === 0 ? (
                '0 resultats trobats'
              ) : (
                <>
                  Mostrant <strong className="text-[#F4F5F7]">{startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</strong> de{' '}
                  <strong className="text-[#F4F5F7]">{filteredProducts.length}</strong> productes
                </>
              )}
            </span>

            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1C1E24] hover:bg-[#2A2D36] border border-[#2A2D36] text-xs text-[#F4F5F7] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>Restablir filtres</span>
              </button>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                disabled={safePage === 1}
                className="p-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] text-[#F4F5F7] hover:border-[#FFD100] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Pàgina anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2.5 font-mono tabular-nums text-[#F4F5F7]">
                Pàg. {safePage} / {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                disabled={safePage === totalPages}
                className="p-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] text-[#F4F5F7] hover:border-[#FFD100] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Pàgina següent"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Product Grid: 2 columns when comparing pairs side-by-side, 3 columns otherwise */}
        {paginatedProducts.length > 0 ? (
          <div
            className={`mt-8 grid gap-6 ${
              isPairedView
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {paginatedProducts.map((product) => {
              const isAdded = cartProductIds.includes(product.id);
              const pairRange = pairPriceRangeMap.get(product.pairId);
              const diff = pairRange ? pairRange.max - pairRange.min : 0;

              return (
                <article
                  key={product.id}
                  className={`group bg-[#1C1E24] rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col ${
                    product.tier === 'pro'
                      ? 'border-[#E10600] hover:border-[#FFD100]'
                      : 'border-[#2A2D36] hover:border-[#FFD100]'
                  }`}
                >
                  {/* 4:3 Real Product Photography */}
                  <div className="relative aspect-[4/3] w-full bg-[#111215] border-b border-[#2A2D36] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Tier indicator */}
                    <div
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        product.tier === 'pro'
                          ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600]'
                          : 'bg-[#FFD100] text-[#111215] border-[#FFD100]'
                      }`}
                    >
                      {product.tier === 'pro' ? 'Opció Pro' : 'Opció Accessible'}
                    </div>
                  </div>

                  {/* Card Body on Anthracite #1C1E24 */}
                  <div className="p-5 bg-[#1C1E24] flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      {/* Price & Differential baseline */}
                      <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#2A2D36]">
                        <div className="text-xs font-mono text-[#FFD100] truncate">
                          {product.tier === 'pro' && diff > 0
                            ? `+${diff.toLocaleString('ca-ES')} € vs opció accessible`
                            : product.inStockParcAssistencia
                            ? 'En estoc · Lliurament ràpid'
                            : 'Fabricació sota comanda'}
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-2xl font-black font-mono tabular-nums text-[#F4F5F7]">
                            {product.priceEstimate.toLocaleString('ca-ES')} €
                          </span>
                        </div>
                      </div>

                      {/* Clean metadata line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#9CA3AF] font-mono">
                        <span className="text-[#E10600] font-bold">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.sku}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F4F5F7] font-sans font-semibold">{product.categoryLabel}</span>
                      </div>

                      <h3 className="text-base font-bold font-heading text-[#F4F5F7] leading-snug line-clamp-2 group-hover:text-[#FFD100] transition-colors">
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-2">
                        {product.shortDesc}
                      </p>
                    </div>

                    {/* Structured Specifications Block */}
                    <div className="pt-3 border-t border-[#2A2D36] space-y-2 text-xs divide-y divide-[#2A2D36]">
                      <div className="pt-1 flex items-start justify-between gap-2">
                        <span className="text-[#9CA3AF] font-medium shrink-0">Compatibilitat:</span>
                        <span className="text-[#F4F5F7] font-semibold text-right line-clamp-1">
                          {product.compatibility[0]}
                        </span>
                      </div>

                      <div className="pt-2 flex items-start justify-between gap-2">
                        <span className="text-[#9CA3AF] font-medium shrink-0">Norma FIA:</span>
                        <span className="text-[#FFD100] font-mono text-[11px] font-bold text-right line-clamp-1">
                          {product.fiaStandard}
                        </span>
                      </div>

                      <div className="pt-2 flex items-start justify-between gap-2">
                        <span className="text-[#9CA3AF] font-medium shrink-0">Ús Carrer / ITV:</span>
                        <span
                          className={`font-semibold text-right flex items-center justify-end gap-1 ${
                            product.streetLegal ? 'text-[#F4F5F7]' : 'text-[#FFD100]'
                          }`}
                        >
                          {product.streetLegal ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                          )}
                          <span className="line-clamp-1">
                            {product.streetLegal ? 'Homologat / Apte carrer' : 'Només competició'}
                          </span>
                        </span>
                      </div>

                      {product.technicalSpecs[0] && (
                        <div className="pt-2 flex items-start justify-between gap-2">
                          <span className="text-[#9CA3AF] font-medium shrink-0">{product.technicalSpecs[0].label}:</span>
                          <span className="text-[#F4F5F7] font-medium text-right line-clamp-1">
                            {product.technicalSpecs[0].value}
                          </span>
                        </div>
                      )}

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <span className="text-[#9CA3AF] font-medium flex items-center gap-1 shrink-0">
                          <Truck className="w-3.5 h-3.5 text-[#FFD100]" />
                          <span>Enviament:</span>
                        </span>
                        <span className="text-[#F4F5F7] font-mono tabular-nums text-[11px] font-medium text-right">
                          {product.shipping.cost} € · {product.shipping.deliveryTime}
                          {product.shipping.freeFrom ? ` (Gratuït >${product.shipping.freeFrom}€)` : ''}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-[#2A2D36] space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenSpecsModal(product)}
                          className="px-2.5 py-2 rounded-lg bg-[#111215] hover:bg-[#2A2D36] text-[#F4F5F7] border border-[#2A2D36] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                          <span>Fitxa Tècnica</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadProductPdf(product)}
                          disabled={downloadingPdfId === product.id}
                          className="px-2.5 py-2 rounded-lg bg-[#111215] hover:bg-[#2A2D36] hover:border-[#FFD100] disabled:opacity-60 text-[#FFD100] border border-[#2A2D36] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {downloadingPdfId === product.id ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                              <span>Generant...</span>
                            </>
                          ) : (
                            <>
                              <FileDown className="w-3.5 h-3.5 shrink-0" />
                              <span>Descarregar PDF</span>
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className={`w-full px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#FFD100] text-[#111215]'
                            : 'bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>Afegit</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                            <span>Afegeix a la cistella</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 text-center py-16 bg-[#1C1E24] rounded-2xl border border-[#2A2D36]">
            <ShieldCheck className="w-10 h-10 text-[#FFD100] mx-auto mb-3" />
            <p className="text-[#F4F5F7] font-semibold">
              No s’han trobat productes amb aquesta combinació de filtres.
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-4 px-4 py-2 bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] text-xs font-semibold rounded-lg cursor-pointer transition-colors"
            >
              Mostrar tots els {ALL_PRODUCTS.length} productes
            </button>
          </div>
        )}

        {/* Bottom Numbered Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 pt-6 border-t border-[#2A2D36] flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handlePageChange(Math.max(1, safePage - 1))}
              disabled={safePage === 1}
              className="px-3 py-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] text-xs font-medium text-[#F4F5F7] hover:border-[#FFD100] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {pageNumbers.map((page, idx) =>
              page === 'ellipsis' ? (
                <span key={`ell-${idx}`} className="px-2 text-[#9CA3AF] font-mono">
                  …
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`min-w-[38px] px-3 py-2 rounded-lg text-xs font-mono tabular-nums font-bold transition-colors cursor-pointer border ${
                    safePage === page
                      ? 'bg-[#E10600] text-[#F4F5F7] border-[#E10600]'
                      : 'bg-[#1C1E24] text-[#9CA3AF] border-[#2A2D36] hover:border-[#FFD100] hover:text-[#F4F5F7]'
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
              disabled={safePage === totalPages}
              className="px-3 py-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] text-xs font-medium text-[#F4F5F7] hover:border-[#FFD100] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1"
            >
              <span>Següent</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Engineering Assistance CTA */}
        <div className="mt-14 p-6 rounded-2xl bg-[#1C1E24] border border-[#2A2D36] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="p-3 bg-[#111215] text-[#FFD100] rounded-xl border border-[#2A2D36] shrink-0">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#F4F5F7] font-heading">
                Vols combinar peces de gamma accessible i gamma pro per al teu pressupost de temporada?
              </h4>
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-2xl mt-1">
                Els nostres enginyers t’ajuden a optimitzar on invertir (suspensions, frens, seguretat FIA 8855-2021) per a Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20 i Renault Clio.
              </p>
            </div>
          </div>
          <button
            onClick={onConsultEngineer}
            className="px-5 py-3 rounded-xl bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Consultar Enginyer</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
