import React from 'react';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, AlertCircle, Sparkles, Navigation, Beer } from 'lucide-react';
import { CartItem } from '../types';
import { CONFIG } from '../data/brands';

interface CartViewProps {
  cart: CartItem[];
  onUpdateCartQuantity: (product: any, packSize: string, change: number) => void;
  onRemoveItem: (productId: string, packSize: string) => void;
  onNavigateBack: () => void;
  onProceedToCheckout: () => void;
}

export default function CartView({
  cart,
  onUpdateCartQuantity,
  onRemoveItem,
  onNavigateBack,
  onProceedToCheckout
}: CartViewProps) {
  
  // Calculate dynamic price per unit matching the detail modal
  const getCartItemUnitPrice = (item: CartItem) => {
    const { product, packSize } = item;
    if (packSize.includes('Quart') || packSize.includes('Scud') || packSize.includes('750ml')) {
      return product.price * 1.5;
    }
    if (packSize.includes('500ml') || packSize.includes('1L')) {
      return product.price * 1.25;
    }
    return product.price;
  };

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const subtotal = cart.reduce((sum, item) => {
    const unitPrice = getCartItemUnitPrice(item);
    return sum + (unitPrice * item.quantity);
  }, 0);

  // Delivery fee rules
  const meetsThreshold = totalQuantity >= CONFIG.DELIVERY_FEE_THRESHOLD_ITEMS;
  const deliveryFee = meetsThreshold ? CONFIG.FREE_DELIVERY_VALUE : CONFIG.DELIVERY_FEE_UNDER_THRESHOLD;
  const totalOrderAmount = subtotal + deliveryFee;
  const itemsNeededForFree = CONFIG.DELIVERY_FEE_THRESHOLD_ITEMS - totalQuantity;
  const progressPercent = Math.min(100, (totalQuantity / CONFIG.DELIVERY_FEE_THRESHOLD_ITEMS) * 100);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF6EF]">
      {/* Header */}
      <div className="bg-white border-b border-[#D9A441]/10 px-5 py-4 flex items-center gap-3 shrink-0">
        <button
          id="btn-cart-back"
          onClick={onNavigateBack}
          className="p-1.5 hover:bg-black/5 rounded-full transition cursor-pointer text-[#8B1E1E]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-base font-extrabold text-[#221F1D]">Your Drinks Cart</h2>
        <span className="ml-auto text-xs font-black bg-[#8B1E1E]/10 text-[#8B1E1E] px-2.5 py-1 rounded-full">
          {totalQuantity} {totalQuantity === 1 ? 'Unit' : 'Units'}
        </span>
      </div>

      {/* Main Area */}
      {cart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="p-4 bg-white border border-[#D9A441]/15 rounded-full shadow-sm text-[#D9A441]/40">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-[#221F1D]">Your cart is empty</p>
            <p className="text-xs text-[#221F1D]/50 leading-relaxed max-w-xs">
              Go back to the catalogue and select your favorite Delta Beverages lagers or sorghum beers.
            </p>
          </div>
          <button
            id="btn-cart-browse"
            onClick={onNavigateBack}
            className="bg-[#8B1E1E] hover:bg-[#A02323] text-white text-xs font-bold px-6 py-3 rounded-xl transition shadow-sm cursor-pointer"
          >
            Start Browsing
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* List of items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cart.map(item => {
              const unitPrice = getCartItemUnitPrice(item);
              const itemTotal = unitPrice * item.quantity;

              return (
                <div
                  key={`${item.product.id}-${item.packSize}`}
                  className="bg-white border border-[#D9A441]/15 p-3 rounded-2xl flex items-center gap-3 shadow-xs"
                >
                  {/* Decorative Brand Indicator */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ background: item.product.imageColor }}
                  >
                    <Beer className="w-5 h-5" />
                  </div>

                  {/* Detail Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-extrabold text-[#221F1D] truncate leading-tight">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-[#221F1D]/50 font-bold uppercase mt-0.5">
                      {item.packSize} • ${unitPrice.toFixed(2)}/ea
                    </p>
                    <span className="text-xs font-black text-[#8B1E1E] block mt-1">
                      Subtotal: ${itemTotal.toFixed(2)}
                    </span>
                  </div>

                  {/* Stepper Controls */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-[#8B1E1E]/5 rounded-lg border border-[#8B1E1E]/20 p-0.5">
                      <button
                        onClick={() => onUpdateCartQuantity(item.product, item.packSize, -1)}
                        className="p-1 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded transition cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-black text-[#221F1D]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateCartQuantity(item.product, item.packSize, 1)}
                        className="p-1 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id, item.packSize)}
                      className="p-2 text-[#C1622D]/60 hover:text-[#C1622D] hover:bg-[#C1622D]/10 rounded-lg transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Delivery Nudge Banner and Summary Section */}
          <div className="bg-white border-t border-[#D9A441]/15 p-5 space-y-4 shrink-0 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
            
            {/* Delivery Threshold Logic View */}
            <div className="p-3.5 rounded-xl border relative overflow-hidden transition-all duration-300 bg-[#FAF6EF]/60 border-[#D9A441]/10">
              <div className="flex items-start gap-2.5 relative z-10">
                {meetsThreshold ? (
                  <Sparkles className="w-4.5 h-4.5 text-[#5C7A29] shrink-0 mt-0.5 animate-pulse" />
                ) : (
                  <AlertCircle className="w-4.5 h-4.5 text-[#C1622D] shrink-0 mt-0.5" />
                )}
                
                <div className="flex-1 space-y-1">
                  <p className="text-xs font-extrabold text-[#221F1D]">
                    {meetsThreshold 
                      ? 'Congratulations! FREE Delivery Unlocked 🎉' 
                      : `Add ${itemsNeededForFree} more unit${itemsNeededForFree === 1 ? '' : 's'} for FREE delivery`
                    }
                  </p>
                  <p className="text-[10px] text-[#221F1D]/50 leading-tight">
                    Zimbabwe local bulk rate threshold: 10 or more items qualify for complimentary delivery. Under 10 items is a flat ${CONFIG.DELIVERY_FEE_UNDER_THRESHOLD.toFixed(2)} fee.
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 h-2 bg-black/5 rounded-full overflow-hidden relative z-10 border border-white/5">
                <div 
                  className={`h-full transition-all duration-500 rounded-full ${meetsThreshold ? 'bg-[#5C7A29]' : 'bg-[#C1622D]'}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs font-semibold text-[#221F1D]/70 border-b border-black/5 pb-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#221F1D]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1">
                  Delivery Fee
                  <span className="text-[9px] bg-[#D9A441]/20 text-[#8B1E1E] font-bold px-1 rounded uppercase">
                    {totalQuantity} Units
                  </span>
                </span>
                <span className={`font-bold ${meetsThreshold ? 'text-[#5C7A29]' : 'text-[#C1622D]'}`}>
                  {meetsThreshold ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-[#221F1D] pt-2">
                <span className="text-[#8B1E1E]">Total Order Amount</span>
                <span className="text-[#8B1E1E]">${totalOrderAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Check Out CTA */}
            <button
              id="btn-proceed-to-checkout"
              onClick={onProceedToCheckout}
              className="w-full bg-[#8B1E1E] hover:bg-[#A02323] text-white font-black py-3.5 rounded-xl text-center shadow-md transition cursor-pointer active:scale-95 flex items-center justify-center gap-2"
            >
              Proceed to Delivery Details
              <Navigation className="w-4 h-4 text-[#D9A441]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
