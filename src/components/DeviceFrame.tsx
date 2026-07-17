import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, ArrowLeft, RefreshCw, Smartphone, MapPin, ShieldAlert, Award } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export default function DeviceFrame({ children }: DeviceFrameProps) {
  const [time, setTime] = useState('12:00');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#110E0C] text-white flex flex-col md:flex-row items-center justify-center p-0 md:p-6 font-sans overflow-x-hidden select-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#321010] via-[#110E0C] to-[#0A0807]">
      
      {/* Decorative Brand Header (Desktop Only) */}
      <div className="hidden lg:flex flex-col max-w-sm mr-8 text-left space-y-6 select-none p-4 animate-fade-in">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#8B1E1E]/20 border border-[#8B1E1E]/40 text-[#D9A441] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3 h-3" />
            Official Applet
          </div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FAF6EF] to-[#D9A441] tracking-tight">
            Delta Beverages
          </h1>
          <p className="text-sm text-[#FAF6EF]/60 leading-relaxed font-light">
            Bringing Zimbabwe's finest lagers and traditional sorghum brews directly to your doorstep. Experience instant delivery mapping, live routing from Southerton Brewery, and easy mobile payments.
          </p>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-6">
          <h3 className="text-xs font-semibold text-[#D9A441] uppercase tracking-widest">Beverage Integrity Check</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#1C1816] rounded-lg border border-white/5">
              <span className="block text-white/40">Sorghum Craft</span>
              <span className="block font-bold mt-1 text-[#FAF6EF]">Chibuku Super</span>
            </div>
            <div className="p-3 bg-[#1C1816] rounded-lg border border-white/5">
              <span className="block text-white/40">Primary Brewery</span>
              <span className="block font-bold mt-1 text-[#FAF6EF]">Southerton, HRE</span>
            </div>
            <div className="p-3 bg-[#1C1816] rounded-lg border border-white/5">
              <span className="block text-white/40">Legal Limit</span>
              <span className="block font-bold mt-1 text-[#FAF6EF]">18+ Compliance</span>
            </div>
            <div className="p-3 bg-[#1C1816] rounded-lg border border-white/5">
              <span className="block text-white/40">Delivery Gate</span>
              <span className="block font-bold mt-1 text-[#FAF6EF]">Free over 10 items</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#C1622D]/10 border border-[#C1622D]/20 p-3 rounded-lg">
          <ShieldAlert className="w-5 h-5 text-[#C1622D] shrink-0" />
          <p className="text-[11px] text-[#FAF6EF]/70 leading-normal">
            Enjoy Responsibly. Alcohol delivery is forbidden to persons under 18 years of age. ID required upon delivery.
          </p>
        </div>
      </div>

      {/* Main Mobile Device Container */}
      <div className="relative w-full max-w-[400px] h-[100vh] md:h-[820px] bg-[#221F1D] md:rounded-[48px] md:shadow-[0_0_0_12px_#3E3834,_0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col border border-white/10 md:border-none">
        
        {/* Device Notch & Status Bar */}
        <div className="bg-[#1C1816] px-6 pt-3 pb-2 flex justify-between items-center z-50 shrink-0 border-b border-white/5">
          {/* Time Display */}
          <span className="text-xs font-semibold text-white/90 select-none">{time}</span>

          {/* Notch Spacer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl hidden md:block" />

          {/* Status Icons */}
          <div className="flex items-center gap-1.5 select-none text-white/90">
            <Signal className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold tracking-tight mr-1">LTE</span>
            <Wifi className="w-3.5 h-3.5" />
            <div className="flex items-center gap-0.5 ml-1">
              <div className="w-5 h-2.5 border border-white/40 rounded-sm p-0.5 relative flex items-center">
                <div className="w-3.5 h-full bg-[#5C7A29] rounded-[1px]" />
                <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-1.5 bg-white/40 rounded-r-xs" />
              </div>
            </div>
          </div>
        </div>

        {/* Real App Screen Body */}
        <div className="flex-1 bg-[#FAF6EF] text-[#221F1D] overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* Home Indicator (Apple Style, Desktop Only for Visual Elegance) */}
        <div className="bg-[#FAF6EF]/20 py-2.5 flex justify-center items-center z-50 shrink-0 border-t border-black/5 md:block hidden">
          <div className="w-28 h-[5px] bg-[#221F1D] rounded-full mx-auto" />
        </div>
      </div>
    </div>
  );
}
