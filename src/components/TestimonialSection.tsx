import React, { useState } from "react";
import { TESTIMONIALS, CAMPAIGN_STATS } from "../data/content";
import { Star, Quote, CheckCircle2, HeartHandshake, Sparkles, TrendingDown, Users, Leaf, Zap } from "lucide-react";
import confetti from "canvas-confetti";

export const TestimonialSection: React.FC = () => {
  const [pledgeSigned, setPledgeSigned] = useState<boolean>(false);
  const [pledgeName, setPledgeName] = useState<string>("");
  const [pledgeCity, setPledgeCity] = useState<string>("");
  const [pledgeCount, setPledgeCount] = useState<number>(18452);

  const handlePledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeName.trim()) return;
    setPledgeSigned(true);
    setPledgeCount((prev) => prev + 1);

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.7 },
        colors: ["#10b981", "#34d399", "#f59e0b"],
      });
    } catch (err) {
      // safe fallback
    }
  };

  return (
    <section id="testimoni" className="py-20 sm:py-28 bg-[#050F05] border-b border-white/10 relative text-[#F8FAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Campaign Impact Stats Counter Bar */}
        <div className="bg-black/60 backdrop-blur-md rounded-3xl p-6 sm:p-10 text-white border border-white/10 shadow-2xl mb-16 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[#4ADE80] text-xs font-bold uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>Keluarga Bergabung</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-[#FACC15]">{pledgeCount.toLocaleString("id-ID")}+</p>
            <span className="text-xs text-white/50">di seluruh Indonesia</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[#4ADE80] text-xs font-bold uppercase tracking-wider">
              <TrendingDown className="w-4 h-4" />
              <span>Total Uang Dihemat</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{CAMPAIGN_STATS.totalMoneySavedMilyar}</p>
            <span className="text-xs text-white/50">dari tagihan listrik PLN</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[#4ADE80] text-xs font-bold uppercase tracking-wider">
              <Leaf className="w-4 h-4" />
              <span>Reduksi Karbon</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white">{CAMPAIGN_STATS.co2SavedTons}</p>
            <span className="text-xs text-white/50">emisi gas rumah kaca</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[#4ADE80] text-xs font-bold uppercase tracking-wider">
              <Zap className="w-4 h-4" />
              <span>Energi Bersih Dihasilkan</span>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-[#FACC15]">{CAMPAIGN_STATS.cleanEnergyGeneratedMWh}</p>
            <span className="text-xs text-white/50">dari PLTS & Mikro Angin</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#4ADE80] text-xs font-bold uppercase tracking-[0.2em]">
            <Star className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
            <span>Kisah Sukses Nyata</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Pengalaman Mereka yang Telah Memangkas Tagihan Listrik
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Simak bukti nyata penghematan biaya dan peningkatan kenyamanan dari pengguna solusi EcoVolt di berbagai kota.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-black/50 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-[#4ADE80]/50 hover:shadow-[0_0_25px_rgba(74,222,128,0.15)] transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                
                {/* Rating & Savings Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#FACC15]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FACC15]" />
                    ))}
                  </div>
                  <span className="text-xs font-black text-black bg-[#4ADE80] px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.2)]">
                    {item.savingPercent}
                  </span>
                </div>

                {/* Before vs After Bill Box */}
                <div className="grid grid-cols-2 gap-2 p-3 bg-white/5 rounded-2xl border border-white/10 text-xs">
                  <div>
                    <span className="text-white/40 block text-[10px] uppercase font-bold">Sebelumnya:</span>
                    <span className="text-rose-400 font-bold line-through">{item.billBefore}</span>
                  </div>
                  <div>
                    <span className="text-[#4ADE80] block text-[10px] uppercase font-bold">Setelah EcoVolt:</span>
                    <span className="text-[#4ADE80] font-black">{item.billAfter}</span>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm text-white/80 leading-relaxed italic">
                  "{item.quote}"
                </p>

                {/* Implemented Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.implementedTech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold bg-white/5 text-[#4ADE80] border border-white/10 px-2 py-0.5 rounded-md"
                    >
                      ✓ {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* User Profile Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#4ADE80] shrink-0"
                />
                <div>
                  <h4 className="font-bold text-sm text-white leading-snug">{item.name}</h4>
                  <p className="text-xs text-white/50">{item.role}</p>
                  <span className="text-[11px] text-[#4ADE80] font-medium">📍 {item.location}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Pledge Box */}
        <div className="mt-16 bg-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10 text-center max-w-3xl mx-auto shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#4ADE80]/10 border border-[#4ADE80]/30 text-[#4ADE80] flex items-center justify-center mx-auto mb-3">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-white">
            Ikrar Aksi Hemat Energi Nusantara
          </h3>
          <p className="text-sm text-white/70 mt-1 max-w-xl mx-auto">
            Berkomitmen untuk mematikan lampu yang tidak dipakai, mengatur suhu AC 24°C, dan mengurangi emisi karbon demi masa depan Indonesia yang lebih hijau.
          </p>

          {!pledgeSigned ? (
            <form onSubmit={handlePledge} className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto">
              <input
                type="text"
                placeholder="Nama Lengkap Anda"
                value={pledgeName}
                onChange={(e) => setPledgeName(e.target.value)}
                required
                className="px-4 py-3 text-sm rounded-xl border border-white/20 focus:outline-none focus:border-[#4ADE80] bg-white/10 text-white placeholder-white/40"
              />
              <input
                type="text"
                placeholder="Kota Asal (misal: Jakarta)"
                value={pledgeCity}
                onChange={(e) => setPledgeCity(e.target.value)}
                required
                className="px-4 py-3 text-sm rounded-xl border border-white/20 focus:outline-none focus:border-[#4ADE80] bg-white/10 text-white placeholder-white/40"
              />
              <button
                type="submit"
                id="btn-submit-pledge"
                className="px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black bg-[#4ADE80] hover:bg-green-300 rounded-xl shadow-[0_0_15px_rgba(74,222,128,0.25)] transition-all active:scale-95 whitespace-nowrap"
              >
                Saya Berkomitmen 🌿
              </button>
            </form>
          ) : (
            <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-[#4ADE80]/40 text-[#4ADE80] animate-in zoom-in-95 duration-300 space-y-2">
              <div className="flex items-center justify-center gap-2 font-bold text-base text-white">
                <CheckCircle2 className="w-5 h-5 text-[#4ADE80]" />
                <span>Terima Kasih, {pledgeName}! Anda adalah Pahlawan Energi #{pledgeCount}</span>
              </div>
              <p className="text-xs text-white/60">
                Sertifikat komitmen digital Anda telah dicatat dalam gerakan EcoVolt Nusantara.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
