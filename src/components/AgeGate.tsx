import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, Beer, AlertCircle } from 'lucide-react';

interface AgeGateProps {
  onVerified: () => void;
}

export default function AgeGate({ onVerified }: AgeGateProps) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleVerify = (isEligible: boolean) => {
    if (isEligible) {
      setErrorMsg(null);
      onVerified();
    } else {
      setErrorMsg('Access denied. You must be 18 or older to browse or buy alcohol in Zimbabwe.');
    }
  };

  return (
    <div className="absolute inset-0 bg-[#221F1D] text-[#FAF6EF] flex flex-col justify-between p-6 overflow-y-auto select-none">
      {/* Decorative Beer Foam/Bubbles background */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#D9A441]/10 to-transparent pointer-events-none" />

      {/* Top Section */}
      <div className="flex flex-col items-center text-center mt-8 space-y-4">
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#8B1E1E] to-[#D9A441] flex items-center justify-center border-2 border-[#D9A441] shadow-lg animate-pulse">
          <Beer className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-[#D9A441] font-bold">Delta Beverages Zimbabwe</p>
          <h2 className="text-2xl font-black tracking-tight text-white uppercase">Age Gate</h2>
        </div>
      </div>

      {/* Middle Section */}
      <div className="bg-[#1C1816]/90 border border-white/5 p-6 rounded-2xl text-center space-y-6 shadow-xl relative z-10">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-white/90">
            Are you 18 years of age or older?
          </p>
          <p className="text-xs text-[#FAF6EF]/60 leading-relaxed">
            Delta Beverages supports responsible consumption. You must verify your age before viewing our beverage catalogue or ordering.
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 bg-[#C1622D]/20 border border-[#C1622D]/40 p-3 rounded-lg text-left text-xs text-[#FAF6EF]">
            <AlertCircle className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
            <p>{errorMsg}</p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            id="btn-age-verify-yes"
            onClick={() => handleVerify(true)}
            className="w-full bg-gradient-to-r from-[#8B1E1E] to-[#A02323] hover:from-[#A02323] hover:to-[#B52A2A] text-white font-bold py-3.5 rounded-xl transition duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <CheckCircle className="w-4 h-4 text-[#D9A441]" />
            Yes, I am 18 or older
          </button>
          
          <button
            id="btn-age-verify-no"
            onClick={() => handleVerify(false)}
            className="w-full bg-[#332C28]/80 hover:bg-[#3E3530] text-[#FAF6EF]/70 font-semibold py-3 rounded-xl text-sm transition duration-200 cursor-pointer"
          >
            No, I am under 18
          </button>
        </div>
      </div>

      {/* Bottom Legal / Campaign Footer */}
      <div className="border-t border-white/10 pt-4 pb-4 text-center space-y-2">
        <p className="text-[10px] text-[#FAF6EF]/40 tracking-wider">
          LAGERS • SORGHUM BEERS • RESPONSIBILITY
        </p>
        <p className="text-[9px] text-[#D9A441] font-semibold leading-relaxed uppercase">
          ⚠️ DRINK RESPONSIBLY. NOT FOR SALE TO PERSONS UNDER THE AGE OF 18.
        </p>
        <p className="text-[8px] text-[#FAF6EF]/30">
          Delta Beverages (Zimbabwe) Ltd. © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
