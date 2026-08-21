import React, { useState } from "react";
import { Product } from "../types";
import { X, Check, Star, ShieldCheck, Truck, ShoppingBag, Sparkles, MessageCircle, Heart } from "lucide-react";
import confetti from "canvas-confetti";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAskAIAboutProduct: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAskAIAboutProduct,
}) => {
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const formatIDR = (num: number) => "Rp " + num.toLocaleString("id-ID");

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    setOrderSuccess(true);
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#f59e0b", "#059669"],
      });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="bg-[#050F05] rounded-3xl shadow-2xl border border-white/15 w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 relative text-[#F8FAF3]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-product-modal"
          className="absolute top-4 right-4 z-10 p-2 text-white/60 hover:text-white bg-white/10 backdrop-blur-md rounded-full border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8">
          
          {/* Left Column: Image & Badges */}
          <div className="md:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden bg-white/5 h-64 sm:h-72 relative border border-white/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-[#FACC15] text-xs font-extrabold px-2.5 py-1 rounded-lg border border-white/20">
                ⚡ {product.energyRatingBadge}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-[#4ADE80]">
                <ShieldCheck className="w-4 h-4 text-[#4ADE80]" />
                <span>Garansi Resmi 2 Tahun Ganti Baru</span>
              </div>
              <p className="text-white/60 text-[11px]">Dukungan panduan teknis dan tutorial instalasi lengkap via WhatsApp.</p>
            </div>
          </div>

          {/* Right Column: Details & Order Form */}
          <div className="md:col-span-7 space-y-5">
            
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#4ADE80] uppercase tracking-wider text-[11px]">
                  {product.categoryLabel}
                </span>
                <div className="flex items-center gap-1 text-white font-bold">
                  <Star className="w-4 h-4 text-[#FACC15] fill-[#FACC15]" />
                  <span>{product.rating}</span>
                  <span className="text-white/40 font-normal">({product.reviewsCount} Ulasan)</span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                {product.name}
              </h2>

              <p className="text-xs sm:text-sm text-white/60 mt-1">
                {product.tagline}
              </p>
            </div>

            {/* Price */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-baseline justify-between">
              <div>
                <span className="text-xs text-white/50 block font-semibold">Harga Promo Kampanye:</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-black text-white">
                    {formatIDR(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-white/40 line-through">
                      {formatIDR(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#4ADE80] bg-[#4ADE80]/15 border border-[#4ADE80]/30 px-3 py-1 rounded-lg">
                🌱 {product.energyEfficiency}
              </span>
            </div>

            {/* Technical Specifications */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                Spesifikasi Teknis:
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-white/40 block text-[10px]">{key}</span>
                    <span className="font-semibold text-white">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                Fitur Unggulan:
              </h4>
              <ul className="space-y-1.5 text-xs text-white/70">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons / Order Simulation */}
            {!orderSuccess ? (
              <form onSubmit={handleSubmitOrder} className="pt-3 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-white/80 block mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-xl border border-white/15 focus:outline-none focus:border-[#4ADE80] bg-white/5 text-white placeholder-white/40"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-white/80 block mb-1">Nomor WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxx"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs rounded-xl border border-white/15 focus:outline-none focus:border-[#4ADE80] bg-white/5 text-white placeholder-white/40"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    id="btn-confirm-order"
                    className="flex-1 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black bg-[#4ADE80] hover:bg-green-300 rounded-xl shadow-[0_0_15px_rgba(74,222,128,0.25)] transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-black" />
                    <span>Pesan Sekarang (Konsultasi CS)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAskAIAboutProduct(product.name);
                    }}
                    className="px-3.5 py-3 text-xs font-bold text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-[#FACC15]" />
                    <span>Tanya AI</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 rounded-2xl bg-white/5 border border-[#4ADE80]/40 text-white space-y-2 text-center animate-in zoom-in-95 duration-200">
                <div className="w-10 h-10 rounded-full bg-[#4ADE80] text-black flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 text-black" />
                </div>
                <h4 className="font-bold text-sm text-white">Pesanan / Pengajuan Sukses!</h4>
                <p className="text-xs text-white/70">
                  Terima kasih, <strong>{customerName}</strong>. Tim Green Tech EcoVolt akan menghubungi nomor WhatsApp Anda (<strong>{customerPhone}</strong>) untuk konfirmasi pengiriman & panduan instalasi.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 text-xs font-bold text-[#4ADE80] underline"
                >
                  Tutup Jendela
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
