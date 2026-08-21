import React, { useState } from "react";
import { GREEN_TECH_PRODUCTS } from "../data/content";
import { Product } from "../types";
import { ShoppingCart, Star, Sparkles, Zap, ShieldCheck, Check, Info, ArrowUpRight } from "lucide-react";

interface ProductSectionProps {
  onSelectProduct: (product: Product) => void;
  onAskAIAboutProduct: (productName: string) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  onSelectProduct,
  onAskAIAboutProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Semua Perangkat" },
    { id: "led", label: "Lampu LED Hemat Daya" },
    { id: "smart-home", label: "Smart Home & Otomasi" },
    { id: "solar-wind", label: "Solar & Energi Bersih" },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? GREEN_TECH_PRODUCTS
      : GREEN_TECH_PRODUCTS.filter((p) => p.category === selectedCategory);

  const formatIDR = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  return (
    <section id="produk" className="py-20 sm:py-28 bg-[#050F05] border-b border-white/10 relative text-[#F8FAF3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#4ADE80] text-xs font-bold uppercase tracking-[0.2em]">
            <Zap className="w-3.5 h-3.5 text-[#4ADE80] fill-[#4ADE80]" />
            <span>Katalog Green Tech Resmi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Perangkat Pintar & Lampu LED Ultra-Efisiensi
          </h2>
          <p className="text-white/70 text-base sm:text-lg">
            Investasi cerdas untuk memangkas pemborosan energi rumah tangga Anda. Bersertifikat resmi, bergaransi, dan mudah dipasang sendiri.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
                selectedCategory === cat.id
                  ? "bg-[#4ADE80] text-black shadow-[0_0_20px_rgba(74,222,128,0.25)]"
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className="bg-black/50 backdrop-blur-md rounded-3xl border border-white/10 hover:border-[#4ADE80]/50 hover:shadow-[0_0_25px_rgba(74,222,128,0.15)] transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Product Image & Badges */}
              <div className="relative h-56 bg-white/5 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                
                {/* Energy Rating Badge */}
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-[#FACC15] text-[11px] font-extrabold px-3 py-1 rounded-lg border border-white/20">
                  ⚡ {product.energyRatingBadge}
                </div>

                {/* Popular Tag */}
                {product.isPopular && (
                  <div className="absolute top-3 right-3 bg-[#FACC15] text-black text-[11px] font-black px-2.5 py-1 rounded-lg shadow-md tracking-wider uppercase">
                    TERLARIS
                  </div>
                )}

                {/* Efficiency Overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur-md rounded-xl p-2 text-center text-xs font-extrabold text-[#4ADE80] border border-[#4ADE80]/30 shadow-xs">
                  🌱 {product.energyEfficiency}
                </div>
              </div>

              {/* Product Details Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#4ADE80] uppercase tracking-wider text-[11px]">
                      {product.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1 text-white/90 font-bold">
                      <Star className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
                      <span>{product.rating}</span>
                      <span className="text-white/40 font-normal">({product.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-2 text-lg font-bold text-white leading-snug group-hover:text-[#4ADE80] transition-colors">
                    {product.name}
                  </h3>

                  {/* Tagline */}
                  <p className="mt-1 text-xs text-white/60 line-clamp-2">
                    {product.tagline}
                  </p>

                  {/* Key Features List */}
                  <ul className="mt-4 space-y-2 text-xs text-white/70">
                    {product.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & Action Buttons */}
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xl sm:text-2xl font-black text-white">
                        {formatIDR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="ml-2 text-xs text-white/40 line-through">
                          {formatIDR(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    {product.originalPrice && (
                      <span className="text-[11px] font-bold text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2 py-0.5 rounded-md">
                        Hemat {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>

                  {/* Button Group */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-extrabold uppercase tracking-wider text-black bg-[#4ADE80] hover:bg-green-300 rounded-xl shadow-[0_0_15px_rgba(74,222,128,0.2)] transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-black" />
                      <span>Beli / Detail</span>
                    </button>

                    <button
                      onClick={() => onAskAIAboutProduct(product.name)}
                      className="w-full flex items-center justify-center gap-1 px-2.5 py-2.5 text-xs font-bold text-white bg-white/5 hover:bg-white/10 hover:border-[#4ADE80]/40 rounded-xl transition-colors border border-white/10"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                      <span>Tanya AI</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-14 p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#4ADE80]/10 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80] font-bold shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Garansi Kualitas & Dukungan Teknis Penuh</h4>
              <p className="text-xs text-white/60">Semua produk bersertifikat SNI/RoHS dengan garansi resmi 1-5 tahun dan panduan instalasi.</p>
            </div>
          </div>
          <button
            onClick={() => onAskAIAboutProduct("Rekomendasi paket smart home hemat energi")}
            className="shrink-0 text-xs font-bold text-white hover:text-[#4ADE80] bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl border border-white/10 inline-flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>Minta Rekomendasi Paket AI</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
