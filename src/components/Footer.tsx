import React, { useState } from "react";
import { Leaf, Zap, Phone, Mail, MapPin, Send, Instagram, Youtube, Twitter, Linkedin, CheckCircle2, ShieldCheck } from "lucide-react";

export const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#050F05] text-[#F8FAF3] pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4ADE80]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FACC15]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#4ADE80] flex items-center justify-center text-black shadow-md shadow-[#4ADE80]/20">
                <div className="relative">
                  <Leaf className="w-5 h-5 text-black transform -rotate-12" />
                  <Zap className="w-3.5 h-3.5 text-black absolute -bottom-1 -right-1 fill-black" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white leading-tight">
                  Eco<span className="text-[#4ADE80]">Volt</span>
                </span>
                <span className="text-[10px] font-bold tracking-widest text-[#4ADE80] uppercase">
                  Green Tech Indonesia
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
              Gerakan nasional efisiensi energi terpadu. Memberdayakan keluarga dan bisnis di seluruh Nusantara dengan teknologi hemat daya, energi surya terbarukan, dan konsultasi kecerdasan buatan (AI).
            </p>

            {/* Social Media Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                id="social-instagram"
                aria-label="Instagram EcoVolt"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-[#4ADE80] hover:text-[#4ADE80] text-white/70 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                id="social-youtube"
                aria-label="YouTube EcoVolt"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-[#4ADE80] hover:text-[#4ADE80] text-white/70 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                id="social-twitter"
                aria-label="Twitter X EcoVolt"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-[#4ADE80] hover:text-[#4ADE80] text-white/70 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                id="social-linkedin"
                aria-label="LinkedIn EcoVolt"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:border-[#4ADE80] hover:text-[#4ADE80] text-white/70 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white">Navigasi</h4>
            <ul className="space-y-2 text-xs text-white/60">
              <li>
                <a href="#edukasi" className="hover:text-[#4ADE80] transition-colors">Edukasi Efisiensi</a>
              </li>
              <li>
                <a href="#terbarukan" className="hover:text-[#4ADE80] transition-colors">Energi Surya & Angin</a>
              </li>
              <li>
                <a href="#produk" className="hover:text-[#4ADE80] transition-colors">Katalog Smart Tech</a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-[#4ADE80] transition-colors">Kalkulator Listrik</a>
              </li>
              <li>
                <a href="#testimoni" className="hover:text-[#4ADE80] transition-colors">Testimoni Nyata</a>
              </li>
            </ul>
          </div>

          {/* Contact Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white">Kontak Resmi</h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <span>EcoVolt Green Tower Lt. 18, Jl. Rasuna Said Kav. 24, Jakarta Selatan 12940</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>Hotline / WhatsApp: 0812-8800-ECOV (3268)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>Email: halo@ecovolt.id</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-white">Buletin Hemat Energi</h4>
            <p className="text-xs text-white/60">
              Dapatkan tips mingguan cara hemat listrik & update diskon green tech langsung di email Anda.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Email Anda..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 text-xs rounded-l-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#4ADE80]"
                  />
                  <button
                    type="submit"
                    id="btn-subscribe"
                    aria-label="Daftar Buletin"
                    className="px-3.5 bg-[#4ADE80] hover:bg-green-300 text-black font-bold rounded-r-xl transition-colors flex items-center justify-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-3 rounded-xl bg-white/5 border border-[#4ADE80]/40 text-[#4ADE80] text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                <span>Terima kasih! Anda telah terdaftar.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar: Certifications & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1 text-white/70 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#4ADE80]" />
              <span>Standar SNI & IEC 61215</span>
            </span>
            <span>•</span>
            <span>Didukung Kementerian ESDM & EBTKE</span>
            <span>•</span>
            <span>RoHS Lead-Free Certified</span>
          </div>

          <p className="text-center md:text-right">
            © 2026 Nusantara EcoVolt Indonesia. Hak Cipta Dilindungi. Kampanye Hemat Energi & Green Tech.
          </p>
        </div>

      </div>
    </footer>
  );
};
