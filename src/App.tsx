/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { EducationSection } from "./components/EducationSection";
import { RenewablesSection } from "./components/RenewablesSection";
import { ProductSection } from "./components/ProductSection";
import { EnergyCalculator } from "./components/EnergyCalculator";
import { TestimonialSection } from "./components/TestimonialSection";
import { Footer } from "./components/Footer";
import { AIChatModal } from "./components/AIChatModal";
import { ProductModal } from "./components/ProductModal";
import { Product } from "./types";

export default function App() {
  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);
  const [aiChatInitialPrompt, setAIChatInitialPrompt] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOpenConsultation = (customPrompt?: string) => {
    setAIChatInitialPrompt(customPrompt);
    setIsAIChatOpen(true);
  };

  const handleScrollToCalculator = () => {
    const el = document.getElementById("kalkulator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAskAIAboutTip = (tipTitle: string) => {
    handleOpenConsultation(`Halo EcoAdvisor, saya ingin konsultasi lebih dalam mengenai: "${tipTitle}". Bagaimana langkah terbaik dan estimasi biayanya untuk rumah saya?`);
  };

  const handleAskAIAboutSolar = () => {
    handleOpenConsultation("Halo EcoAdvisor, bagaimana cara menghitung kelayakan atap rumah untuk pasang PLTS Atap (Solar Panel) dan berapa estimasi penghematan tagihan PLN saya?");
  };

  const handleAskAIAboutProduct = (productName: string) => {
    handleOpenConsultation(`Halo EcoAdvisor, saya tertarik dengan produk "${productName}". Berapa potensi penghematan listriknya dan bagaimana cara pemasangannya di rumah?`);
  };

  return (
    <div className="min-h-screen bg-[#050F05] text-[#F8FAF3] flex flex-col selection:bg-[#4ADE80] selection:text-[#050F05]">
      {/* 1. Sticky Navigation Header */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenCalculator={handleScrollToCalculator}
      />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection
          onOpenConsultation={() => handleOpenConsultation()}
          onScrollToCalculator={handleScrollToCalculator}
        />

        {/* 3. Section Edukasi — 3 Poin Kurangi Beban Listrik */}
        <EducationSection onAskAIAboutTip={handleAskAIAboutTip} />

        {/* 4. Section Manfaat Energi Terbarukan (Solar & Angin) */}
        <RenewablesSection onAskAIAboutSolar={handleAskAIAboutSolar} />

        {/* 5. Section Produk Green Tech & Lampu LED */}
        <ProductSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAskAIAboutProduct={handleAskAIAboutProduct}
        />

        {/* 6. Interactive Energy & Cost Savings Calculator */}
        <EnergyCalculator
          onConsultCalculatedAudit={(summary) => handleOpenConsultation(summary)}
        />

        {/* 7. Section Testimoni Pelanggan & Komitmen Hijau */}
        <TestimonialSection />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Modals & Dialogs */}
      <AIChatModal
        isOpen={isAIChatOpen}
        onClose={() => {
          setIsAIChatOpen(false);
          setAIChatInitialPrompt(undefined);
        }}
        initialPrompt={aiChatInitialPrompt}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAskAIAboutProduct={handleAskAIAboutProduct}
      />
    </div>
  );
}
