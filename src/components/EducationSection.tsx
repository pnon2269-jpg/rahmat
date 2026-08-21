import React, { useState } from "react";
import { EDUCATION_TIPS } from "../data/content";
import { Wind, ZapOff, Lightbulb, CheckCircle2, ChevronRight, Sparkles, TrendingDown, ArrowUpRight } from "lucide-react";

interface EducationSectionProps {
  onAskAIAboutTip: (tipTitle: string) => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ onAskAIAboutTip }) => {
  const [selectedTipId, setSelectedTipId] = useState<string>(EDUCATION_TIPS[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Wind":
        return <Wind className="w-6 h-6 text-[#4ADE80]" />;
      case "ZapOff":
        return <ZapOff className="w-6 h-6 text-[#FACC15]" />;
      case "Lightbulb":
        return <Lightbulb className="w-6 h-6 text-[#4ADE80]" />;
      default:
        return <Lightbulb className="w-6 h-6 text-[#4ADE80]" />;
    }
  };

  const currentTip = EDUCATION_TIPS.find((t) => t.id === selectedTipId) || EDUCATION_TIPS[0];

  return (
    <section id="edukasi" className="py-20 sm:py-24 bg-[#050F05] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#4ADE80] text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span>Edukasi Efisiensi Energi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            3 Cara Utama Mengurangi Konsumsi Listrik Harian
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Hemat energi bukan berarti mengorbankan kenyamanan. Terapkan 3 kebiasaan cerdas berbasis teknologi ini untuk memangkas pemborosan daya.
          </p>
        </div>

        {/* 3 Interactive Education Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_TIPS.map((tip) => {
            const isSelected = tip.id === selectedTipId;
            return (
              <div
                key={tip.id}
                id={`edu-card-${tip.id}`}
                onClick={() => setSelectedTipId(tip.id)}
                className={`cursor-pointer rounded-3xl p-6 transition-all duration-200 relative border flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#0A1F0A] border-[#4ADE80] shadow-[0_0_25px_rgba(74,222,128,0.15)] ring-1 ring-[#4ADE80]/40"
                    : "bg-white/5 hover:bg-white/[0.08] border-white/10 hover:border-[#4ADE80]/40 shadow-xs"
                }`}
              >
                <div>
                  {/* Card Header: Number & Badge */}
                  <div className="flex items-center justify-between">
                    <span className={`text-2xl font-black ${isSelected ? "text-[#4ADE80]" : "text-white/30"}`}>
                      {tip.number}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30">
                      {tip.badge}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="mt-4 flex items-start gap-3">
                    <div className="p-3 rounded-2xl bg-white/5 shadow-xs border border-white/10">
                      {getIcon(tip.iconName)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white leading-snug">
                        {tip.title}
                      </h3>
                      <span className="inline-block mt-1 text-xs font-extrabold text-[#4ADE80] bg-[#4ADE80]/15 px-2 py-0.5 rounded-md border border-[#4ADE80]/20">
                        {tip.impactPercentage}
                      </span>
                    </div>
                  </div>

                  {/* Short Description */}
                  <p className="mt-4 text-sm text-white/70 leading-relaxed">
                    {tip.shortDesc}
                  </p>
                </div>

                {/* Savings Estimate Pill */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-white/50 block text-[11px]">Estimasi Hemat:</span>
                    <span className="font-extrabold text-[#4ADE80]">{tip.estimatedSavingRupiah}</span>
                  </div>
                  <span className={`p-1.5 rounded-full ${isSelected ? "bg-[#4ADE80] text-black" : "bg-white/10 text-white/70"}`}>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Interactive Action Guide for Selected Tip */}
        <div className="mt-8 bg-gradient-to-br from-[#0A1F0A] via-[#050F05] to-[#040C04] rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#4ADE80]/10 blur-3xl pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#FACC15] text-black text-xs font-black uppercase tracking-wider">
                  Panduan Aksi Praktis
                </span>
                <span className="text-[#4ADE80] text-xs font-semibold">
                  Poin {currentTip.number}: {currentTip.title}
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Langkah Eksekusi di Rumah Anda:
              </h4>

              <ul className="space-y-3 text-sm sm:text-base text-white/80">
                {currentTip.detailedPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Action Callout */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#4ADE80]/15 border border-[#4ADE80]/30 flex items-center justify-center mx-auto text-[#4ADE80]">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-white/60 uppercase font-semibold">Potensi Penghematan</span>
                <p className="text-2xl font-extrabold text-[#FACC15] mt-0.5">
                  {currentTip.estimatedSavingRupiah}
                </p>
              </div>
              <button
                onClick={() => onAskAIAboutTip(currentTip.title)}
                id="btn-ask-ai-tip"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-extrabold text-black bg-[#FACC15] hover:bg-yellow-300 rounded-xl shadow-[0_0_15px_rgba(250,204,21,0.25)] transition-all active:scale-95 uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Konsultasi AI Topik Ini</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
