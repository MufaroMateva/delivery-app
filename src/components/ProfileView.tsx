import React from 'react';
import { User as UserIcon, ShieldCheck, History, ArrowRight, LogOut, Award, Beer, AlertCircle } from 'lucide-react';
import { User, Order, CartItem } from '../types';

interface ProfileViewProps {
  user: User;
  orderHistory: Order[];
  onReorder: (items: CartItem[]) => void;
  onLogout: () => void;
  onNavigateHome: () => void;
}

export default function ProfileView({
  user,
  orderHistory,
  onReorder,
  onLogout,
  onNavigateHome
}: ProfileViewProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF6EF]">
      {/* Header */}
      <div className="bg-[#8B1E1E] text-white px-5 pt-7 pb-6 rounded-b-[24px] shadow-md shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-[#D9A441]">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black tracking-tight leading-tight">{user.phoneNumber || '+263 User'}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9A441]" />
              <span className="text-[9px] uppercase tracking-wider font-bold text-[#D9A441]">Age Verified (18+)</span>
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="p-2.5 bg-white/10 hover:bg-white/15 rounded-full border border-white/10 text-white/80 hover:text-white transition cursor-pointer"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Profile Details Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Delta Integrity Loyalty Badge */}
        <div className="bg-white border border-[#D9A441]/20 p-4 rounded-2xl flex items-start gap-3 shadow-xs">
          <div className="p-2 bg-[#8B1E1E]/5 rounded-xl text-[#8B1E1E] border border-[#8B1E1E]/15">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-black uppercase text-[#8B1E1E]">Delta Loyalty Tier</h4>
            <p className="text-xs font-bold text-[#221F1D]">Harare Gold Member</p>
            <p className="text-[10px] text-[#221F1D]/50 leading-relaxed font-light">
              You are recognized as a compliant consumer. Free shipping is automatically applied to any bulk order with 10 or more total units.
            </p>
          </div>
        </div>

        {/* Order History Section */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-1.5">
            <History className="w-4.5 h-4.5 text-[#8B1E1E]" />
            <h3 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">Your Order History</h3>
          </div>

          {orderHistory.length === 0 ? (
            <div className="bg-white border border-dashed border-[#D9A441]/30 p-8 rounded-2xl text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-[#221F1D]/20 mx-auto" />
              <p className="text-xs font-semibold text-[#221F1D]/50">No completed orders found yet</p>
              <button
                onClick={onNavigateHome}
                className="text-xs text-[#8B1E1E] font-bold underline"
              >
                Browse catalogue and make your first purchase!
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orderHistory.map(order => {
                const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <div
                    key={order.id}
                    className="bg-white border border-[#D9A441]/15 rounded-2xl p-4 space-y-3 shadow-xs hover:shadow-sm transition"
                  >
                    {/* Historic Header */}
                    <div className="flex justify-between items-start border-b border-black/5 pb-2.5">
                      <div>
                        <span className="block text-[9px] uppercase tracking-wider text-[#C1622D] font-bold">Order #{order.id}</span>
                        <span className="block text-[10px] text-[#221F1D]/40 mt-0.5">{order.timestamp}</span>
                      </div>
                      <span className="text-[10px] bg-[#5C7A29]/10 text-[#5C7A29] font-black px-2 py-0.5 rounded uppercase">
                        {order.status}
                      </span>
                    </div>

                    {/* Historic Items ordered */}
                    <div className="space-y-1.5 text-xs">
                      {order.items.map(item => (
                        <div key={`${item.product.id}-${item.packSize}`} className="flex justify-between text-[#221F1D]/80">
                          <span className="font-medium truncate max-w-[200px]">
                            {item.product.name} ({item.packSize})
                          </span>
                          <span className="font-bold shrink-0">
                            x{item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Cost and Reorder actions */}
                    <div className="flex items-center justify-between border-t border-black/5 pt-2.5 mt-1">
                      <div>
                        <span className="block text-[9px] text-[#221F1D]/40 uppercase font-bold">Total Paid</span>
                        <span className="text-sm font-black text-[#8B1E1E]">${order.total.toFixed(2)}</span>
                      </div>

                      <button
                        id={`btn-reorder-${order.id}`}
                        onClick={() => onReorder(order.items)}
                        className="bg-[#8B1E1E] hover:bg-[#A02323] text-white text-[10px] font-black px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1 active:scale-95 shadow-sm"
                      >
                        Reorder Selection
                        <ArrowRight className="w-3 h-3 text-[#D9A441]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
