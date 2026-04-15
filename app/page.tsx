'use client';

import { useState } from 'react';

const RATES = { USD: 1450, GBP: 1810, EUR: 1560 };

export default function LokoProperty() {
  const [currency, setCurrency] = useState<'USD' | 'GBP' | 'EUR'>('USD');
  const [mode, setMode] = useState<'SALE' | 'LEASE'>('SALE');
  const [furnished, setFurnished] = useState(false);

  // --- PRICING LOGIC ---
  let basePrice = 0;
  let fee = 0;
  let label = "";

  if (mode === 'SALE') {
    basePrice = furnished ? 250000000 : 230000000;
    fee = basePrice * 0.05; // 5% Facilitator
    label = "Total Asking Price";
  } else {
    basePrice = 20000000; // Per Annum
    fee = basePrice * 0.20; // 20% Agency
    label = "Annual Lease Price";
  }

  const totalInvest = basePrice + fee;
  const formatN = (num: number) => "₦" + (num || 0).toLocaleString();
  const formatConv = (num: number) => {
    const symbol = currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : '$';
    const rate = RATES[currency] || 1450;
    return symbol + (num / rate).toLocaleString(undefined, { maximumFractionDigits: 0 });
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20 font-sans text-slate-900">
      <div className="max-w-md mx-auto bg-white shadow-2xl overflow-hidden rounded-b-[40px]">
        
        {/* REALTOR ID PIN */}
        <div className="bg-blue-900 py-2 flex justify-center items-center gap-2">
            <span className="text-[10px] text-blue-300 font-bold uppercase tracking-widest">Property Reference:</span>
            <span className="bg-yellow-400 text-blue-900 text-[10px] font-black px-2 py-0.5 rounded shadow-sm">LOKO-404</span>
        </div>

        {/* Header Video */}
        <div className="relative h-64 bg-slate-900">
          <video 
            src="/loko4bedroom.mp4" 
            className="w-full h-full object-cover" 
            autoPlay loop muted playsInline controls
          />
          <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
            Detached Duplex
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-black text-slate-900 uppercase leading-tight">4 Bed Duplex</h1>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest text-balance">Secure & Organized Estate, Abuja</p>
          </div>

          {/* Transaction Toggle (Sale vs Lease) */}
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl gap-1">
            <button onClick={() => setMode('SALE')} className={`py-3 rounded-xl text-xs font-black transition-all ${mode === 'SALE' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>FOR SALE</button>
            <button onClick={() => setMode('LEASE')} className={`py-3 rounded-xl text-xs font-black transition-all ${mode === 'LEASE' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>FOR LEASE</button>
          </div>

          {/* Currency & Furniture Toggles */}
          <div className="space-y-3">
             <div className="flex justify-center bg-slate-50 p-1 rounded-xl gap-1 border border-slate-100">
                {['USD', 'GBP', 'EUR'].map((cur) => (
                  <button key={cur} onClick={() => setCurrency(cur as any)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${currency === cur ? 'bg-white text-blue-600 shadow-md' : 'text-slate-400'}`}>{cur}</button>
                ))}
             </div>
             
             {mode === 'SALE' && (
               <button 
                onClick={() => setFurnished(!furnished)}
                className={`w-full py-3 rounded-xl text-[10px] font-black border-2 transition-all ${furnished ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-100 text-slate-400'}`}
               >
                 {furnished ? "✅ FULLY FURNISHED" : "🏠 UNFURNISHED (Tap to Furnish)"}
               </button>
             )}
          </div>

          {/* Specs List */}
          <div className="space-y-2">
            {[
              { label: "4 Bed", sub: "All Ensuite Bedrooms", val: "Spacious" },
              { label: "Type", sub: "Fully Detached Duplex", val: "Luxe" },
              { label: "Estate", sub: "Secure & Organized", val: "Premium" },
              { label: "Compound", sub: "Ample Space for BQ", val: "Large" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl border-2 border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <div className="text-left">
                  <p className="font-bold text-sm text-slate-800">{item.label}</p>
                  <p className="text-[10px] text-slate-500 font-medium uppercase">{item.sub}</p>
                </div>
                <p className="font-black text-slate-900 text-sm uppercase">{item.val}</p>
              </div>
            ))}
          </div>

          {/* Pricing Block */}
          <div className="bg-white border-2 border-blue-50 rounded-3xl p-5 shadow-sm">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</label>
            <div className="flex justify-between items-center">
               <span className="text-2xl font-black text-slate-900">{formatN(basePrice)}</span>
               <span className="text-sm font-bold text-blue-600 uppercase">≈ {formatConv(basePrice)} {currency}</span>
            </div>
            {mode === 'LEASE' && <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tight">Minimum Term: 3 Years</p>}
          </div>

          {/* Financials Card */}
          <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6 text-center">Final Settlement</p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-slate-400">
                <span>{mode === 'SALE' ? 'Facilitator' : 'Agency'} Fee:</span>
                <span className="font-bold text-white">{formatN(fee)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Total Outlay:</span>
                <span className="font-black text-yellow-400">{formatN(totalInvest)}</span>
              </div>
            </div>
            <hr className="border-slate-800 mb-6" />
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1 uppercase font-bold tracking-tighter">Approx. Conversion</p>
              <p className="text-3xl font-black text-white uppercase leading-none">{formatConv(totalInvest)} {currency}</p>
              <p className="text-[10px] text-slate-500 mt-2">Professional guidance from inspection to closing.</p>
            </div>
          </div>

          <button onClick={() => window.open(`https://wa.me/2348105105757?text=Inquiry for LOKO-404: 4 Bed Duplex (${mode})`, '_blank')}
            className="w-full bg-[#25D366] text-white font-black py-5 rounded-2xl shadow-xl uppercase active:scale-95 transition-all"
          >
            Message on WhatsApp
          </button>
        </div>
      </div>
    </main>
  );
}