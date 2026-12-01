import React, { useMemo, useState, useEffect, useRef } from 'react';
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
  ChevronDown,
  RotateCcw,
  FileDown,
  Loader2,
} from 'lucide-react';
import {
  ALL_PRODUCTS,
  CATALOG_CATEGORIES,
  RALLY_VEHICLES,
  UNIVERSAL_CATEGORY_IDS,
  CategoryId,
  VehicleId,
  ProductItem,
} from '../data/mockData';
import { generateProductPdf } from '../utils/pdfGenerator';

const UNIVERSAL_CATEGORIES = new Set<CategoryId>(UNIVERSAL_CATEGORY_IDS);

const PAIR_ORDER = new Map<string, number>();
ALL_PRODUCTS.forEach((p) => {
  if (!PAIR_ORDER.has(p.pairId)) {
    PAIR_ORDER.set(p.pairId, PAIR_ORDER.size);
  }
});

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
  const [openDropdown, setOpenDropdown] = useState<'vehicle' | 'category' | null>(null);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openDropdown) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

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

  const isUniversalCategorySelected =
    selectedCategory !== 'tots' && UNIVERSAL_CATEGORIES.has(selectedCategory);

  // Category counts respecting active filters (except category itself)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { tots: 0 };
    for (const cat of CATALOG_CATEGORIES) counts[cat.id] = 0;

    for (const p of ALL_PRODUCTS) {
      const isUnivCat = UNIVERSAL_CATEGORIES.has(p.category);
      const matchesVehicle = selectedVehicle === 'tots' || p.vehicleIds.includes(selectedVehicle);
      const matchesTier = tierFilter === 'tots' || p.tier === tierFilter;
      const matchesStreet =
        streetLegalFilter === 'tots' ||
        (streetLegalFilter === 'street' ? p.streetLegal : !p.streetLegal);

      if (!matchesTier || !matchesStreet) continue;

      if (matchesVehicle) {
        counts.tots += 1;
      }
      // Universal categories do not depend on a specific vehicle, so keep their full count accessible
      if (matchesVehicle || isUnivCat) {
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
      if (
        selectedVehicle !== 'tots' &&
        !isUniversalCategorySelected &&
        !p.vehicleIds.includes(selectedVehicle)
      ) {
        return false;
      }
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
      const pa = PAIR_ORDER.get(a.pairId) ?? 9999;
      const pb = PAIR_ORDER.get(b.pairId) ?? 9999;
      if (pa !== pb) return pa - pb;
      return a.tier === b.tier ? a.priceEstimate - b.priceEstimate : a.tier === 'estandar' ? -1 : 1;
    });
  }, [
    selectedCategory,
    selectedVehicle,
    isUniversalCategorySelected,
    tierFilter,
    streetLegalFilter,
    searchQuery,
    sortBy,
  ]);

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
    setOpenDropdown(null);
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

  const selectedVehicleObj =
    selectedVehicle === 'tots'
      ? null
      : RALLY_VEHICLES.find((v) => v.id === selectedVehicle) ?? null;

  const selectedCategoryObj =
    selectedCategory === 'tots'
      ? null
      : CATALOG_CATEGORIES.find((c) => c.id === selectedCategory) ?? null;

  return (
    <section id="cataleg" className="relative py-14 lg:py-20 bg-[#F4F5F7] text-[#111215] border-b border-[#CBD2DC]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#CBD2DC]">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309] font-mono">
              Catàleg Tècnic Oficial · {ALL_PRODUCTS.length} Referències ({RALLY_VEHICLES.length - 1} models de cotxe + Equipament Universal FIA)
            </p>
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#111215] uppercase">
              Catàleg Comparatiu de Ral·li & Competició
            </h2>
            <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
              Disposem de <strong className="text-[#111215]">2 opcions reals de mercat</strong> per apartat: una alternativa <strong className="text-[#B45309]">Accessible / Clubman</strong> i una alternativa <strong className="text-[#E10600]">Pro / Competició Top</strong>. Les peces mecàniques s’adapten a cada vehicle, mentre que l’equipament de pilot i extinció (monos, sabates, guants, cascs i extintors) és <strong className="text-[#111215]">universal FIA</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#4B5563] shrink-0 font-mono tabular-nums">
            <span>{RALLY_VEHICLES.length - 1} cotxes + Universal FIA</span>
            <span aria-hidden="true">·</span>
            <span>2 opcions/apartat</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#111215] font-bold">{ALL_PRODUCTS.length} productes</span>
          </div>
        </div>

        {/* Multi-Dimensional Filter Console */}
        <div className="mt-8 space-y-6 bg-[#E4E7EC] border border-[#CBD2DC] rounded-2xl p-4 sm:p-6">
          {/* Row 1: Search + Tier Comparison Filter + Sort */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="relative lg:col-span-5">
              <Search className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Cercar producte, marca (Sparco, Öhlins, Braid...), cotxe o norma FIA..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
              />
            </div>

            {/* Tier filter: Both (Comparison), Accessible, Pro */}
            <div className="lg:col-span-4 flex items-center bg-[#F4F5F7] p-1 rounded-xl border border-[#CBD2DC]">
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
                        ? 'bg-[#E10600] text-[#FFFFFF]'
                        : tab.id === 'estandar'
                        ? 'bg-[#FFD100] text-[#111215]'
                        : 'bg-[#FFFFFF] text-[#111215] border border-[#CBD2DC]'
                      : 'text-[#4B5563] hover:text-[#111215]'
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
                className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111215] focus:outline-none cursor-pointer"
              >
                <option value="default">Ordenar: Parelles (Accessible vs Pro)</option>
                <option value="price-asc">Preu: De menor a major</option>
                <option value="price-desc">Preu: De major a menor</option>
                <option value="name-asc">Nom alfabètic (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Expandable Dropdown Tabs for Vehicle & Product Category */}
          <div ref={dropdownContainerRef} className="space-y-4 pt-4 border-t border-[#CBD2DC]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Expandable Product Category Selector Tab */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'category' ? null : 'category'))
                  }
                  aria-expanded={openDropdown === 'category'}
                  aria-haspopup="listbox"
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#FFFFFF] border transition-colors text-left cursor-pointer ${
                    openDropdown === 'category'
                      ? 'border-[#E10600]'
                      : 'border-[#CBD2DC] hover:border-[#9CA3AF]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Layers className="w-4 h-4 text-[#B45309] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#4B5563]">
                        Tipus de producte
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-[#111215] truncate">
                        {selectedCategoryObj
                          ? `${selectedCategoryObj.label} (${categoryCounts[selectedCategoryObj.id] || 0})`
                          : `Tots els apartats (${categoryCounts.tots})`}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {selectedCategoryObj && UNIVERSAL_CATEGORIES.has(selectedCategoryObj.id) && (
                      <span className="hidden sm:inline text-[11px] font-mono text-[#B45309] font-semibold">
                        Universal FIA
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-[#4B5563] transition-transform duration-200 ${
                        openDropdown === 'category' ? 'rotate-180 text-[#E10600]' : ''
                      }`}
                    />
                  </div>
                </button>

                {openDropdown === 'category' && (
                  <div
                    role="listbox"
                    aria-label="Seleccionar tipus de producte"
                    className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#FFFFFF] border border-[#CBD2DC] rounded-xl shadow-xl max-h-80 overflow-y-auto divide-y divide-[#E4E7EC]"
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={selectedCategory === 'tots'}
                      onClick={() => {
                        setSelectedCategory('tots');
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                        selectedCategory === 'tots'
                          ? 'bg-[#E10600] text-[#FFFFFF] font-semibold'
                          : 'text-[#111215] hover:bg-[#F4F5F7]'
                      }`}
                    >
                      <span>Tots els apartats</span>
                      <span className="font-mono tabular-nums text-[11px]">
                        {categoryCounts.tots}
                      </span>
                    </button>
                    {CATALOG_CATEGORIES.map((cat) => {
                      const isUniv = UNIVERSAL_CATEGORIES.has(cat.id);
                      const isSelected = selectedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            setOpenDropdown(null);
                          }}
                          className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#E10600] text-[#FFFFFF] font-semibold'
                              : 'text-[#111215] hover:bg-[#F4F5F7]'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block truncate font-medium">{cat.label}</span>
                            {isUniv && (
                              <span
                                className={`block text-[10px] font-mono uppercase tracking-wide ${
                                  isSelected ? 'text-[#FFD100]' : 'text-[#B45309]'
                                }`}
                              >
                                Universal FIA · No depèn del cotxe
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono tabular-nums text-[11px]">
                              {categoryCounts[cat.id] || 0}
                            </span>
                            {isSelected && <Check className="w-4 h-4 shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Expandable Vehicle Selector Tab */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'vehicle' ? null : 'vehicle'))
                  }
                  aria-expanded={openDropdown === 'vehicle'}
                  aria-haspopup="listbox"
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#FFFFFF] border transition-colors text-left cursor-pointer ${
                    openDropdown === 'vehicle'
                      ? 'border-[#E10600]'
                      : 'border-[#CBD2DC] hover:border-[#9CA3AF]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Car className="w-4 h-4 text-[#E10600] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#4B5563]">
                        Vehicle
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-[#111215] truncate">
                        {selectedVehicleObj
                          ? selectedVehicleObj.name
                          : `Tots els cotxes i universal (${ALL_PRODUCTS.length})`}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {selectedVehicleObj && (
                      <span className="hidden sm:inline text-[11px] font-mono text-[#B45309]">
                        {selectedVehicleObj.era}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-[#4B5563] transition-transform duration-200 ${
                        openDropdown === 'vehicle' ? 'rotate-180 text-[#E10600]' : ''
                      }`}
                    />
                  </div>
                </button>

                {openDropdown === 'vehicle' && (
                  <div
                    role="listbox"
                    aria-label="Seleccionar vehicle"
                    className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#FFFFFF] border border-[#CBD2DC] rounded-xl shadow-xl max-h-80 overflow-y-auto divide-y divide-[#E4E7EC]"
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={selectedVehicle === 'tots'}
                      onClick={() => {
                        setSelectedVehicle('tots');
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                        selectedVehicle === 'tots'
                          ? 'bg-[#E10600] text-[#FFFFFF] font-semibold'
                          : 'text-[#111215] hover:bg-[#F4F5F7]'
                      }`}
                    >
                      <span>Tots els cotxes i universal</span>
                      <span className="font-mono tabular-nums text-[11px]">
                        {ALL_PRODUCTS.length}
                      </span>
                    </button>
                    {RALLY_VEHICLES.map((v) => {
                      const isSelected = selectedVehicle === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedVehicle(v.id);
                            setOpenDropdown(null);
                          }}
                          className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#E10600] text-[#FFFFFF] font-semibold'
                              : 'text-[#111215] hover:bg-[#F4F5F7]'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block truncate font-medium">{v.name}</span>
                            <span
                              className={`block text-[10px] font-mono ${
                                isSelected ? 'text-[#FFD100]' : 'text-[#4B5563]'
                              }`}
                            >
                              {v.era}
                            </span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Row 3: Street-legal / Competition Filter + Universal Hint */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {(
                  [
                    { id: 'tots', label: 'Tots els usos' },
                    { id: 'street', label: 'Homologat Carrer' },
                    { id: 'race', label: 'Només Competició' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStreetLegalFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      streetLegalFilter === tab.id
                        ? tab.id === 'street'
                          ? 'bg-[#FFD100] text-[#111215] border-[#FFD100] font-semibold'
                          : tab.id === 'race'
                          ? 'bg-[#E10600] text-[#FFFFFF] border-[#E10600] font-semibold'
                          : 'bg-[#111215] text-[#FFFFFF] border-[#111215]'
                        : 'bg-[#F4F5F7] text-[#4B5563] border-[#CBD2DC] hover:border-[#9CA3AF] hover:text-[#111215]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {selectedVehicle !== 'tots' && selectedVehicle !== 'universal' && (
                <p className="text-[11px] text-[#4B5563]">
                  Monos, Sabates/Guants, Cascs/HANS i Extinció són universals i es poden triar al desplegable de tipus de producte.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Results Status Bar + Top Pagination */}
        <div
          id="cataleg-resultats"
          className="mt-8 pb-4 border-b border-[#CBD2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#4B5563]">
            <span className="font-mono tabular-nums">
              {filteredProducts.length === 0 ? (
                '0 resultats trobats'
              ) : (
                <>
                  Mostrant <strong className="text-[#111215]">{startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</strong> de{' '}
                  <strong className="text-[#111215]">{filteredProducts.length}</strong> productes
                </>
              )}
            </span>

            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E4E7EC] hover:bg-[#D5DAE2] border border-[#CBD2DC] text-xs text-[#111215] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#B45309]" />
                <span>Restablir filtres</span>
              </button>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                disabled={safePage === 1}
                className="p-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] text-[#111215] hover:bg-[#D5DAE2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Pàgina anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2.5 font-mono tabular-nums text-[#111215]">
                Pàg. {safePage} / {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                disabled={safePage === totalPages}
                className="p-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] text-[#111215] hover:bg-[#D5DAE2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Pàgina següent"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Universal Category Context Banner */}
        {isUniversalCategorySelected && (
          <div className="mt-6 p-4 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] flex items-start sm:items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-[#111215]">
              <strong>Equipament Universal FIA:</strong> Aquest apartat (Monos, Sabates i Guants, Cascs/HANS o Extinció) no depèn del model de cotxe i és compatible amb qualsevol vehicle de competició.
            </p>
          </div>
        )}

        {/* Product Grid: 4 compact columns on desktop */}
        {paginatedProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paginatedProducts.map((product) => {
              const isAdded = cartProductIds.includes(product.id);
              const pairRange = pairPriceRangeMap.get(product.pairId);
              const diff = pairRange ? pairRange.max - pairRange.min : 0;

              return (
                <article
                  key={product.id}
                  className="group bg-[#E4E7EC] rounded-xl border border-[#CBD2DC] transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col"
                >
                  {/* 16:10 Compact Product Photography */}
                  <div className="relative aspect-[16/10] w-full bg-[#FFFFFF] border-b border-[#CBD2DC] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Tier indicator */}
                    <div
                      className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${
                        product.tier === 'pro'
                          ? 'bg-[#E10600] text-[#FFFFFF] border-[#E10600]'
                          : 'bg-[#FFD100] text-[#111215] border-[#FFD100]'
                      }`}
                    >
                      {product.tier === 'pro' ? 'Opció Pro' : 'Opció Accessible'}
                    </div>
                  </div>

                  {/* Card Body on Light Slate #E4E7EC */}
                  <div className="p-3.5 bg-[#E4E7EC] flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      {/* Price & Differential baseline */}
                      <div className="flex items-baseline justify-between gap-1.5 pb-2 border-b border-[#CBD2DC]">
                        <div className="text-[10px] font-mono text-[#B45309] font-semibold truncate">
                          {product.tier === 'pro' && diff > 0
                            ? `+${diff.toLocaleString('ca-ES')} € vs accessible`
                            : product.inStockParcAssistencia
                            ? 'En estoc · Ràpid'
                            : 'Sota comanda'}
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-lg font-black font-mono tabular-nums text-[#111215]">
                            {product.priceEstimate.toLocaleString('ca-ES')} €
                          </span>
                        </div>
                      </div>

                      {/* Clean metadata line */}
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] text-[#4B5563] font-mono">
                        <span className="text-[#E10600] font-bold">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[90px]">{product.sku}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#111215] font-sans font-semibold truncate">{product.categoryLabel}</span>
                      </div>

                      <h3 className="text-sm font-bold font-heading text-[#111215] leading-snug line-clamp-2 group-hover:text-[#E10600] transition-colors">
                        {product.name}
                      </h3>

                      <p className="text-[11px] text-[#4B5563] leading-snug line-clamp-2">
                        {product.shortDesc}
                      </p>
                    </div>

                    {/* Structured Specifications Block */}
                    <div className="pt-2 border-t border-[#CBD2DC] space-y-1.5 text-[11px] divide-y divide-[#CBD2DC]">
                      <div className="pt-0.5 flex items-start justify-between gap-1.5">
                        <span className="text-[#4B5563] font-medium shrink-0">
                          {product.isUniversal ? 'Aplicació:' : 'Compatib.:'}
                        </span>
                        <span className="text-[#111215] font-semibold text-right line-clamp-1">
                          {product.isUniversal ? 'Universal FIA' : product.compatibility[0]}
                        </span>
                      </div>

                      <div className="pt-1.5 flex items-start justify-between gap-1.5">
                        <span className="text-[#4B5563] font-medium shrink-0">Norma FIA:</span>
                        <span className="text-[#B45309] font-mono text-[10px] font-bold text-right line-clamp-1">
                          {product.fiaStandard}
                        </span>
                      </div>

                      <div className="pt-1.5 flex items-start justify-between gap-1.5">
                        <span className="text-[#4B5563] font-medium shrink-0">Ús / ITV:</span>
                        <span
                          className={`font-semibold text-right flex items-center justify-end gap-1 ${
                            product.streetLegal ? 'text-[#111215]' : 'text-[#B45309]'
                          }`}
                        >
                          {product.streetLegal ? (
                            <CheckCircle2 className="w-3 h-3 text-[#B45309] shrink-0" />
                          ) : (
                            <AlertTriangle className="w-3 h-3 text-[#B45309] shrink-0" />
                          )}
                          <span className="line-clamp-1">
                            {product.streetLegal ? 'Apte carrer' : 'Només competició'}
                          </span>
                        </span>
                      </div>

                      {product.technicalSpecs[0] && (
                        <div className="pt-1.5 flex items-start justify-between gap-1.5">
                          <span className="text-[#4B5563] font-medium shrink-0 truncate max-w-[95px]">
                            {product.technicalSpecs[0].label}:
                          </span>
                          <span className="text-[#111215] font-medium text-right line-clamp-1">
                            {product.technicalSpecs[0].value}
                          </span>
                        </div>
                      )}

                      <div className="pt-1.5 flex items-center justify-between gap-1.5">
                        <span className="text-[#4B5563] font-medium flex items-center gap-1 shrink-0">
                          <Truck className="w-3 h-3 text-[#B45309]" />
                          <span>Env.:</span>
                        </span>
                        <span className="text-[#111215] font-mono tabular-nums text-[10px] font-medium text-right truncate">
                          {product.shipping.cost} € · {product.shipping.deliveryTime}
                          {product.shipping.freeFrom ? ` (> ${product.shipping.freeFrom}€)` : ''}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-[#CBD2DC] space-y-1.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenSpecsModal(product)}
                          className="px-1.5 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#D5DAE2] text-[#111215] border border-[#CBD2DC] text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <FileText className="w-3 h-3 text-[#B45309] shrink-0" />
                          <span>Fitxa Tècnica</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadProductPdf(product)}
                          disabled={downloadingPdfId === product.id}
                          className="px-1.5 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#D5DAE2] disabled:opacity-60 text-[#B45309] border border-[#CBD2DC] text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {downloadingPdfId === product.id ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                              <span>Generant...</span>
                            </>
                          ) : (
                            <>
                              <FileDown className="w-3 h-3 shrink-0" />
                              <span>Descarregar PDF</span>
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className={`w-full px-2.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wide flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#FFD100] text-[#111215]'
                            : 'bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF]'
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
          <div className="mt-10 text-center py-16 bg-[#E4E7EC] rounded-2xl border border-[#CBD2DC]">
            <ShieldCheck className="w-10 h-10 text-[#B45309] mx-auto mb-3" />
            <p className="text-[#111215] font-semibold">
              No s’han trobat productes amb aquesta combinació de filtres.
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-4 px-4 py-2 bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-semibold rounded-lg cursor-pointer transition-colors"
            >
              Mostrar tots els {ALL_PRODUCTS.length} productes
            </button>
          </div>
        )}

        {/* Bottom Numbered Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 pt-6 border-t border-[#CBD2DC] flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handlePageChange(Math.max(1, safePage - 1))}
              disabled={safePage === 1}
              className="px-3 py-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] text-xs font-medium text-[#111215] hover:bg-[#D5DAE2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {pageNumbers.map((page, idx) =>
              page === 'ellipsis' ? (
                <span key={`ell-${idx}`} className="px-2 text-[#4B5563] font-mono">
                  …
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`min-w-[38px] px-3 py-2 rounded-lg text-xs font-mono tabular-nums font-bold transition-colors cursor-pointer border ${
                    safePage === page
                      ? 'bg-[#E10600] text-[#FFFFFF] border-[#E10600]'
                      : 'bg-[#E4E7EC] text-[#4B5563] border-[#CBD2DC] hover:bg-[#D5DAE2] hover:text-[#111215]'
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
              disabled={safePage === totalPages}
              className="px-3 py-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] text-xs font-medium text-[#111215] hover:bg-[#D5DAE2] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1"
            >
              <span>Següent</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Engineering Assistance CTA */}
        <div className="mt-14 p-6 rounded-2xl bg-[#E4E7EC] border border-[#CBD2DC] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="p-3 bg-[#F4F5F7] text-[#B45309] rounded-xl border border-[#CBD2DC] shrink-0">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#111215] font-heading">
                Vols combinar peces de gamma accessible i gamma pro per al teu pressupost de temporada?
              </h4>
              <p className="text-xs sm:text-sm text-[#4B5563] max-w-2xl mt-1">
                Els nostres enginyers t’ajuden a optimitzar on invertir (suspensions, frens, seguretat FIA 8855-2021) per a Peugeot 106/205, Audi Quattro, Escort, Subaru, Fabia RS, Peugeot 208, Hyundai i20 i Renault Clio.
              </p>
            </div>
          </div>
          <button
            onClick={onConsultEngineer}
            className="px-5 py-3 rounded-xl bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Consultar Enginyer</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
