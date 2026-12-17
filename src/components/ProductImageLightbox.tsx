import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProductItem } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import { translateProduct } from '../i18n/translateProduct';

interface Props {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductImageLightbox: React.FC<Props> = ({ product, onClose }) => {
  const { lang, t } = useLanguage();
  const numberLocale = lang === 'en' ? 'en-GB' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'ca-ES';

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const localized = translateProduct(product, lang);

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden text-[#111215]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-product-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-[#4B5563]">
              <span className="text-[#E10600] font-bold">{localized.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{localized.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#111215] font-sans font-semibold">{localized.categoryLabel}</span>
            </div>
            <h3
              id="lightbox-product-title"
              className="text-sm sm:text-base font-bold font-heading text-[#111215] truncate mt-0.5"
            >
              {localized.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors shrink-0 cursor-pointer"
            aria-label={t.lightbox.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Large Image Container */}
        <div className="bg-[#FFFFFF] p-4 sm:p-6 flex items-center justify-center">
          <img
            src={localized.image}
            alt={localized.name}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg"
          />
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#E4E7EC] border-t border-[#CBD2DC] flex items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#4B5563] font-mono">
            <span className="text-[#B45309] font-bold">{localized.fiaStandard}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#111215] font-black text-sm">
              {localized.priceEstimate.toLocaleString(numberLocale)} €
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer shrink-0"
          >
            {t.lightbox.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
