import React, { useState } from 'react';
import { Search, ShoppingBag, Beer, ChevronRight, Plus, Minus, Info } from 'lucide-react';
import { Product, CartItem } from '../types';
import { BRANDS } from '../data/brands';

interface BrandCatalogueProps {
  cart: CartItem[];
  onAddToCart: (product: Product, packSize: string, quantity: number) => void;
  onUpdateCartQuantity: (product: Product, packSize: string, change: number) => void;
  onSelectProduct: (product: Product) => void;
  onNavigateToCart: () => void;
}

export default function BrandCatalogue({
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onSelectProduct,
  onNavigateToCart
}: BrandCatalogueProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Lager' | 'Traditional'>('All');

  // Filter products based on search and selected category
  const filteredProducts = BRANDS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate total items in cart for floating badge
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Helper to find quantity of a product in cart
  const getProductCartQty = (product: Product): number => {
    const item = cart.find(i => i.product.id === product.id && i.packSize === product.selectedPackSize);
    return item ? item.quantity : 0;
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF6EF] relative">
      
      {/* Search Header Banner */}
      <div className="bg-[#8B1E1E] text-white px-5 pt-6 pb-5 rounded-b-[24px] shadow-md shrink-0">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <Beer className="w-4 h-4 text-[#D9A441]" />
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-wider text-white/50 font-bold">Delta Hub</span>
              <span className="block text-xs font-bold text-[#D9A441]">Southerton Brewery</span>
            </div>
          </div>

          <button
            id="btn-nav-to-cart"
            onClick={onNavigateToCart}
            className="relative p-2.5 bg-white/10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/15 transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#FAF6EF]" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D9A441] text-[#221F1D] text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#8B1E1E] animate-bounce">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <input
            id="search-brands"
            type="text"
            placeholder="Search lager, sorghum, scuds..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/10 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold text-white placeholder-white/40 outline-none focus:bg-white/15 transition"
          />
        </div>
      </div>

      {/* Category Selection Filter */}
      <div className="flex items-center gap-2 px-5 py-3.5 shrink-0 overflow-x-auto scrollbar-none">
        {(['All', 'Lager', 'Traditional'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition duration-200 cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#8B1E1E] text-white shadow-sm'
                : 'bg-white text-[#221F1D]/60 border border-[#D9A441]/10 hover:border-[#8B1E1E]/30'
            }`}
          >
            {cat === 'All' ? 'All Beverages' : cat === 'Lager' ? 'Premium Lagers' : 'Sorghum & Traditional'}
          </button>
        ))}
      </div>

      {/* Brand Product Cards Grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-24">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
            <Beer className="w-12 h-12 text-[#221F1D]/20 animate-pulse" />
            <p className="text-sm font-semibold text-[#221F1D]/60">No beverages matching "{searchQuery}"</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="text-xs text-[#8B1E1E] font-bold underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredProducts.map(product => {
              const cartQty = getProductCartQty(product);

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#D9A441]/15 overflow-hidden flex shadow-sm hover:shadow-md transition duration-200"
                >
                  {/* Left Brand Visual Colored Panel (Representing bottle/logo colors) */}
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="w-24 shrink-0 flex flex-col items-center justify-center p-3 text-white text-center cursor-pointer select-none relative"
                    style={{ background: product.imageColor }}
                  >
                    <Beer className="w-8 h-8 text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] animate-pulse" />
                    <span className="text-[9px] font-black tracking-widest uppercase bg-black/40 text-white px-1 rounded mt-2">
                      {product.alcoholByVolume} ABV
                    </span>
                    <span className="text-[8px] text-white/80 mt-1 uppercase tracking-tight">
                      {product.type}
                    </span>
                  </div>

                  {/* Right Content Panel */}
                  <div className="flex-1 p-3 flex flex-col justify-between">
                    <div className="cursor-pointer" onClick={() => onSelectProduct(product)}>
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-extrabold text-[#221F1D] tracking-tight leading-tight">
                          {product.name}
                        </h3>
                        <Info className="w-3.5 h-3.5 text-[#221F1D]/30 hover:text-[#8B1E1E]" />
                      </div>
                      <p className="text-[10px] text-[#221F1D]/50 font-semibold uppercase mt-0.5">
                        {product.selectedPackSize}
                      </p>
                      <p className="text-xs text-[#221F1D]/60 line-clamp-1 mt-1 font-light">
                        {product.description}
                      </p>
                    </div>

                    {/* Stepper & Price Footer */}
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-black/5">
                      <span className="text-sm font-black text-[#8B1E1E]">
                        ${product.price.toFixed(2)}
                      </span>

                      {/* Add to Cart Stepper */}
                      {cartQty === 0 ? (
                        <button
                          id={`btn-add-to-cart-${product.id}`}
                          onClick={() => onAddToCart(product, product.selectedPackSize, 1)}
                          className="bg-[#8B1E1E] hover:bg-[#A02323] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition active:scale-95 shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      ) : (
                        <div className="flex items-center bg-[#8B1E1E]/5 rounded-lg border border-[#8B1E1E]/20 p-0.5">
                          <button
                            id={`btn-decrement-${product.id}`}
                            onClick={() => onUpdateCartQuantity(product, product.selectedPackSize, -1)}
                            className="p-1 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded transition cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-black text-[#221F1D]">
                            {cartQty}
                          </span>
                          <button
                            id={`btn-increment-${product.id}`}
                            onClick={() => onUpdateCartQuantity(product, product.selectedPackSize, 1)}
                            className="p-1 text-[#8B1E1E] hover:bg-[#8B1E1E]/10 rounded transition cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Bottom Quick Cart Bar (Nudges if items exist) */}
      {totalCartItems > 0 && (
        <div className="absolute bottom-5 inset-x-5 bg-gradient-to-r from-[#8B1E1E] to-[#A02323] text-white p-3.5 rounded-2xl flex items-center justify-between shadow-lg border border-white/10 z-20 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/15 rounded-xl border border-white/10">
              <ShoppingBag className="w-4 h-4 text-[#D9A441]" />
            </div>
            <div>
              <p className="text-[10px] text-white/60 font-semibold uppercase tracking-wider">Active Shopping Cart</p>
              <p className="text-xs font-bold text-white">
                {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <button
            id="btn-floating-view-cart"
            onClick={onNavigateToCart}
            className="bg-[#D9A441] text-[#221F1D] hover:bg-[#c29135] text-xs font-black px-4 py-2 rounded-xl flex items-center gap-1 cursor-pointer transition shadow-sm active:scale-95"
          >
            Checkout
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
