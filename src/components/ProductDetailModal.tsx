import React, { useState, useEffect } from 'react';
import { X, Beer, ShieldAlert, Plus, Minus, CheckCircle } from 'lucide-react';
import { Product, CartItem } from '../types';

interface ProductDetailModalProps {
  product: Product;
  cart: CartItem[];
  onClose: () => void;
  onAddToCart: (product: Product, packSize: string, quantity: number) => void;
}

export default function ProductDetailModal({
  product,
  cart,
  onClose,
  onAddToCart
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState(product.packSizes[0]);
  const [qty, setQty] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  // Check if this product/pack size combination is already in the cart to initialize quantity
  useEffect(() => {
    const existing = cart.find(
      item => item.product.id === product.id && item.packSize === selectedSize
    );
    if (existing) {
      setQty(existing.quantity);
    } else {
      setQty(1);
    }
  }, [selectedSize, product, cart]);

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
  };

  const handleAdd = () => {
    onAddToCart(product, selectedSize, qty);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
    }, 1200);
  };

  // Adjust price slightly based on pack sizes for realism
  const getDynamicPrice = () => {
    if (selectedSize.includes('Quart') || selectedSize.includes('Scud') || selectedSize.includes('750ml')) {
      return product.price * 1.5;
    }
    if (selectedSize.includes('500ml') || selectedSize.includes('1L')) {
      return product.price * 1.25;
    }
    return product.price;
  };

  const currentPrice = getDynamicPrice();

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col justify-end z-40 animate-fade-in select-none">
      
      {/* Tap outside area to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Drawer Container */}
      <div className="bg-[#FAF6EF] rounded-t-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[90%] animate-slide-up relative">
        
        {/* Colorful Brand Header Block */}
        <div
          className="h-32 relative flex items-center justify-center p-6 text-white"
          style={{ background: product.imageColor }}
        >
          <button
            id="btn-close-detail"
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/30 hover:bg-black/40 text-white p-2 rounded-full transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full font-bold">
              {product.type} • {product.alcoholByVolume} ABV
            </span>
            <h2 className="text-xl font-black mt-1 drop-shadow-sm uppercase">
              {product.name}
            </h2>
          </div>
        </div>

        {/* Info Area */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">Brewing History & Taste</h4>
            <p className="text-xs text-[#221F1D]/70 leading-relaxed font-light">
              {product.description} Carefully brewed to the highest global standards at Delta Beverages Southerton and Belmont Breweries, utilizing local ingredients for an authentic Zimbabwean refresh.
            </p>
          </div>

          {/* Pack Sizes */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">Select Packaging</h4>
            <div className="flex flex-wrap gap-2">
              {product.packSizes.map(size => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => handleSizeChange(size)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                      isSelected
                        ? 'bg-[#8B1E1E]/10 border-[#8B1E1E] text-[#8B1E1E]'
                        : 'bg-white border-[#D9A441]/10 text-[#221F1D]/60 hover:border-[#D9A441]/30'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Pricing Selector */}
          <div className="flex items-center justify-between bg-white border border-[#D9A441]/15 p-4 rounded-2xl shadow-sm">
            <div>
              <span className="block text-[10px] text-[#221F1D]/40 font-bold uppercase">Price per unit</span>
              <span className="text-lg font-black text-[#8B1E1E]">${currentPrice.toFixed(2)}</span>
            </div>

            <div className="flex items-center bg-[#8B1E1E]/5 border border-[#8B1E1E]/20 rounded-xl p-1">
              <button
                id="btn-modal-decrement"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="p-1.5 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded-lg transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-black text-[#221F1D]">
                {qty}
              </span>
              <button
                id="btn-modal-increment"
                onClick={() => setQty(qty + 1)}
                className="p-1.5 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded-lg transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Button Area */}
          <div className="pt-2">
            {showSuccess ? (
              <div className="w-full bg-[#5C7A29] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md animate-bounce">
                <CheckCircle className="w-5 h-5" />
                Cart updated successfully!
              </div>
            ) : (
              <button
                id="btn-add-detail-to-cart"
                onClick={handleAdd}
                className="w-full bg-[#8B1E1E] hover:bg-[#A02323] text-white font-black py-4 rounded-xl shadow-md transition duration-200 cursor-pointer active:scale-95 flex items-center justify-center gap-2"
              >
                Add {qty} to Cart • ${(currentPrice * qty).toFixed(2)}
              </button>
            )}
          </div>
        </div>

        {/* Compliance Footer inside drawer */}
        <div className="bg-[#FAF6EF]/80 px-6 py-3.5 border-t border-black/5 text-center shrink-0">
          <p className="text-[9px] text-[#C1622D] font-extrabold uppercase tracking-wide">
            ⚠️ 18+ Age Verification Gate Active. Drink Responsibly.
          </p>
        </div>
      </div>
    </div>
  );
}
