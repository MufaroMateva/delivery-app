import React, { useState } from 'react';
import { ArrowLeft, MapPin, Wallet, CreditCard, DollarSign, CheckCircle2, MessageSquareCode, ShieldCheck } from 'lucide-react';
import { CartItem, PaymentMethod } from '../types';
import VectorMap, { SUBURBS } from './VectorMap';
import { CONFIG } from '../data/brands';

interface CheckoutViewProps {
  cart: CartItem[];
  onPlaceOrder: (deliveryAddress: string, paymentMethod: PaymentMethod, coordinates: { lat: number; lng: number }) => void;
  onNavigateBack: () => void;
}

export default function CheckoutView({
  cart,
  onPlaceOrder,
  onNavigateBack
}: CheckoutViewProps) {
  const [address, setAddress] = useState(SUBURBS[2].name + ' - ' + SUBURBS[2].address); // Default Avondale
  const [coords, setCoords] = useState({ lat: SUBURBS[2].lat, lng: SUBURBS[2].lng });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('EcoCash');
  const [ecoCashNumber, setEcoCashNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Cart calculations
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
  const subtotal = cart.reduce((sum, item) => sum + (getCartItemUnitPrice(item) * item.quantity), 0);
  const meetsThreshold = totalQuantity >= CONFIG.DELIVERY_FEE_THRESHOLD_ITEMS;
  const deliveryFee = meetsThreshold ? CONFIG.FREE_DELIVERY_VALUE : CONFIG.DELIVERY_FEE_UNDER_THRESHOLD;
  const grandTotal = subtotal + deliveryFee;

  const handleLocationSelect = (suburbAndAddress: string, coordinates: { lat: number; lng: number }) => {
    setAddress(suburbAndAddress);
    setCoords(coordinates);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) {
      setErrorMsg('Please specify a delivery address.');
      return;
    }
    if (paymentMethod === 'EcoCash') {
      const cleanEco = ecoCashNumber.replace(/\D/g, '');
      if (cleanEco.length < 9) {
        setErrorMsg('Please enter a valid EcoCash mobile money wallet number (e.g., 0772 123 456).');
        return;
      }
    }
    setErrorMsg(null);
    setIsLoading(true);

    // Simulate Payment Processing and Order Placement
    setTimeout(() => {
      setIsLoading(false);
      onPlaceOrder(address, paymentMethod, coords);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF6EF]">
      {/* Header */}
      <div className="bg-white border-b border-[#D9A441]/10 px-5 py-4 flex items-center gap-3 shrink-0">
        <button
          id="btn-checkout-back"
          onClick={onNavigateBack}
          className="p-1.5 hover:bg-black/5 rounded-full transition cursor-pointer text-[#8B1E1E]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-base font-extrabold text-[#221F1D]">Delivery & Payment</h2>
      </div>

      {/* Form content */}
      <form id="form-checkout" onSubmit={handleSubmitOrder} className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* Section: Address */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">
              1. Delivery Pin Drop Location
            </h4>
            
            {/* Suburb Vector Map Selector */}
            <VectorMap interactive={true} onLocationSelect={handleLocationSelect} />

            <div className="space-y-1 pt-1">
              <label className="block text-[10px] font-bold text-[#221F1D]/50 uppercase">
                Selected Suburb Address
              </label>
              <textarea
                id="input-address"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-white border border-[#D9A441]/20 focus:border-[#8B1E1E] rounded-xl p-3 text-xs font-semibold outline-none transition shadow-xs text-[#221F1D]"
                placeholder="Click the suburbs on the map to pin-point, or type custom notes here..."
                required
              />
            </div>
          </div>

          {/* Section: Payment Method Selection */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">
              2. Secure Payment Options
            </h4>

            <div className="grid grid-cols-3 gap-2">
              {/* EcoCash */}
              <button
                type="button"
                onClick={() => { setPaymentMethod('EcoCash'); setErrorMsg(null); }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition cursor-pointer gap-1.5 ${
                  paymentMethod === 'EcoCash'
                    ? 'bg-[#8B1E1E]/5 border-[#8B1E1E] text-[#8B1E1E] font-black'
                    : 'bg-white border-[#D9A441]/10 text-[#221F1D]/60 hover:border-[#D9A441]/30'
                }`}
              >
                <Wallet className="w-5 h-5 text-[#D9A441]" />
                <span className="text-[10px] uppercase font-bold tracking-tight">EcoCash</span>
              </button>

              {/* Cash On Delivery */}
              <button
                type="button"
                onClick={() => { setPaymentMethod('Cash on Delivery'); setErrorMsg(null); }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition cursor-pointer gap-1.5 ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'bg-[#8B1E1E]/5 border-[#8B1E1E] text-[#8B1E1E] font-black'
                    : 'bg-white border-[#D9A441]/10 text-[#221F1D]/60 hover:border-[#D9A441]/30'
                }`}
              >
                <DollarSign className="w-5 h-5 text-[#5C7A29]" />
                <span className="text-[10px] uppercase font-bold tracking-tight">Cash</span>
              </button>

              {/* Card */}
              <button
                type="button"
                onClick={() => { setPaymentMethod('Card'); setErrorMsg(null); }}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition cursor-pointer gap-1.5 ${
                  paymentMethod === 'Card'
                    ? 'bg-[#8B1E1E]/5 border-[#8B1E1E] text-[#8B1E1E] font-black'
                    : 'bg-white border-[#D9A441]/10 text-[#221F1D]/60 hover:border-[#D9A441]/30'
                }`}
              >
                <CreditCard className="w-5 h-5 text-blue-500" />
                <span className="text-[10px] uppercase font-bold tracking-tight">Card (ZW)</span>
              </button>
            </div>

            {/* EcoCash Wallet Input Form (Conditional) */}
            {paymentMethod === 'EcoCash' && (
              <div className="bg-white border border-[#D9A441]/20 p-4 rounded-2xl space-y-2.5 shadow-xs animate-fade-in">
                <div className="flex items-center gap-2 text-[#D9A441]">
                  <MessageSquareCode className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#8B1E1E]">EcoCash Wallet Direct</span>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-[#221F1D]/50 uppercase">
                    Econet Wallet Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#221F1D]/50">+263</span>
                    <input
                      id="input-ecocash-phone"
                      type="tel"
                      placeholder="772 123 456"
                      value={ecoCashNumber}
                      onChange={(e) => setEcoCashNumber(e.target.value)}
                      className="w-full bg-white border border-[#D9A441]/20 focus:border-[#8B1E1E] rounded-xl py-3 pl-12 pr-4 text-xs font-semibold outline-none transition text-[#221F1D]"
                      required
                    />
                  </div>
                  <p className="text-[8px] text-[#221F1D]/40 leading-normal font-light">
                    An EcoCash USSD push prompt will appear on your phone screen to authorize this transaction of ${grandTotal.toFixed(2)} USD upon checkout.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Order Summary & Place Order CTA */}
        <div className="bg-white border-t border-[#D9A441]/15 p-5 space-y-4 shrink-0 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
          <div className="space-y-1.5 text-xs font-semibold text-[#221F1D]/70 border-b border-black/5 pb-2.5">
            <div className="flex justify-between">
              <span>Items Total ({totalQuantity})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <span className={meetsThreshold ? 'text-[#5C7A29]' : 'text-[#C1622D]'}>
                {meetsThreshold ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-[#8B1E1E] pt-1.5">
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-[#C1622D] font-bold text-center bg-[#C1622D]/10 py-2 rounded-lg">
              ⚠️ {errorMsg}
            </p>
          )}

          <button
            id="btn-place-order"
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#8B1E1E] hover:bg-[#A02323] text-white font-black py-4 rounded-xl text-center shadow-md transition cursor-pointer active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing Payment...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D9A441]" />
                Authorize & Confirm Order
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
