import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SSLogoSeal, HalalSeal } from './BrandSeals';
import { BRAND_INFO } from '../data/brandData';

const NAV_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'About', href: '#about', page: 'home' },
  { label: 'Founder & Awards', href: '#founder', page: 'founder' },
  { label: 'Bucket Biryani', href: '#buckets', page: 'home' },
  { label: 'Menu', href: '#menu', page: 'home' },
  { label: 'Catering', href: '#catering', page: 'home' },
  { label: 'Outlets', href: '#outlets', page: 'home' },
];

export default function Navbar({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenCatering,
  activePage = 'home',
  onNavigatePage,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);
    if (link.page === 'founder') {
      onNavigatePage('founder');
    } else {
      onNavigatePage('home', link.href);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Clean Royal Crimson Velvet Sticky Navbar (top ticker strip removed) */}
      <nav
        className={`w-full bg-royal-red-texture border-b border-[#F5C518]/35 transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_12px_34px_rgba(70,5,12,0.5)] py-2'
            : 'shadow-[0_6px_24px_rgba(70,5,12,0.35)] py-2.5 sm:py-3'
        }`}
      >
        <div className="w-full max-w-[1780px] mx-auto px-3.5 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Left: Official SS Bucket Biryani® Logo + Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, { page: 'home', href: '#home' })}
            className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0"
          >
            <SSLogoSeal className="w-11 h-11 sm:w-13 sm:h-13 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105 shrink-0" />
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-display text-white font-bold text-[15px] sm:text-lg tracking-tight drop-shadow-sm truncate">
                SS Hyderabad
              </span>
              <span className="text-[9.5px] sm:text-[10px] font-bold tracking-[0.2em] text-[#F5C518] uppercase">
                Biryani • Since 1998
              </span>
            </div>
          </a>

          {/* Center: Clean Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isFounderActive = link.page === 'founder' && activePage === 'founder';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`px-3.5 py-2 rounded-full text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                    isFounderActive
                      ? 'bg-black/30 text-[#F5C518] border border-[#F5C518]/50'
                      : 'text-white/95 hover:text-[#F5C518] hover:bg-black/20'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right: Metallic Gold Order Pill + Halal Seal + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onOpenCart}
              className="btn-gold-metallic inline-flex items-center gap-1.5 sm:gap-2 font-extrabold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              aria-label="Open order cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#8B0D18]" />
              <span className="hidden sm:inline">ORDER</span>
              <span className="hidden sm:inline w-px h-3.5 bg-black/20" />
              <span className="tabular-nums">₹{cartTotal.toLocaleString('en-IN')}</span>
              {cartCount > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#8B0D18] text-white text-[10px] font-black">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#about"
              className="hidden md:block shrink-0 transition-transform duration-300 hover:scale-105"
              title="100% Halal Certified — Slaughtered as per Islamic Sharia"
            >
              <HalalSeal className="w-11 h-11 drop-shadow-md" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/25 hover:bg-black/40 border border-white/15 text-white transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="xl:hidden overflow-hidden bg-obsidian-texture border-b-4 border-[#F5C518] shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`px-4 py-3.5 rounded-xl font-semibold transition-colors flex items-center justify-between text-[15px] ${
                    link.page === 'founder' && activePage === 'founder'
                      ? 'bg-[#9E101D] text-[#F5C518]'
                      : 'text-white hover:bg-[#9E101D] hover:text-[#F5C518]'
                  }`}
                >
                  {link.label}
                  <span className="text-[#F5C518]/80 text-sm">→</span>
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 px-2">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#F5C518]"
                >
                  <Phone className="w-4 h-4" />
                  {BRAND_INFO.phone}
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCatering();
                  }}
                  className="bg-[#B81422] hover:bg-[#D11B2B] text-white text-xs font-extrabold px-5 py-2.5 rounded-full cursor-pointer border border-[#F5C518]/40"
                >
                  Book Catering
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
