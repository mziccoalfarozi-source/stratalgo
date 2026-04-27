"use client";

import { useState } from "react";
import { packageData } from "../data/packages";
import { solveGreedy, solveDP, AlgorithmResult } from "../utils/algorithms";

export default function Home() {
  const [budget, setBudget] = useState<number>(100000);
  const [greedyResult, setGreedyResult] = useState<AlgorithmResult | null>(null);
  const [dpResult, setDpResult] = useState<AlgorithmResult | null>(null);
  // State untuk filter tab
  const [activeTab, setActiveTab] = useState<"Semua" | "Telkomsel" | "XL">("Semua");

  const formatCurrency = (value: number) => value.toLocaleString("id-ID");
  const calculateRemaining = (cost: number) => Math.max(0, budget - cost);
  const formatCostPerGB = (cost: number, quota: number) => {
    if (!quota) return "-";
    return `Rp ${Math.round(cost / quota).toLocaleString("id-ID")}`;
  };

  const handleCalculate = () => {
    const greedy = solveGreedy(budget, packageData);
    const dp = solveDP(budget, packageData);
    
    setGreedyResult(greedy);
    setDpResult(dp);
  };

  // Logic untuk memfilter data berdasarkan tab yang aktif
  const filteredData = packageData.filter(pkg => {
    if (activeTab === "Semua") return true;
    return pkg.provider === activeTab;
  });

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 text-gray-800 font-sans selection:bg-purple-200">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 pt-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-3 drop-shadow-sm">
            Paket Data Optimizer
          </h1>
          <p className="text-gray-600 font-medium">Greedy vs Dynamic Programming</p>
        </div>

        {/* Input Form - Glassmorphism */}
        <div className="bg-white/40 backdrop-blur-xl border border-white/50 p-6 md:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-8 flex flex-col md:flex-row gap-4 items-end transition-all">
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold text-gray-700 mb-2 pl-2 tracking-wide">
              BUDGET MAHASISWA (Rp)
            </label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full px-5 py-4 bg-white/50 border border-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400/50 rounded-2xl transition-all text-lg font-semibold text-gray-800 placeholder-gray-400"
              step="1000"
              placeholder="Masukkan budget..."
            />
          </div>
          <button
            onClick={handleCalculate}
            className="w-full md:w-auto bg-gray-900/90 hover:bg-black text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-gray-900/20 backdrop-blur-md transition-all active:scale-95"
          >
            Bandingkan Algoritma
          </button>
        </div>

        {/* Hasil Perbandingan */}
        {greedyResult && dpResult && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Hasil Greedy */}
            <div className="bg-white/40 backdrop-blur-xl border-t-4 border-t-orange-400 border-x border-b border-white/50 p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/30 rounded-full blur-3xl -mr-10 -mt-10"></div>
              
              <div className="flex items-center justify-between mb-6 relative z-10">
                <h2 className="text-2xl font-bold text-gray-800">Hasil Greedy</h2>
                <span className="px-4 py-1.5 bg-orange-100/80 text-orange-700 text-xs font-bold rounded-full shadow-sm">Fast Approach</span>
              </div>
              <div className="space-y-2 mb-8 text-gray-700 relative z-10">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Kuota Didapat</p>
                <p className="text-4xl font-black text-gray-900 mb-4">{greedyResult.totalQuota} <span className="text-2xl text-gray-500 font-bold">GB</span></p>
                
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Total Biaya</span>
                  <span className="font-bold text-gray-900">Rp {formatCurrency(greedyResult.totalCost)}</span>
                </div>
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Sisa Budget</span>
                  <span className="font-bold text-green-700">Rp {formatCurrency(calculateRemaining(greedyResult.totalCost))}</span>
                </div>
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Biaya / GB</span>
                  <span className="font-bold text-gray-900">{formatCostPerGB(greedyResult.totalCost, greedyResult.totalQuota)}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl">
                  <span className="text-sm font-medium text-gray-600">Waktu Eksekusi</span>
                  <span className="text-sm font-mono text-gray-500">{greedyResult.executionTime.toFixed(4)} ms</span>
                </div>
              </div>
              
              <div className="relative z-10 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                <h3 className="font-bold text-xs text-gray-500 uppercase tracking-widest mb-3 sticky top-0 bg-white/80 backdrop-blur-md py-1">Paket Terpilih ({greedyResult.selectedPackages.length})</h3>
                <ul className="space-y-3">
                  {greedyResult.selectedPackages.map(pkg => (
                    <li key={`greedy-${pkg.id}`} className="bg-white/60 px-4 py-3 rounded-2xl text-sm flex justify-between items-center border border-white/50 shadow-sm">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800">{pkg.name}</span>
                        <span className="text-xs text-gray-500 font-medium">{pkg.provider}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-orange-600 font-black text-base">{pkg.quota}GB</span>
                        <p className="text-xs text-gray-600 font-medium">Rp {formatCurrency(pkg.price)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Hasil DP */}
            <div className="bg-white/40 backdrop-blur-xl border-t-4 border-t-emerald-400 border-x border-b border-white/50 p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/30 rounded-full blur-3xl -mr-10 -mt-10"></div>

              <div className="flex items-center justify-between mb-6 relative z-10">
                <h2 className="text-2xl font-bold text-gray-800">Hasil DP</h2>
                <span className="px-4 py-1.5 bg-emerald-100/80 text-emerald-700 text-xs font-bold rounded-full shadow-sm">Optimal Absolute</span>
              </div>
              <div className="space-y-2 mb-8 text-gray-700 relative z-10">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Kuota Didapat</p>
                <p className="text-4xl font-black text-gray-900 mb-4">{dpResult.totalQuota} <span className="text-2xl text-gray-500 font-bold">GB</span></p>
                
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Total Biaya</span>
                  <span className="font-bold text-gray-900">Rp {formatCurrency(dpResult.totalCost)}</span>
                </div>
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Sisa Budget</span>
                  <span className="font-bold text-green-700">Rp {formatCurrency(calculateRemaining(dpResult.totalCost))}</span>
                </div>
                <div className="flex justify-between items-center bg-white/30 p-3 rounded-xl border border-white/40">
                  <span className="text-sm font-medium text-gray-600">Biaya / GB</span>
                  <span className="font-bold text-gray-900">{formatCostPerGB(dpResult.totalCost, dpResult.totalQuota)}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl">
                  <span className="text-sm font-medium text-gray-600">Waktu Eksekusi</span>
                  <span className="text-sm font-mono text-gray-500">{dpResult.executionTime.toFixed(4)} ms</span>
                </div>
              </div>
              
              <div className="relative z-10 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                <h3 className="font-bold text-xs text-gray-500 uppercase tracking-widest mb-3 sticky top-0 bg-white/80 backdrop-blur-md py-1">Paket Terpilih ({dpResult.selectedPackages.length})</h3>
                <ul className="space-y-3">
                  {dpResult.selectedPackages.map(pkg => (
                    <li key={`dp-${pkg.id}`} className="bg-white/60 px-4 py-3 rounded-2xl text-sm flex justify-between items-center border border-white/50 shadow-sm">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800">{pkg.name}</span>
                        <span className="text-xs text-gray-500 font-medium">{pkg.provider}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-emerald-600 font-black text-base">{pkg.quota}GB</span>
                        <p className="text-xs text-gray-600 font-medium">Rp {formatCurrency(pkg.price)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Database & Tabs Section */}
        <div className="bg-white/30 backdrop-blur-xl border border-white/50 p-6 md:p-8 rounded-3xl shadow-sm mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200/50 pb-6 gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Database Paket</h2>
            
            {/* Tabs Controller */}
            <div className="flex space-x-2 bg-white/50 p-1 rounded-xl border border-white/60 shadow-sm">
              <button 
                onClick={() => setActiveTab("Semua")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "Semua" ? "bg-white text-gray-900 shadow" : "text-gray-500 hover:text-gray-700"}`}
              >
                Semua ({packageData.length})
              </button>
              <button 
                onClick={() => setActiveTab("Telkomsel")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "Telkomsel" ? "bg-red-500 text-white shadow" : "text-gray-500 hover:text-gray-700"}`}
              >
                Telkomsel
              </button>
              <button 
                onClick={() => setActiveTab("XL")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "XL" ? "bg-blue-600 text-white shadow" : "text-gray-500 hover:text-gray-700"}`}
              >
                XL
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredData.map(pkg => (
              <div key={pkg.id} className="bg-white/40 backdrop-blur-sm border border-white/60 p-5 rounded-2xl hover:bg-white/70 hover:shadow-md transition-all duration-300 group">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${pkg.provider === 'Telkomsel' ? 'bg-red-100/80 text-red-700' : 'bg-blue-100/80 text-blue-700'}`}>
                    {pkg.provider}
                  </span>
                  <span className="font-black text-gray-900 group-hover:text-indigo-600 transition-colors">{pkg.quota} GB</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1 leading-tight">{pkg.name}</h3>
                <p className="text-sm font-bold text-indigo-600/80">Rp {pkg.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}