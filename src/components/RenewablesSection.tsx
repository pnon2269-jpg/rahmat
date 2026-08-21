import React, { useState } from "react";
import { RENEWABLE_BENEFITS } from "../data/content";
import { SunMedium, Wind, Leaf, Shield, BatteryCharging, CheckCircle2, ArrowRight, Sparkles, Activity } from "lucide-react";

interface RenewablesSectionProps {
  onAskAIAboutSolar: () => void;
}

export const RenewablesSection: React.FC<RenewablesSectionProps> = ({ onAskAIAboutSolar }) => {
  const [activeCategory, setActiveCategory] = useState<"solar" | "wind">("solar");

  const currentBenefit = RENEWABLE_BENEFITS.find((b) => b.category === activeCategory) || RENEWABLE_BENEFITS[0];

  return (
    <section id="terbarukan" className="py-20 sm:py-28 bg-gradient-to-b from-[#050F05] via-[#0A1F0A] to-[#050F05] relative overflow-hidden text-[#F8FAF3]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#FACC15]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4ADE80]/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FACC15] text-xs font-bold uppercase tracking-[0.2em]">
            <SunMedium className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>Energi Masa Depan Indonesia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Manfaat Nyata Energi Terbarukan: Surya & Angin
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Manfaatkan potensi alam tropis Indonesia yang tak terbatas untuk mewujudkan kemandirian energi dan menekan emisi karbon rumah tangga.
          </p>
        </div>

        {/* Tab Switcher: Solar vs Wind */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10 shadow-sm">
            <button
              onClick={() => setActiveCategory("solar")}
              id="tab-solar"
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all uppercase tracking-wider ${
                activeCategory === "solar"
                  ? "bg-[#FACC15] text-black shadow-[0_0_20px_rgba(250,204,21,0.25)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <SunMedium className="w-4 h-4 text-inherit" />
              <span>Solar Panel (PLTS Atap)</span>
            </button>

            <button
              onClick={() => setActiveCategory("wind")}
              id="tab-wind"
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all uppercase tracking-wider ${
                activeCategory === "wind"
                  ? "bg-[#4ADE80] text-black shadow-[0_0_20px_rgba(74,222,128,0.25)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Wind className="w-4 h-4 text-inherit" />
              <span>Energi Angin (Mikro Turbin)</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Showcase Card */}
        <div className="mt-8 bg-black/50 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className={`inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${
                activeCategory === "solar"
                  ? "bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30"
                  : "bg-[#4ADE80]/20 text-[#4ADE80] border border-[#4ADE80]/30"
              }`}>
                {activeCategory === "solar" ? "☀️ Sinar Matahari Melimpah" : "🌬️ Daya Hembusan 24 Jam"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-2">
                {currentBenefit.title}
              </h3>
              <p className="text-[#4ADE80] font-semibold text-sm sm:text-base mt-1">
                {currentBenefit.subtitle}
              </p>
            </div>

            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              {currentBenefit.description}
            </p>

            {/* List of Advantages */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider block">
                Keunggulan Utama:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentBenefit.advantages.map((adv, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-white/80 leading-snug">{adv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Impact Stats Bar */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="p-3.5 rounded-2xl bg-[#4ADE80]/10 border border-[#4ADE80]/20 text-center">
                <span className="text-[11px] font-bold text-[#4ADE80] uppercase block tracking-wider">Daya Tahan</span>
                <span className="text-sm sm:text-base font-black text-white mt-0.5 block">{currentBenefit.lifespan}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FACC15]/10 border border-[#FACC15]/20 text-center">
                <span className="text-[11px] font-bold text-[#FACC15] uppercase block tracking-wider">Reduksi Emisi</span>
                <span className="text-sm sm:text-base font-black text-white mt-0.5 block">{currentBenefit.co2Reduction}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                <span className="text-[11px] font-bold text-white/60 uppercase block tracking-wider">Estimasi ROI</span>
                <span className="text-sm sm:text-base font-black text-[#4ADE80] mt-0.5 block">{currentBenefit.roiEstimate}</span>
              </div>
            </div>

            {/* CTA action */}
            <div className="pt-2">
              <button
                onClick={onAskAIAboutSolar}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black bg-[#4ADE80] hover:bg-green-300 rounded-xl shadow-[0_0_20px_rgba(74,222,128,0.25)] transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Konsultasikan Kelayakan Atap via AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Visual / Illustration Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#0A1F0A] via-[#050F05] to-[#040C04] p-6 sm:p-7 text-white shadow-2xl border border-white/10 relative overflow-hidden space-y-6">
              
              {/* Graphic Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#4ADE80]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Alur Kerja Sistem {activeCategory === "solar" ? "Solar PV" : "Mikro Angin"}
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#4ADE80]/20 text-[#4ADE80] border border-[#4ADE80]/30 tracking-wider uppercase">
                  Live Flow
                </span>
              </div>

              {/* Interactive Visual Schematic */}
              <div className="space-y-4">
                {activeCategory === "solar" ? (
                  <>
                    {/* Step 1: Solar */}
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-[#FACC15]/20 border border-[#FACC15]/30 flex items-center justify-center text-[#FACC15] font-bold shrink-0">
                        <SunMedium className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-[#FACC15]">1. Penangkapan Foton Sinar</h5>
                        <p className="text-xs text-white/60">Sel surya monokristalin mengubah foton menjadi arus searah (DC).</p>
                      </div>
                    </div>

                    {/* Step 2: Inverter */}
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-[#4ADE80]/20 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80] font-bold shrink-0">
                        <BatteryCharging className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-[#4ADE80]">2. Smart Inverter Pure Sine Wave</h5>
                        <p className="text-xs text-white/60">Konversi daya DC ke AC 220V sinkron frekuensi PLN secara aman.</p>
                      </div>
                    </div>

                    {/* Step 3: Distribution */}
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-teal-400/20 border border-teal-400/30 flex items-center justify-center text-teal-300 font-bold shrink-0">
                        <Leaf className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-teal-300">3. Konsumsi Mandiri & Net-Metering</h5>
                        <p className="text-xs text-white/60">Listrik dipakai langsung di rumah; kelebihan daya disimpan/diekspor.</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Wind steps */}
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-[#4ADE80]/20 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80] font-bold shrink-0">
                        <Wind className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-[#4ADE80]">1. Kinetik Angin Rendah (2 m/s)</h5>
                        <p className="text-xs text-white/60">Sudu vertikal helix berputar mulus tanpa suara mendesis mengganggu.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-teal-400/20 border border-teal-400/30 flex items-center justify-center text-teal-300 font-bold shrink-0">
                        <BatteryCharging className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-teal-300">2. MPPT Generator Cerdas</h5>
                        <p className="text-xs text-white/60">Otomatis menstabilkan tegangan pengisian ke baterai / hybrid grid.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-[#FACC15]/20 border border-[#FACC15]/30 flex items-center justify-center text-[#FACC15] font-bold shrink-0">
                        <Leaf className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-[#FACC15]">3. Suplai Energi Malam Hari</h5>
                        <p className="text-xs text-white/60">Melengkapi sistem surya saat malam hari atau cuaca mendung.</p>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Environmental Carbon Badge */}
              <div className="p-3.5 rounded-2xl bg-[#4ADE80]/15 border border-[#4ADE80]/30 flex items-center justify-between text-xs">
                <span className="text-white/70">Standar Sertifikasi:</span>
                <span className="font-bold text-[#4ADE80]">IEC 61215 & SNI 04-3850</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
