import React, { useState, useEffect } from "react";
import { Zap, Sparkles, Menu, X, Leaf, Calculator, ShoppingBag } from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenCalculator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenCalculator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Edukasi Hemat", href: "#edukasi" },
    { label: "Energi Terbarukan", href: "#terbarukan" },
    { label: "Produk Green Tech", href: "#produk" },
    { label: "Kalkulator", href: "#kalkulator" },
    { label: "Testimoni", href: "#testimoni" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050F05]/90 backdrop-blur-md shadow-xl border-b border-white/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          id="navbar-brand-logo"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4ADE80] to-emerald-500 flex items-center justify-center text-[#050F05] shadow-[0_0_15px_rgba(74,222,128,0.3)] group-hover:scale-105 transition-transform">
            <div className="relative">
              <Leaf className="w-5 h-5 text-[#050F05] transform -rotate-12" />
              <Zap className="w-3.5 h-3.5 text-[#FACC15] absolute -bottom-1 -right-1 fill-[#FACC15]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white leading-tight">
              ECO<span className="text-[#4ADE80]">VOLT</span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#4ADE80] uppercase">
              Green Tech Indonesia
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-[#4ADE80] transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4ADE80] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenCalculator}
            id="nav-calc-btn"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10 hover:border-[#4ADE80]/40"
          >
            <Calculator className="w-3.5 h-3.5 text-[#4ADE80]" />
            <span>Kalkulator Listrik</span>
          </button>

          <button
            onClick={onOpenConsultation}
            id="nav-consultation-btn"
            className="flex items-center gap-2 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-black bg-[#FACC15] hover:bg-yellow-300 rounded-lg shadow-[0_0_15px_rgba(250,204,21,0.25)] transition-all transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>Konsultasi Gratis AI</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenConsultation}
            className="p-2 text-xs font-bold text-black bg-[#FACC15] rounded-lg shadow-sm"
            aria-label="Konsultasi AI"
          >
            <Sparkles className="w-4 h-4 text-black" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 text-white/80 hover:text-[#4ADE80] hover:bg-white/5 rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A1F0A] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-bold uppercase tracking-wider text-white/70 hover:text-[#4ADE80] hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-white/5 border border-white/10 rounded-xl"
            >
              <Calculator className="w-4 h-4 text-[#4ADE80]" />
              <span>Hitung Penghematan Listrik</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-extrabold text-black bg-[#FACC15] hover:bg-yellow-300 rounded-xl shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Konsultasi AI Gratis Sekarang</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
