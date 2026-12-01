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
} from 'lucide-react';
import { ProductItem } from '../data/mockData';
import { generateProductPdf } from '../utils/pdfGenerator';

interface Props {
  product: ProductItem | null;
  onClose: () => void;
  onAddToQuote: (product: ProductItem) => void;
}

export const TechnicalModal: React.FC<Props> = ({ product, onClose, onAddToQuote }) => {
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);

  if (!product) return null;

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateProductPdf(product);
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
              <span className="font-semibold text-[#E10600]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#111215]">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className={product.tier === 'pro' ? 'text-[#E10600] font-semibold' : 'text-[#B45309] font-semibold'}>
                {product.tierLabel}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-[#111215] mt-1 leading-snug">
              {product.name}
            </h3>
            <p className="text-xs font-mono text-[#4B5563] mt-1">
              Norma FIA: <span className="text-[#B45309] font-semibold">{product.fiaStandard}</span> · Ref: {product.homologationNumber}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors shrink-0 cursor-pointer"
            aria-label="Tancar finestra"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Top Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-[#E4E7EC] p-4 rounded-xl border border-[#CBD2DC]">
            <div className="md:col-span-1">
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-[4/3] object-cover rounded-lg border border-[#CBD2DC] bg-[#FFFFFF]"
              />
              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs">
                {product.streetLegal ? (
                  <span className="text-[#111215] flex items-center gap-1.5 font-medium text-center">
                    <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>{product.streetLegalLabel}</span>
                  </span>
                ) : (
                  <span className="text-[#B45309] flex items-center gap-1.5 font-medium text-center">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{product.streetLegalLabel}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-[#4B5563] text-sm leading-relaxed">{product.fullDesc}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC]">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B45309]" /> Vigència Homologació
                  </span>
                  <span className="text-[#111215] font-medium">{product.validity}</span>
                </div>
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC]">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Scale className="w-3.5 h-3.5 text-[#B45309]" /> Pes Verificat
                  </span>
                  <span className="text-[#111215] font-medium font-mono">{product.weight}</span>
                </div>
                <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#CBD2DC] sm:col-span-2">
                  <span className="text-[#4B5563] flex items-center gap-1.5 mb-0.5">
                    <Layers className="w-3.5 h-3.5 text-[#B45309]" /> Materials & Construcció
                  </span>
                  <span className="text-[#111215] font-medium">{product.material}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Compatibility & Shipping Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5">
                {product.isUniversal ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#B45309]" /> Aplicació Universal (No depèn del cotxe)
                  </>
                ) : (
                  <>
                    <Car className="w-4 h-4 text-[#E10600]" /> Vehicles Compatibles
                  </>
                )}
              </h4>
              <ul className="space-y-1 text-xs text-[#111215]">
                {product.compatibility.map((car, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#E10600] font-bold">•</span>
                    <span>{car}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#B45309]" /> Enviament i Lliurament
              </h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">Termini estimat:</span>
                  <span className="text-[#111215] font-semibold">{product.shipping.deliveryTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">Cost enviament:</span>
                  <span className="text-[#111215] font-mono font-semibold">
                    {product.shipping.cost} €{' '}
                    {product.shipping.freeFrom ? `(Gratuït > ${product.shipping.freeFrom} €)` : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">Agència:</span>
                  <span className="text-[#111215]">{product.shipping.carrier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">Estoc Assistència:</span>
                  <span className="text-[#B45309] font-semibold">
                    {product.inStockParcAssistencia ? 'Disponible immediat' : 'Fabricació sota comanda'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#E10600]" /> Característiques Tècniques
            </h4>
            <div className="border border-[#CBD2DC] rounded-xl overflow-hidden bg-[#FFFFFF] divide-y divide-[#CBD2DC] text-sm">
              {product.technicalSpecs.map((spec, idx) => (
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
            <span className="font-semibold text-[#111215]">Disciplines aptes:</span>
            <span>{product.disciplines.join(' · ')}</span>
          </div>

          {/* Price Strip */}
          <div className="p-4 bg-[#E4E7EC] rounded-xl border border-[#CBD2DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#E10600] text-[#FFFFFF] rounded-lg shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-[#111215]">Documentació Oficial PreparadorsEsportius S.A.</p>
                <p className="text-[#4B5563]">
                  S’entrega amb certificat FIA/ECE o dossier tècnic corresponents segons la peça.
                </p>
              </div>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="text-xs text-[#4B5563] block">Preu unitari (sense IVA)</span>
              <span className="text-xl font-bold font-mono tabular-nums text-[#E10600]">
                {product.priceEstimate.toLocaleString('ca-ES')} €
              </span>
              <span className="text-[10px] font-mono text-[#4B5563] block mt-0.5">
                Preus actualitzats al 2026
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#4B5563] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0" />
            <span>Verificat per enginyers d’homologació</span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#4B5563] hover:text-[#111215] rounded-lg border border-[#CBD2DC] bg-[#F4F5F7] hover:bg-[#D5DAE2] transition-colors w-full sm:w-auto cursor-pointer"
            >
              Tancar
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
                  <span>Generant PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>Descarregar Fitxa PDF</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToQuote(product);
                onClose();
              }}
              className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>Afegir a la Cistella</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
