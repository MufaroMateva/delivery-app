import React, { useState } from 'react';
import { Smartphone, Lock, ArrowRight, ShieldCheck, PhoneCall, Check, MessageSquare } from 'lucide-react';
import { User } from '../types';

interface AuthScreenProps {
  onLoginSuccess: (phoneNumber: string) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const formatZimbabweNumber = (val: string) => {
    // only keep numbers
    const clean = val.replace(/\D/g, '');
    if (clean.startsWith('263')) {
      return clean.slice(3);
    }
    return clean;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNum = formatZimbabweNumber(phoneNumber);
    if (cleanNum.length < 9) {
      setErrorMsg('Please enter a valid Zimbabwean mobile number (e.g. 772 123 456).');
      return;
    }
    setErrorMsg(null);
    setIsLoading(true);

    // Simulate OTP dispatch
    setTimeout(() => {
      setIsLoading(false);
      setIsOtpSent(true);
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      setErrorMsg('OTP code must be 4 digits.');
      return;
    }
    setErrorMsg(null);
    setIsLoading(true);

    // Simulate verification
    setTimeout(() => {
      setIsLoading(false);
      const formattedFull = `+263 ${phoneNumber.startsWith('0') ? phoneNumber.slice(1) : phoneNumber}`;
      onLoginSuccess(formattedFull);
    }, 1000);
  };

  const autoFillDemoCode = () => {
    setOtpCode('1980');
    setErrorMsg(null);
  };

  return (
    <div className="absolute inset-0 bg-[#FAF6EF] text-[#221F1D] flex flex-col justify-between p-6 overflow-y-auto">
      {/* Brand Watermark Grid background */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#8B1E1E]/5 to-transparent pointer-events-none" />

      {/* Header Container */}
      <div className="text-center mt-6 space-y-3 relative z-10">
        <div className="inline-flex p-3 bg-[#8B1E1E]/10 rounded-2xl border border-[#8B1E1E]/20 text-[#8B1E1E]">
          <Smartphone className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold tracking-tight text-[#8B1E1E]">Delta Delivery ZW</h2>
          <p className="text-xs text-[#221F1D]/60 max-w-xs mx-auto">
            Log in with your mobile number. Perfect for EcoCash and standard delivery communications.
          </p>
        </div>
      </div>

      {/* Auth Forms */}
      <div className="my-auto space-y-6 relative z-10">
        {!isOtpSent ? (
          <form id="form-send-otp" onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#8B1E1E] uppercase tracking-wider">
                Zimbabwe Mobile Number
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#221F1D]/50">
                  +263
                </span>
                <input
                  id="input-phone"
                  type="tel"
                  placeholder="772 123 456"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-white border border-[#D9A441]/30 focus:border-[#8B1E1E] rounded-xl py-3.5 pl-16 pr-4 text-sm font-semibold outline-none transition shadow-sm text-[#221F1D]"
                  disabled={isLoading}
                  required
                />
              </div>
              <p className="text-[10px] text-[#221F1D]/40 leading-normal">
                Supported networks: Econet (EcoCash), NetOne (OneMoney), Telecel.
              </p>
            </div>

            {errorMsg && (
              <p className="text-xs text-[#C1622D] font-medium text-center bg-[#C1622D]/10 py-2.5 px-3 rounded-lg">
                ⚠️ {errorMsg}
              </p>
            )}

            <button
              id="btn-send-otp"
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#8B1E1E] hover:bg-[#A02323] text-white font-bold py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              {isLoading ? 'Sending SMS...' : 'Send Verification Code'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form id="form-verify-otp" onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold text-[#8B1E1E] uppercase tracking-wider">
                  Enter 4-Digit Code
                </label>
                <button
                  type="button"
                  onClick={() => setIsOtpSent(false)}
                  className="text-xs text-[#C1622D] font-bold hover:underline"
                >
                  Change Number
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B1E1E]" />
                <input
                  id="input-otp"
                  type="text"
                  maxLength={4}
                  placeholder="Enter SMS code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-white border border-[#D9A441]/30 focus:border-[#8B1E1E] rounded-xl py-3.5 pl-11 pr-4 text-sm font-mono tracking-widest text-center font-bold outline-none transition shadow-sm text-[#221F1D]"
                  disabled={isLoading}
                  required
                />
              </div>

              {/* Instant sandbox instruction block */}
              <div className="bg-[#FAF6EF] border border-[#D9A441]/30 p-3 rounded-lg flex items-start gap-2.5 shadow-sm">
                <MessageSquare className="w-4 h-4 text-[#C1622D] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-[#8B1E1E]">SIMULATED SMS SENT</p>
                  <p className="text-[10px] text-[#221F1D]/70 leading-normal">
                    Code sent to +263 {phoneNumber}. Click below to autofill the active testing code.
                  </p>
                  <button
                    type="button"
                    onClick={autoFillDemoCode}
                    className="text-[10px] bg-[#D9A441] text-[#221F1D] font-bold px-2 py-0.5 rounded shadow-xs hover:bg-[#c29135] transition"
                  >
                    Autofill Demo Code (1980)
                  </button>
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-[#C1622D] font-medium text-center bg-[#C1622D]/10 py-2.5 px-3 rounded-lg">
                ⚠️ {errorMsg}
              </p>
            )}

            <button
              id="btn-verify-otp"
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#8B1E1E] hover:bg-[#A02323] text-white font-bold py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
              <ShieldCheck className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      {/* Safety Compliance Statement */}
      <div className="text-center pb-2">
        <p className="text-[9px] text-[#FAF6EF]/0 pointer-events-none">Empty</p>
        <p className="text-[9px] text-[#221F1D]/40 font-bold leading-normal uppercase">
          🔞 DELIVERIES REQUIRING 18+ AGE IDENTIFICATION VERIFICATION
        </p>
      </div>
    </div>
  );
}
