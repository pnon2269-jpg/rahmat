import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Sun, Zap, TrendingDown, BatteryCharging, CheckCircle2 } from "lucide-react";

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onScrollToCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onScrollToCalculator,
}) => {
  const [activeSimulationMode, setActiveSimulationMode] = useState<"standard" | "eco">("eco");

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-b from-[#0A1F0A] via-[#050F05] to-[#050F05] text-[#F8FAF3]">
      {/* Background ambient lighting glows */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#4ADE80]/10 blur-[120px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#FACC15]/5 blur-[120px] -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-bold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="text-[#FACC15] tracking-[0.2em] uppercase text-[11px]">⚡ ECO-INNOVATION 2026</span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#4ADE80]/20 text-[#4ADE80] text-[10px] font-extrabold uppercase tracking-wider">
                Sistem Aktif
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-[1.05]">
              HEMAT ENERGI,<br />
              <span className="text-[#4ADE80]">HIJAUKAN</span> BUMI.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed border-l-2 border-[#4ADE80] pl-4 italic">
              Pangkas hingga <strong className="text-[#4ADE80] font-bold">60% pemborosan listrik</strong> di rumah Anda dengan perpaduan teknologi cerdas, lampu LED ultra-efisiensi, dan energi surya tropis ramah lingkungan.
            </p>

            {/* CTA Group */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* Primary CTA - AI Consultation */}
              <button
                onClick={onOpenConsultation}
                id="hero-cta-consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm sm:text-base font-black uppercase tracking-wider text-[#050F05] bg-[#4ADE80] hover:bg-green-300 rounded-xl shadow-[0_0_25px_rgba(74,222,128,0.35)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles className="w-5 h-5 text-[#050F05]" />
                <span>Hubungi AI Assistant</span>
                <ArrowRight className="w-4 h-4 text-[#050F05]" />
              </button>

              {/* Secondary CTA - Savings Calculator */}
              <button
                onClick={onScrollToCalculator}
                id="hero-cta-calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#4ADE80]/40 rounded-xl shadow-sm transition-all"
              >
                <TrendingDown className="w-5 h-5 text-[#FACC15]" />
                <span>Simulasi Penghematan</span>
              </button>
            </div>

            {/* Trust highlights */}
            <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4 border-t border-white/10 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white/80">Audit 100% Gratis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white/80">Teknologi Terverifikasi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-white/80">Respon Instan AI</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Green Tech Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Container */}
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/10 relative overflow-hidden">
                
                {/* Floating energy saving badge */}
                <div className="absolute -top-1 -right-1 bg-[#FACC15] text-black text-xs font-black px-3.5 py-1 rounded-bl-xl shadow-md tracking-wider uppercase">
                  ⚡ EFISIENSI TINGGI
                </div>

                {/* Header of the dashboard */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#4ADE80]/10 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80] font-bold">
                      <Sun className="w-5 h-5 text-[#FACC15]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">Simulasi Energi Rumah Cerdas</h3>
                      <p className="text-xs text-white/50">EcoVolt Smart Ecosystem</p>
                    </div>
                  </div>
                  
                  {/* Toggle Mode */}
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    <button
                      onClick={() => setActiveSimulationMode("standard")}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors ${
                        activeSimulationMode === "standard"
                          ? "bg-white/20 text-white shadow-xs"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      Biasa
                    </button>
                    <button
                      onClick={() => setActiveSimulationMode("eco")}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors ${
                        activeSimulationMode === "eco"
                          ? "bg-[#4ADE80] text-black shadow-xs"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      Eco Mode
                    </button>
                  </div>
                </div>

                {/* Main Dynamic Stats */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className={`p-4 rounded-2xl border transition-all ${
                    activeSimulationMode === "eco"
                      ? "bg-[#4ADE80]/10 border-[#4ADE80]/30"
                      : "bg-white/5 border-white/10"
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white/60">Estimasi Tagihan</span>
                      <Zap className={`w-4 h-4 ${activeSimulationMode === "eco" ? "text-[#4ADE80]" : "text-amber-400"}`} />
                    </div>
                    <div className="mt-2">
                      <span className={`text-xl sm:text-2xl font-black ${
                        activeSimulationMode === "eco" ? "text-[#4ADE80]" : "text-white/80"
                      }`}>
                        {activeSimulationMode === "eco" ? "Rp 420.000" : "Rp 1.150.000"}
                      </span>
                      <span className="text-[11px] text-white/50 block">/ bulan (PLN)</span>
                    </div>
                    {activeSimulationMode === "eco" && (
                      <span className="inline-block mt-1.5 text-[10px] font-bold text-black bg-[#4ADE80] px-2 py-0.5 rounded-md">
                        ↓ Turun 63.5%
                      </span>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FACC15]/10 border border-[#FACC15]/20">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#FACC15]">Produksi Mandiri</span>
                      <BatteryCharging className="w-4 h-4 text-[#FACC15]" />
                    </div>
                    <div className="mt-2">
                      <span className="text-xl sm:text-2xl font-black text-[#FACC15]">
                        {activeSimulationMode === "eco" ? "5.4 kWh" : "0 kWh"}
                      </span>
                      <span className="text-[11px] text-[#FACC15]/70 block">/ hari (Solar PV)</span>
                    </div>
                    <span className="inline-block mt-1.5 text-[10px] font-bold text-black bg-[#FACC15] px-2 py-0.5 rounded-md">
                      {activeSimulationMode === "eco" ? "🌱 Nol Emisi" : "Bergantung 100% Grid"}
                    </span>
                  </div>
                </div>

                {/* Active Smart Devices Status */}
                <div className="mt-5 space-y-2.5">
                  <div className="text-xs font-bold text-white/80 flex justify-between items-center">
                    <span className="uppercase tracking-wider text-[10px] text-white/50">Perangkat Aktif & Efisiensi:</span>
                    <span className="text-[#4ADE80] text-[11px] font-bold">
                      {activeSimulationMode === "eco" ? "Semua Teroptimasi" : "Potensi Pemborosan"}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${activeSimulationMode === "eco" ? "bg-[#4ADE80]" : "bg-amber-400"}`} />
                        <span className="font-semibold text-white/90">Smart AC Controller (24°C)</span>
                      </div>
                      <span className="font-bold text-white/60">{activeSimulationMode === "eco" ? "320 Watt (Inverter)" : "750 Watt (Non-stop)"}</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${activeSimulationMode === "eco" ? "bg-[#4ADE80]" : "bg-red-400"}`} />
                        <span className="font-semibold text-white/90">Lampu Smart LED (12 titik)</span>
                      </div>
                      <span className="font-bold text-white/60">{activeSimulationMode === "eco" ? "108 Watt (Total)" : "480 Watt (CFL Lama)"}</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${activeSimulationMode === "eco" ? "bg-[#4ADE80]" : "bg-red-400"}`} />
                        <span className="font-semibold text-white/90">Smart Plug Standby Cutoff</span>
                      </div>
                      <span className="font-bold text-white/60">{activeSimulationMode === "eco" ? "0.2 Watt (Standby off)" : "45 Watt (Vampir Listrik)"}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Consultation trigger banner */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#4ADE80] text-[#050F05] flex items-center justify-center text-xs font-black">
                      AI
                    </div>
                    <span className="text-xs text-white/60 font-medium">Ingin audit beban listrik rumah Anda?</span>
                  </div>
                  <button
                    onClick={onOpenConsultation}
                    className="text-xs font-extrabold text-[#FACC15] hover:text-yellow-300 hover:underline inline-flex items-center gap-1"
                  >
                    Tanya AI Sekarang &rarr;
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
