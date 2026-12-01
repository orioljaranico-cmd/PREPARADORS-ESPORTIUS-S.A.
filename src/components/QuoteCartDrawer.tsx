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
  onExploreCatalog: () => void;
}

export const QuoteCartDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedToForm,
  onClearCart,
  onExploreCatalog
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.priceEstimate * item.quantity, 0);
  const iva = subtotal * 0.21;
  const total = subtotal + iva;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/55 flex justify-end">
      <div 
        className="w-full max-w-md bg-[#F4F5F7] border-l border-[#CBD2DC] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300 text-[#111215]"
        role="dialog"
      >
        {/* Top header */}
        <div className="p-5 border-b border-[#CBD2DC] flex items-center justify-between bg-[#E4E7EC]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#E10600] text-[#FFFFFF] rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold font-heading text-lg text-[#111215]">
                Cistella
              </h3>
              <p className="text-xs text-[#4B5563]">
                {items.length} {items.length === 1 ? 'component seleccionat' : 'components seleccionats'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label="Tancar panell"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-[#E4E7EC] text-[#B45309] flex items-center justify-center mx-auto mb-4 border border-[#CBD2DC]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-base font-semibold text-[#111215] mb-1">
                La cistella és buida
              </h4>
              <p className="text-xs text-[#4B5563] max-w-xs mx-auto mb-6">
                Afegeix accessoris o recanvis des del catàleg a la teva cistella tècnica de ral·li.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onExploreCatalog();
                }}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Explorar Catàleg <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="bg-[#E4E7EC] p-3.5 rounded-xl border border-[#CBD2DC] flex gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-[#CBD2DC] bg-[#FFFFFF] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5 className="text-xs font-semibold text-[#111215] line-clamp-1">
                      {item.product.name}
                    </h5>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-[#4B5563] hover:text-[#E10600] p-1 cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] text-[#B45309] font-mono font-semibold block truncate">
                    {item.product.fiaStandard} · {item.product.shipping.deliveryTime}
                  </span>
                  
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#CBD2DC]">
                    <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#CBD2DC] rounded px-1.5 py-0.5 text-xs">
                      <button
                        onClick={() => onUpdateQty(item.product.id, -1)}
                        className="text-[#4B5563] hover:text-[#111215] px-1 font-bold cursor-pointer"
                        title="Restar unitat"
                      >
                        -
                      </button>
                      <span className="font-mono tabular-nums text-[#111215] font-medium">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, 1)}
                        className="text-[#4B5563] hover:text-[#111215] px-1 font-bold cursor-pointer"
                        title="Sumar unitat"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs font-bold font-mono tabular-nums text-[#111215]">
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
          <div className="p-4 border-t border-[#CBD2DC] bg-[#E4E7EC] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#4B5563]">
                <span>Subtotal estimat</span>
                <span className="font-mono tabular-nums">{subtotal.toLocaleString('ca-ES')} €</span>
              </div>
              <div className="flex justify-between text-[#4B5563]">
                <span>IVA reglamentari (21%)</span>
                <span className="font-mono tabular-nums">{iva.toLocaleString('ca-ES')} €</span>
              </div>
              <div className="flex justify-between text-[#111215] font-bold text-sm pt-1 border-t border-[#CBD2DC]">
                <span>Total Estimació</span>
                <span className="font-mono tabular-nums text-[#E10600]">{total.toLocaleString('ca-ES')} €</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClearCart}
                className="py-2.5 px-3 text-xs text-[#4B5563] hover:text-[#111215] rounded-lg border border-[#CBD2DC] bg-[#F4F5F7] hover:bg-[#D5DAE2] transition-colors cursor-pointer"
                title="Buidar selecció"
              >
                Buidar
              </button>
              <button
                onClick={() => {
                  onClose();
                  onProceedToForm();
                }}
                className="flex-1 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Tramitar amb Formulari <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[10px] text-[#4B5563] text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#B45309]" />
              Preu sense compromís. Validat pel nostre equip d'enginyers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
