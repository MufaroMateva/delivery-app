import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Phone, MessageSquare, Truck, PackageCheck, MapPin, RefreshCw, Star } from 'lucide-react';
import { Order } from '../types';
import VectorMap from './VectorMap';

interface LiveTrackingViewProps {
  order: Order | null;
  onNavigateHome: () => void;
}

export default function LiveTrackingView({
  order,
  onNavigateHome
}: LiveTrackingViewProps) {
  const [progress, setProgress] = useState(0); // 0 to 100
  const [currentStatus, setCurrentStatus] = useState<Order['status']>('Placed');
  const [etaLeft, setEtaLeft] = useState(25); // minutes
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [userRating, setUserRating] = useState<number | null>(null);

  useEffect(() => {
    if (!order) return;

    // Simulate progress speed (completes full cycle in 25 seconds for snappy interactive evaluation)
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 1;
        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }
        return next;
      });
    }, 250);

    return () => clearInterval(interval);
  }, [order]);

  // Map progress percentage to delivery statuses and triggers
  useEffect(() => {
    if (progress === 0) {
      setCurrentStatus('Placed');
      setEtaLeft(25);
    } else if (progress === 15) {
      setCurrentStatus('Preparing');
      setEtaLeft(20);
      triggerSystemNotification('Order Accepted: Southerton Brewery is compiling your case boxes!');
    } else if (progress === 45) {
      setCurrentStatus('Out for Delivery');
      setEtaLeft(12);
      triggerSystemNotification('Out for Delivery: Tinashe is departing Southerton with your beers!');
    } else if (progress === 95) {
      setCurrentStatus('Delivered');
      setEtaLeft(0);
      triggerSystemNotification('Delivered! Please provide identification of 18+ to Tinashe.');
    }
  }, [progress]);

  const triggerSystemNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 4000);
  };

  if (!order) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#FAF6EF]">
        <Truck className="w-12 h-12 text-[#8B1E1E] animate-bounce" />
        <p className="text-sm font-extrabold text-[#221F1D] mt-2">No Active Order</p>
        <button onClick={onNavigateHome} className="mt-4 bg-[#8B1E1E] text-white px-4 py-2 rounded-xl text-xs font-bold">
          Go Back Home
        </button>
      </div>
    );
  }

  // Rider Information
  const RIDER = {
    name: 'Tinashe',
    phone: '+263 774 983 221',
    rating: '4.9 ★',
    vehicle: 'Suzuki TS185 • MOP-4590',
    avatar: '🏍️'
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FAF6EF]">
      {/* Header */}
      <div className="bg-white border-b border-[#D9A441]/10 px-5 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-[#8B1E1E] animate-pulse" />
          <h2 className="text-base font-extrabold text-[#221F1D]">Delta Delivery Tracker</h2>
        </div>
        <span className="text-[10px] font-black uppercase text-[#C1622D] bg-[#C1622D]/10 px-2.5 py-1 rounded-full">
          ID: {order.id}
        </span>
      </div>

      {/* Floating Push Notifications */}
      {showNotification && (
        <div className="absolute top-16 inset-x-5 bg-[#221F1D] text-white p-3 rounded-xl shadow-lg border border-[#D9A441]/20 flex items-start gap-2.5 z-50 animate-slide-down">
          <span className="text-base shrink-0 mt-0.5">🔔</span>
          <div className="space-y-0.5">
            <p className="text-[10px] font-black text-[#D9A441] uppercase tracking-wider">Delta Delivery Hub</p>
            <p className="text-xs text-white/90 leading-tight font-medium">{showNotification}</p>
          </div>
        </div>
      )}

      {/* Real-time map */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Vector Map Container */}
        <div className="p-5 bg-white border-b border-[#D9A441]/10">
          <VectorMap
            showRider={currentStatus === 'Out for Delivery'}
            riderProgress={Math.max(0, (progress - 45) / 50)} // motorcycle starts moving on step 3 (progress 45% -> 95%)
            destinationCoords={order.coordinates}
          />
        </div>

        {/* Tracking Details & Rider Status card */}
        <div className="p-5 flex-1 space-y-6">
          
          {/* Status Timeline */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-black uppercase text-[#8B1E1E] tracking-wider">Delivery Status</h3>
            
            <div className="grid grid-cols-4 gap-2 relative">
              {/* Progress bar line connecting nodes */}
              <div className="absolute top-3 left-6 right-6 h-1 bg-black/5 -z-1" />
              <div 
                className="absolute top-3 left-6 h-1 bg-[#5C7A29] -z-1 transition-all duration-300"
                style={{ width: `${Math.min(90, (progress / 100) * 90)}%` }}
              />

              {/* Placed Stage */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 text-[10px] font-black ${
                  progress >= 0 ? 'bg-[#5C7A29] text-white border-[#5C7A29]' : 'bg-white border-black/10 text-black/30'
                }`}>
                  1
                </div>
                <span className="text-[9px] font-extrabold text-[#221F1D] mt-1.5 leading-tight">Placed</span>
              </div>

              {/* Preparing Stage */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 text-[10px] font-black ${
                  progress >= 15 ? 'bg-[#5C7A29] text-white border-[#5C7A29]' : 'bg-white border-black/10 text-black/30'
                }`}>
                  2
                </div>
                <span className="text-[9px] font-extrabold text-[#221F1D] mt-1.5 leading-tight">Brewery Pack</span>
              </div>

              {/* Out for Delivery Stage */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 text-[10px] font-black ${
                  progress >= 45 ? 'bg-[#5C7A29] text-white border-[#5C7A29]' : 'bg-white border-black/10 text-black/30'
                }`}>
                  3
                </div>
                <span className="text-[9px] font-extrabold text-[#221F1D] mt-1.5 leading-tight">Out Now</span>
              </div>

              {/* Delivered Stage */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 text-[10px] font-black ${
                  progress >= 95 ? 'bg-[#5C7A29] text-white border-[#5C7A29]' : 'bg-white border-black/10 text-black/30'
                }`}>
                  4
                </div>
                <span className="text-[9px] font-extrabold text-[#221F1D] mt-1.5 leading-tight">Received</span>
              </div>
            </div>
          </div>

          {/* Time and Rider Info Panel */}
          <div className="bg-white border border-[#D9A441]/15 p-4 rounded-2xl flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#8B1E1E]/5 border border-[#8B1E1E]/15 rounded-xl text-[#8B1E1E]">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="block text-[10px] text-[#221F1D]/40 font-bold uppercase tracking-wide">Estimated Arrival</span>
                <span className="text-xl font-black text-[#8B1E1E]">{etaLeft} min</span>
              </div>
            </div>

            <div className="text-right">
              <span className="block text-[10px] text-[#221F1D]/40 font-bold uppercase tracking-wide">Payment Status</span>
              <span className="text-xs font-black bg-[#5C7A29]/10 text-[#5C7A29] px-2 py-0.5 rounded uppercase">
                {order.paymentMethod === 'Cash on Delivery' ? 'Cash COD' : 'EcoCash Paid'}
              </span>
            </div>
          </div>

          {/* Rider Profile Card */}
          <div className="bg-white border border-[#D9A441]/15 p-4 rounded-2xl flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#8B1E1E]/10 rounded-full flex items-center justify-center border border-[#8B1E1E]/20 text-xl">
                {RIDER.avatar}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm text-[#221F1D]">{RIDER.name}</span>
                  <span className="text-[10px] bg-[#D9A441]/20 text-[#8B1E1E] font-bold px-1 rounded">{RIDER.rating}</span>
                </div>
                <p className="text-[10px] text-[#221F1D]/50 font-medium leading-tight">{RIDER.vehicle}</p>
              </div>
            </div>

            {/* Simulated Interaction buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${RIDER.phone}`}
                onClick={(e) => { e.preventDefault(); triggerSystemNotification(`Calling Tinashe on ${RIDER.phone}...`); }}
                className="p-2.5 bg-white border border-[#D9A441]/25 hover:border-[#8B1E1E]/50 rounded-xl text-[#8B1E1E] transition cursor-pointer"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => triggerSystemNotification(`Rider Tinashe: 'Saka mukoma, I am heading past Samora Machel now. Be there in 5 minutes!'`)}
                className="p-2.5 bg-[#8B1E1E] hover:bg-[#A02323] text-white rounded-xl transition cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Post-Delivery Feedback & Return Home CTA */}
          {currentStatus === 'Delivered' && (
            <div className="bg-[#5C7A29]/5 border border-[#5C7A29]/30 p-4 rounded-2xl space-y-4 animate-fade-in">
              <div className="text-center space-y-1">
                <p className="text-xs font-black text-[#5C7A29] uppercase">Delivery Fulfilled! 🎉</p>
                <p className="text-[10px] text-[#221F1D]/60 font-light">Rate your beer delivery experience with Tinashe and Delta Beverages</p>
              </div>

              {/* Star rating selector */}
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => {
                      setUserRating(star);
                      triggerSystemNotification(`Thank you for rating us ${star} stars! 🌟`);
                    }}
                    className="p-1 hover:scale-110 transition cursor-pointer"
                  >
                    <Star className={`w-6 h-6 ${userRating && userRating >= star ? 'text-[#D9A441] fill-[#D9A441]' : 'text-black/15'}`} />
                  </button>
                ))}
              </div>

              <button
                id="btn-return-home"
                onClick={onNavigateHome}
                className="w-full bg-[#5C7A29] hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs tracking-wider uppercase transition shadow-md cursor-pointer text-center"
              >
                Order history & Main Menu
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
