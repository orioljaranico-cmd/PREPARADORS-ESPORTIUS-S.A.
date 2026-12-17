import React from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Calendar,
  Award,
  Layers,
  Scale,
  Send,
  Truck,
  Car,
  AlertTriangle,
  FileDown,
  Loader2,
  ZoomIn,
} from 'lucide-react';
import { ProductItem } from '../data/mockData';
import { generateProductPdf } from '../utils/pdfGenerator';
import { ProductImageLightbox } from './ProductImageLightbox';
import { useLanguage } from '../i18n/LanguageContext';
import { translateProduct } from '../i18n/translateProduct';

interface Props {
  product: ProductItem | null;
  onClose: () => void;
  onAddToQuote: (product: ProductItem) => void;
}

export const TechnicalModal: React.FC<Props> = ({ product, onClose, onAddToQuote }) => {
  const { lang, t } = useLanguage();
  const numberLocale = lang === 'en' ? 'en-GB' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'ca-ES';
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);
  const [isImageZoomed, setIsImageZoomed] = React.useState(false);

  React.useEffect(() => {
    setIsImageZoomed(false);
  }, [product]);

  if (!product) return null;

  const localizedProduct = translateProduct(product, lang);

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateProductPdf(localizedProduct);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-3xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden text-[#111215]"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4B5563]">
              <span className="font-semibold text-[#E10600]">{localizedProduct.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#111215]">{localizedProduct.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{localizedProduct.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className={localizedProduct.tier === 'pro' ? 'text-[#E10600] font-semibold' : 'text-[#B45309] font-semibold'}>
                {localizedProduct.tierLabel}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111215] mt-1 leading-snug">
              {localizedProduct.name}
            </h3>
            <p className="text-xs font-mono text-[#4B5563] mt-1">
              {t.technicalModal.fiaStandardPrefix} <span className="text-[#B45309] font-semibold">{localizedProduct.fiaStandard}</span> · {t.technicalModal.refPrefix} {localizedProduct.homologationNumber}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors shrink-0 cursor-pointer"
            aria-label={t.technicalModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Top Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-[#E4E7EC] p-4 rounded-xl border border-[#CBD2DC]">
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={() => setIsImageZoomed(true)}
                className="group/img relative w-full block cursor-zoom-in rounded-lg overflow-hidden border border-[#CBD2DC] bg-[#FFFFFF] focus:outline-none"
                aria-label={`${t.technicalModal.zoomAriaPrefix} ${localizedProduct.name}`}
                title={t.technicalModal.zoomTitle}
              >
                <img
                  src={localizedProduct.image}
                  alt={localizedProduct.name}
                  className="w-full aspect-[4/3] object-cover group-hover/img:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 right-2 p-1.5 rounded bg-[#F4F5F7] border border-[#CBD2DC] text-[#111215] opacity-0 group-hover/img:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </button>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs">
                {localizedProduct.streetLegal ? (
                  <span className="text-[#111215] flex items-center gap-1.5 font-medium text-center">
                    <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>{localizedProduct.streetLegalLabel}</span>
                  </span>
                ) : (
                  <span className="text-[#B45309] flex items-center gap-1.5 font-medium text-center">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{localizedProduct.streetLegalLabel}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-[#4B5563] text-sm leading-relaxed">{localizedProduct.fullDesc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC]">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B45309]" /> {t.technicalModal.validityLabel}
                  </span>
                  <span className="text-[#111215] font-medium">{localizedProduct.validity}</span>
                </div>
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC]">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Scale className="w-3.5 h-3.5 text-[#B45309]" /> {t.technicalModal.weightLabel}
                  </span>
                  <span className="text-[#111215] font-medium font-mono">{localizedProduct.weight}</span>
                </div>
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC] sm:col-span-2">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Layers className="w-3.5 h-3.5 text-[#B45309]" /> {t.technicalModal.materialsHeading}
                  </span>
                  <span className="text-[#111215] font-medium">{localizedProduct.material}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Compatibility & Shipping Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5">
                {localizedProduct.isUniversal ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#B45309]" /> {t.technicalModal.compatLabel}
                  </>
                ) : (
                  <>
                    <Car className="w-4 h-4 text-[#E10600]" /> {t.technicalModal.compatLabel}
                  </>
                )}
              </h4>
              <ul className="space-y-1 text-xs text-[#111215]">
                {localizedProduct.compatibility.map((car, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#E10600] font-bold">•</span>
                    <span>{car}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#B45309]" /> {t.technicalModal.logisticsHeading}
              </h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.technicalModal.deliveryTimeLabel}:</span>
                  <span className="text-[#111215] font-semibold">{localizedProduct.shipping.deliveryTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.technicalModal.shippingCostLabel}:</span>
                  <span className="text-[#111215] font-mono font-semibold">
                    {localizedProduct.shipping.cost} €{' '}
                    {localizedProduct.shipping.freeFrom ? `(${t.technicalModal.freeFromPrefix} ${localizedProduct.shipping.freeFrom} €)` : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.technicalModal.carrierLabel}:</span>
                  <span className="text-[#111215]">{localizedProduct.shipping.carrier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">Stock:</span>
                  <span className="text-[#B45309] font-semibold">
                    {localizedProduct.inStockParcAssistencia ? t.catalog.inStockFast : t.catalog.madeToOrder}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#E10600]" /> {t.technicalModal.specsHeading}
            </h4>
            <div className="border border-[#CBD2DC] rounded-xl overflow-hidden bg-[#FFFFFF] divide-y divide-[#CBD2DC] text-sm">
              {localizedProduct.technicalSpecs.map((spec, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row justify-between py-2.5 px-4 gap-1">
                  <span className="text-[#4B5563] font-medium text-xs sm:text-sm">{spec.label}</span>
                  <span className="text-[#111215] font-mono tabular-nums text-xs sm:text-sm sm:text-right font-semibold">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Disciplines */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
            <span className="font-semibold text-[#111215]">{t.technicalModal.disciplinesLabel}:</span>
            <span>{localizedProduct.disciplines.join(' · ')}</span>
          </div>

          {/* Price Strip */}
          <div className="p-4 bg-[#E4E7EC] rounded-xl border border-[#CBD2DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#E10600] text-[#FFFFFF] rounded-lg shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-[#111215]">PreparadorsEsportius S.A.</p>
                <p className="text-[#4B5563]">
                  FIA / ECE {localizedProduct.fiaStandard} · {localizedProduct.homologationNumber}
                </p>
              </div>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="text-xl font-bold font-mono tabular-nums text-[#E10600]">
                {localizedProduct.priceEstimate.toLocaleString(numberLocale)} €
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#4B5563] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0" />
            <span>FIA · {localizedProduct.fiaStandard}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#4B5563] hover:text-[#111215] rounded-lg border border-[#CBD2DC] bg-[#F4F5F7] hover:bg-[#D5DAE2] transition-colors w-full sm:w-auto cursor-pointer"
            >
              {t.technicalModal.closeBtn}
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="px-4 py-2 text-sm font-bold text-[#111215] bg-[#FFD100] hover:bg-[#E6BC00] disabled:opacity-60 rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.technicalModal.generatingPdf}</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>{t.technicalModal.downloadPdfBtn}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToQuote(localizedProduct);
                onClose();
              }}
              className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>{t.technicalModal.addToCartBtn}</span>
            </button>
          </div>
        </div>
      </div>

      <ProductImageLightbox
        product={isImageZoomed ? localizedProduct : null}
        onClose={() => setIsImageZoomed(false)}
      />
    </div>
  );
};
