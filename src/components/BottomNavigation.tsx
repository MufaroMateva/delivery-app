import React from 'react';
import { Beer, ShoppingBag, User } from 'lucide-react';
import { CartItem } from '../types';

interface BottomNavigationProps {
  activeTab: 'browse' | 'cart' | 'profile';
  setActiveTab: (tab: 'browse' | 'cart' | 'profile') => void;
  cart: CartItem[];
}

export default function BottomNavigation({
  activeTab,
  setActiveTab,
  cart
}: BottomNavigationProps) {
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-white border-t border-[#D9A441]/10 px-6 py-2.5 flex items-center justify-around shrink-0 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] z-30">
      
      {/* Tab 1: Catalogue Browse */}
      <button
        id="nav-tab-browse"
        onClick={() => setActiveTab('browse')}
        className={`flex flex-col items-center gap-1 py-1 px-3 transition duration-200 cursor-pointer relative ${
          activeTab === 'browse' ? 'text-[#8B1E1E]' : 'text-[#221F1D]/40 hover:text-[#221F1D]/60'
        }`}
      >
        <Beer className="w-5 h-5" />
        <span className="text-[9px] font-black uppercase tracking-wider">Browse</span>
        {activeTab === 'browse' && (
          <div className="absolute -bottom-1 w-5 h-0.5 bg-[#8B1E1E] rounded-full" />
        )}
      </button>

      {/* Tab 2: Cart */}
      <button
        id="nav-tab-cart"
        onClick={() => setActiveTab('cart')}
        className={`flex flex-col items-center gap-1 py-1 px-3 transition duration-200 cursor-pointer relative ${
          activeTab === 'cart' ? 'text-[#8B1E1E]' : 'text-[#221F1D]/40 hover:text-[#221F1D]/60'
        }`}
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="text-[9px] font-black uppercase tracking-wider font-extrabold">My Cart</span>
        {totalCartItems > 0 && (
          <span className="absolute top-0.5 right-2.5 bg-[#8B1E1E] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
            {totalCartItems}
          </span>
        )}
        {activeTab === 'cart' && (
          <div className="absolute -bottom-1 w-5 h-0.5 bg-[#8B1E1E] rounded-full" />
        )}
      </button>

      {/* Tab 3: Profile */}
      <button
        id="nav-tab-profile"
        onClick={() => setActiveTab('profile')}
        className={`flex flex-col items-center gap-1 py-1 px-3 transition duration-200 cursor-pointer relative ${
          activeTab === 'profile' ? 'text-[#8B1E1E]' : 'text-[#221F1D]/40 hover:text-[#221F1D]/60'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[9px] font-black uppercase tracking-wider">Account</span>
        {activeTab === 'profile' && (
          <div className="absolute -bottom-1 w-5 h-0.5 bg-[#8B1E1E] rounded-full" />
        )}
      </button>

    </div>
  );
}
