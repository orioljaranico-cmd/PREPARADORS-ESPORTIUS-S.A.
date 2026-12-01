import React from 'react';
import { X, Trash2, Send, ShoppingBag, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { ProductItem } from '../data/mockData';

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToForm: () => void;
  onClearCart: () => void;
}

export const QuoteCartDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedToForm,
  onClearCart
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.priceEstimate * item.quantity, 0);
  const iva = subtotal * 0.21;
  const total = subtotal + iva;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 flex justify-end">
      <div 
        className="w-full max-w-md bg-[#1C1E24] border-l border-[#2A2D36] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300 text-[#F4F5F7]"
        role="dialog"
      >
        {/* Top header */}
        <div className="p-5 border-b border-[#2A2D36] flex items-center justify-between bg-[#111215]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#E10600] text-[#F4F5F7] rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold font-heading text-lg text-[#F4F5F7]">
                Cistella
              </h3>
              <p className="text-xs text-[#9CA3AF]">
                {items.length} {items.length === 1 ? 'component seleccionat' : 'components seleccionats'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#9CA3AF] hover:text-[#F4F5F7] rounded-lg hover:bg-[#1C1E24] transition-colors cursor-pointer"
            aria-label="Tancar panell"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-[#111215] text-[#FFD100] flex items-center justify-center mx-auto mb-4 border border-[#2A2D36]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-base font-semibold text-[#F4F5F7] mb-1">
                La cistella és buida
              </h4>
              <p className="text-xs text-[#9CA3AF] max-w-xs mx-auto mb-6">
                Afegeix accessoris o recanvis des del catàleg a la teva cistella tècnica de ral·li.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F4F5F7] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Explorar Catàleg <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="bg-[#111215] p-3.5 rounded-xl border border-[#2A2D36] hover:border-[#FFD100] transition-colors flex gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-[#2A2D36] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5 className="text-xs font-semibold text-[#F4F5F7] line-clamp-1">
                      {item.product.name}
                    </h5>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-[#9CA3AF] hover:text-[#E10600] p-1 cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] text-[#FFD100] font-mono block truncate">
                    {item.product.fiaStandard} · {item.product.shipping.deliveryTime}
                  </span>
                  
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#2A2D36]">
                    <div className="flex items-center gap-2 bg-[#1C1E24] border border-[#2A2D36] rounded px-1.5 py-0.5 text-xs">
                      <button
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        className="text-[#9CA3AF] hover:text-[#F4F5F7] px-1 font-bold cursor-pointer"
                        title="Restar unitat"
                      >
                        -
                      </button>
                      <span className="font-mono tabular-nums text-[#F4F5F7] font-medium">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        className="text-[#9CA3AF] hover:text-[#F4F5F7] px-1 font-bold cursor-pointer"
                        title="Sumar unitat"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs font-bold font-mono tabular-nums text-[#F4F5F7]">
                      {(item.product.priceEstimate * item.quantity).toLocaleString('ca-ES')} €
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bottom actions */}
        {items.length > 0 && (
          <div className="p-4 border-t border-[#2A2D36] bg-[#111215] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#9CA3AF]">
                <span>Subtotal estimat</span>
                <span className="font-mono tabular-nums">{subtotal.toLocaleString('ca-ES')} €</span>
              </div>
              <div className="flex justify-between text-[#9CA3AF]">
                <span>IVA reglamentari (21%)</span>
                <span className="font-mono tabular-nums">{iva.toLocaleString('ca-ES')} €</span>
              </div>
              <div className="flex justify-between text-[#F4F5F7] font-bold text-sm pt-1 border-t border-[#2A2D36]">
                <span>Total Estimació</span>
                <span className="font-mono tabular-nums text-[#FFD100]">{total.toLocaleString('ca-ES')} €</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClearCart}
                className="py-2.5 px-3 text-xs text-[#9CA3AF] hover:text-[#F4F5F7] rounded-lg border border-[#2A2D36] hover:bg-[#1C1E24] transition-colors cursor-pointer"
                title="Buidar selecció"
              >
                Buidar
              </button>
              <button
                onClick={() => {
                  onClose();
                  onProceedToForm();
                }}
                className="flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#F4F5F7] bg-[#E10600] hover:bg-[#C40500] rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Tramitar amb Formulari <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[10px] text-[#9CA3AF] text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#FFD100]" />
              Preu sense compromís. Validat pel nostre equip d'enginyers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
