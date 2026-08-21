import React from "react";
import { Sparkles, Bot } from "lucide-react";

interface FloatingAIButtonProps {
  onOpenConsultation: () => void;
}

export const FloatingAIButton: React.FC<FloatingAIButtonProps> = ({ onOpenConsultation }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip speech bubble */}
      <div className="hidden sm:flex items-center gap-2 mr-3 px-3.5 py-2 bg-black/90 text-white text-xs font-bold rounded-2xl shadow-2xl border border-[#4ADE80]/40 pointer-events-none transform group-hover:scale-105 transition-all">
        <span className="flex h-2 w-2 rounded-full bg-[#4ADE80] animate-ping" />
        <span>Konsultasi Hemat Listrik Gratis (AI)</span>
      </div>

      {/* Action Button */}
      <button
        onClick={onOpenConsultation}
        id="floating-ai-consult-btn"
        aria-label="Buka Konsultasi AI Gratis"
        className="w-14 h-14 rounded-2xl bg-[#4ADE80] hover:bg-green-300 text-black shadow-[0_0_25px_rgba(74,222,128,0.4)] flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 border border-white/20 relative focus:outline-none"
      >
        <div className="relative">
          <Bot className="w-7 h-7 text-black" />
          <Sparkles className="w-4 h-4 text-black absolute -top-1.5 -right-1.5 animate-bounce" />
        </div>
      </button>
    </div>
  );
};
