import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Calculator, Sparkles, TrendingDown, Leaf, TreePine, Zap, ArrowRight, RefreshCw, CheckCircle2 } from "lucide-react";
import { AuditData } from "../types";

interface EnergyCalculatorProps {
  onConsultCalculatedAudit: (auditSummary: string) => void;
}

export const EnergyCalculator: React.FC<EnergyCalculatorProps> = ({ onConsultCalculatedAudit }) => {
  const [monthlyBill, setMonthlyBill] = useState<number>(1200000);
  const [acUnits, setAcUnits] = useState<number>(2);
  const [ledPercent, setLedPercent] = useState<number>(30);
  const [hasSolarInterest, setHasSolarInterest] = useState<boolean>(true);
  const [occupants, setOccupants] = useState<number>(4);
  const [auditResult, setAuditResult] = useState<AuditData | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  // Local instant calculation formula
  const calculateAudit = () => {
    setIsCalculating(true);

    setTimeout(() => {
      const estimatedKWh = Math.round(monthlyBill / 1444.7);
      const acSavings = acUnits * 65000;
      const ledUpgradeSavings = Math.round(((100 - ledPercent) / 100) * 85000);
      const standbySavings = Math.round(monthlyBill * 0.09);
      const solarSavings = hasSolarInterest ? Math.round(monthlyBill * 0.45) : 0;

      const totalMonthlySavings = Math.min(
        Math.round(monthlyBill * 0.7),
        acSavings + ledUpgradeSavings + standbySavings + solarSavings
      );
      const annualSavings = totalMonthlySavings * 12;
      const co2ReductionKgYear = Math.round((totalMonthlySavings / 1444.7) * 0.78 * 12);
      const treesEquivalent = Math.max(1, Math.round(co2ReductionKgYear / 22));

      setAuditResult({
        currentBill: monthlyBill,
        estimatedKWh,
        totalPotentialMonthlySavings: totalMonthlySavings,
        annualSavings,
        savingsPercentage: Math.round((totalMonthlySavings / monthlyBill) * 100),
        co2ReductionKgYear,
        treesEquivalent,
        actionItems: [
          {
            title: "Optimasi Suhu & Timer AC (24°C)",
            impact: `Hemat ~Rp ${acSavings.toLocaleString("id-ID")}/bln`,
            description: `Pasang Smart AC Controller untuk ${acUnits} unit pendingin udara Anda.`,
          },
          {
            title: `Konversi ${100 - ledPercent}% Sisa Lampu ke Smart LED`,
            impact: `Hemat ~Rp ${ledUpgradeSavings.toLocaleString("id-ID")}/bln`,
            description: "Ganti ke bohlam LED A+++ 9W untuk memangkas daya penerangan s.d. 85%.",
          },
          {
            title: "Eliminasi Beban Standby Vampir Listrik",
            impact: `Hemat ~Rp ${standbySavings.toLocaleString("id-ID")}/bln`,
            description: "Colokan pintar otomatis memutus daya perangkat non-aktif di malam hari.",
          },
          ...(hasSolarInterest
            ? [
                {
                  title: "Instalasi PLTS Atap 1.2 - 2.0 kWp",
                  impact: `Hemat ~Rp ${solarSavings.toLocaleString("id-ID")}/bln`,
                  description: "Pangkas separuh tagihan listrik harian dari energi surya mandiri.",
                },
              ]
            : []),
        ],
      });

      setIsCalculating(false);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#10b981", "#f59e0b", "#3b82f6"],
        });
      } catch (e) {
        // Safe fallback if confetti isn't supported
      }
    }, 400);
  };

  useEffect(() => {
    calculateAudit();
  }, [monthlyBill, acUnits, ledPercent, hasSolarInterest, occupants]);

  const formatIDR = (num: number) => "Rp " + num.toLocaleString("id-ID");

  const handleConsultAI = () => {
    if (!auditResult) return;
    const summary = `Halo EcoAdvisor AI! Saya baru saja menghitung simulasi hemat energi:
- Tagihan Listrik Bulanan: ${formatIDR(auditResult.currentBill)} (~${auditResult.estimatedKWh} kWh)
- Jumlah Unit AC: ${acUnits} unit
- Penggunaan Lampu LED Saat Ini: ${ledPercent}%
- Tertarik PLTS Atap: ${hasSolarInterest ? "Ya" : "Belum"}
- Potensi Penghematan Bulanan: ${formatIDR(auditResult.totalPotentialMonthlySavings)} (${auditResult.savingsPercentage}%)
- Potensi Hemat Tahunan: ${formatIDR(auditResult.annualSavings)}

Mohon berikan analisis lengkap dan rekomendasi langkah prioritas termurah untuk rumah saya.`;
    onConsultCalculatedAudit(summary);
  };

  return (
    <section id="kalkulator" className="py-20 sm:py-28 bg-[#050F05] border-b border-white/10 relative text-[#F8FAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#4ADE80] text-xs font-bold uppercase tracking-[0.2em]">
            <Calculator className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span>Kalkulator Efisiensi Listrik</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Hitung Berapa Rupiah yang Bisa Anda Hemat Tiap Bulan
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Geser parameter kondisi rumah Anda di bawah ini untuk melihat potensi penurunan tagihan PLN dan kontribusi hijau Anda.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="mt-12 bg-black/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Inputs Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-8">
            
            {/* Input 1: Monthly PLN Bill */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="bill-range" className="text-sm font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#FACC15] fill-[#FACC15]" />
                  <span>Rata-rata Tagihan Listrik Bulanan:</span>
                </label>
                <span className="text-lg sm:text-xl font-black text-[#4ADE80] bg-white/5 px-3.5 py-1 rounded-xl border border-white/10">
                  {formatIDR(monthlyBill)}
                </span>
              </div>
              <input
                id="bill-range"
                type="range"
                min="300000"
                max="5000000"
                step="50000"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#4ADE80]"
              />
              <div className="flex justify-between text-[11px] font-semibold text-white/40">
                <span>Rp 300 Ribu</span>
                <span>Rp 2.5 Juta</span>
                <span>Rp 5 Juta+</span>
              </div>
            </div>

            {/* Input 2: Number of AC Units */}
            <div className="space-y-2.5">
              <label className="text-sm font-bold text-white flex items-center justify-between">
                <span>Jumlah Unit AC di Rumah:</span>
                <span className="text-sm font-bold text-[#4ADE80]">{acUnits} Unit ({acUnits * 0.75} PK total estimasi)</span>
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[0, 1, 2, 3, 4].map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setAcUnits(unit)}
                    className={`py-2.5 text-xs sm:text-sm font-bold rounded-xl border transition-all ${
                      acUnits === unit
                        ? "bg-[#4ADE80] text-black border-[#4ADE80] shadow-[0_0_15px_rgba(74,222,128,0.2)] font-black"
                        : "bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {unit === 4 ? "4+ Unit" : `${unit} Unit`}
                  </button>
                ))}
              </div>
            </div>

            {/* Input 3: Current LED Percentage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="led-range" className="text-sm font-bold text-white">
                  Persentase Lampu Rumah yang Sudah LED:
                </label>
                <span className="text-sm font-extrabold text-[#FACC15] bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-lg">
                  {ledPercent}% LED
                </span>
              </div>
              <input
                id="led-range"
                type="range"
                min="0"
                max="100"
                step="10"
                value={ledPercent}
                onChange={(e) => setLedPercent(Number(e.target.value))}
                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#4ADE80]"
              />
              <div className="flex justify-between text-[11px] font-semibold text-white/40">
                <span>0% (Masih Bohlam Biasa)</span>
                <span>50% Campuran</span>
                <span>100% Full LED</span>
              </div>
            </div>

            {/* Input 4: Solar Interest Toggle */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Pertimbangkan Pemasangan PLTS Atap (Solar)?
                </h4>
                <p className="text-[11px] text-white/60 mt-0.5">
                  Menghasilkan listrik mandiri dari sinar matahari untuk kebutuhan siang hari.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={hasSolarInterest}
                  onChange={(e) => setHasSolarInterest(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-white/30 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4ADE80]"></div>
              </label>
            </div>

          </div>

          {/* Right Results Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-black/90 via-black/80 to-[#050F05] lg:border-l border-white/10 p-6 sm:p-10 text-white flex flex-col justify-between space-y-6 relative">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">Hasil Perhitungan</span>
                  <h3 className="text-lg font-bold text-white">Potensi Penghematan Anda</h3>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#4ADE80]/10 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80]">
                  <TrendingDown className="w-5 h-5" />
                </div>
              </div>

              {/* Big Savings Metric */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-2">
                <span className="text-xs text-[#4ADE80] font-bold uppercase tracking-wide">
                  Hemat Setiap Bulan:
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-[#FACC15]">
                    {auditResult ? formatIDR(auditResult.totalPotentialMonthlySavings) : "..."}
                  </span>
                  <span className="text-xs text-white/60 font-semibold">/ bulan</span>
                </div>
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold bg-[#4ADE80]/20 text-[#4ADE80] border border-[#4ADE80]/30 px-2 py-0.5 rounded">
                    Pangkas ~{auditResult?.savingsPercentage}% Tagihan
                  </span>
                  <span className="text-xs text-white/60">
                    ({formatIDR(auditResult?.annualSavings || 0)} / tahun)
                  </span>
                </div>
              </div>

              {/* Ecological Impact */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-1.5 text-[#4ADE80] text-xs font-bold mb-1">
                    <Leaf className="w-3.5 h-3.5" />
                    <span>Reduksi Emisi CO2</span>
                  </div>
                  <span className="text-lg font-black text-white">
                    {auditResult?.co2ReductionKgYear.toLocaleString("id-ID")} kg
                  </span>
                  <span className="text-[10px] text-white/50 block">per tahun</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-1.5 text-[#4ADE80] text-xs font-bold mb-1">
                    <TreePine className="w-3.5 h-3.5" />
                    <span>Setara Pohon</span>
                  </div>
                  <span className="text-lg font-black text-white">
                    {auditResult?.treesEquivalent} Pohon
                  </span>
                  <span className="text-[10px] text-white/50 block">ditanam / tahun</span>
                </div>
              </div>

              {/* Action summary points */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-white/60 uppercase tracking-wide block">
                  Langkah Efisiensi Rekomendasi:
                </span>
                {auditResult?.actionItems.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-white/80 truncate pr-2">{item.title}</span>
                    <span className="font-bold text-[#4ADE80] shrink-0">{item.impact}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* CTA Button to consult with AI */}
            <button
              onClick={handleConsultAI}
              id="btn-calc-consult-ai"
              className="w-full flex items-center justify-center gap-2.5 px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black bg-[#4ADE80] hover:bg-green-300 rounded-2xl shadow-[0_0_25px_rgba(74,222,128,0.25)] transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Dapatkan Rencana Audit AI Lengkap</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
