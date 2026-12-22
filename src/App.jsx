import React, { useState, useEffect, useCallback } from 'react';
import { Phone, MessageCircle, Check, UtensilsCrossed, ShoppingBag, Flame } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HeritageSection from './components/HeritageSection';
import SpecialityGrid from './components/SpecialityGrid';
import BucketConfigurator from './components/BucketConfigurator';
import MenuSection from './components/MenuSection';
import ServicesSection from './components/ServicesSection';
import CateringSection from './components/CateringSection';
import OutletsSection from './components/OutletsSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CateringModal from './components/CateringModal';
import FounderPage from './components/FounderPage';
import IntroVideoOverlay from './components/IntroVideoOverlay';
import { BRAND_INFO } from './data/brandData';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('ss_biryani_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [cateringOpen, setCateringOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [outletFilter, setOutletFilter] = useState('all');
  const [activePage, setActivePage] = useState('home');
  const [toast, setToast] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  const handleNavigatePage = useCallback((page, hash) => {
    setActivePage(page);
    if (page === 'home' && hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ss_biryani_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2100);
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`Added ${item.name}`);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    }
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleNavigateCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setTimeout(() => {
      document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleNavigateOutletFilter = (filterId) => {
    setOutletFilter(filterId);
    setTimeout(() => {
      document.querySelector('#outlets')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-neutral-900 pb-18 md:pb-0">
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenCatering={() => setCateringOpen(true)}
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
      />

      <main className="flex-1">
        {activePage === 'founder' ? (
          <FounderPage
            onBackHome={() => handleNavigatePage('home', '#home')}
            onOpenMenu={() => handleNavigatePage('home', '#menu')}
            onOpenBuckets={() => handleNavigatePage('home', '#buckets')}
          />
        ) : (
          <>
            <HeroSection
              onNavigateCategory={handleNavigateCategory}
              onNavigateOutletFilter={handleNavigateOutletFilter}
            />
            <HeritageSection onOpenFounder={() => handleNavigatePage('founder')} />
            <SpecialityGrid onNavigateCategory={handleNavigateCategory} />
            <BucketConfigurator onAddToCart={handleAddToCart} />
            <MenuSection
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQty={handleUpdateQty}
            />
            <ServicesSection />
            <CateringSection onOpenCatering={() => setCateringOpen(true)} />
            <OutletsSection
              activeFilter={outletFilter}
              setActiveFilter={setOutletFilter}
            />
          </>
        )}
      </main>

      <Footer
        onOpenCatering={() => setCateringOpen(true)}
        onReplayIntro={handleReplayIntro}
        onOpenFounder={() => handleNavigatePage('founder')}
      />

      {/* Once-Per-Visitor Fullscreen Brand Intro Video */}
      <IntroVideoOverlay open={showIntro} onFinish={handleFinishIntro} />

      {/* Slide-out Order Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />

      {/* Catering Inquiry Modal */}
      <CateringModal open={cateringOpen} onClose={() => setCateringOpen(false)} />

      {/* Desktop/Tablet Floating Quick Call & Mascot WhatsApp Concierge */}
      <div className="hidden md:flex fixed right-5 bottom-6 z-40 flex-col items-end gap-3">
        <a
          href={BRAND_INFO.phoneHref}
          aria-label="Call SS Hyderabad Biryani"
          title={`Call ${BRAND_INFO.phone}`}
          className="w-12 h-12 rounded-full bg-[#1B7AE0] hover:bg-[#1564BC] text-white shadow-[0_8px_24px_rgba(27,122,224,0.45)] flex items-center justify-center transition-transform hover:scale-110"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent('Hi SS Hyderabad Biryani! I would like to place an order.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Chef on WhatsApp"
          title="Order via WhatsApp"
          className="group relative flex items-center gap-2.5 cursor-pointer"
        >
          <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none bg-[#110B0B] text-[#FDE047] border border-[#F5C518]/60 text-xs font-extrabold px-3.5 py-2 rounded-full shadow-xl whitespace-nowrap">
            Order on WhatsApp!
          </span>
          <span className="relative w-15 h-15 rounded-full bg-royal-red-texture border-[3px] border-[#F5C518] shadow-[0_10px_28px_rgba(139,13,24,0.5)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110 overflow-visible">
            <img
              src="./images/ss-mascot-avatar.png"
              alt="Chat with SS Chef"
              className="w-14 h-14 object-contain rounded-full select-none -mt-0.5"
              draggable="false"
            />
            <span className="w-6 h-6 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center absolute -bottom-1 -left-1 shadow">
              <MessageCircle className="w-3 h-3 text-white fill-white/20" />
            </span>
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#B81422] border-2 border-[#F5C518] text-white text-[10px] font-black flex items-center justify-center shadow">
              1
            </span>
          </span>
        </a>
      </div>

      {/* Mobile Mascot WhatsApp Bubble (above sticky bottom nav) */}
      <a
        href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent('Hi SS Hyderabad Biryani! I would like to place an order.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="md:hidden fixed right-3.5 bottom-20 z-40 w-14 h-14 rounded-full bg-royal-red-texture border-[3px] border-[#F5C518] shadow-[0_10px_26px_rgba(139,13,24,0.48)] flex items-center justify-center"
      >
        <img
          src="./images/ss-mascot-avatar.png"
          alt="Order on WhatsApp"
          className="w-12 h-12 object-contain rounded-full select-none"
          draggable="false"
        />
        <span className="w-5 h-5 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center absolute -bottom-1 -left-1 shadow">
          <MessageCircle className="w-2.5 h-2.5 text-white fill-white/20" />
        </span>
      </a>

      {/* Mobile-First Sticky Bottom Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-obsidian-texture border-t-2 border-[#F5C518]/80 shadow-[0_-8px_30px_rgba(0,0,0,0.45)] px-2 py-2 grid grid-cols-4 gap-1">
        <a
          href="#menu"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/90 hover:text-[#F5C518] active:bg-white/10"
        >
          <UtensilsCrossed className="w-4.5 h-4.5 text-[#F5C518]" />
          <span className="text-[10.5px] font-bold mt-1">Menu</span>
        </a>
        <a
          href="#buckets"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/90 hover:text-[#F5C518] active:bg-white/10"
        >
          <Flame className="w-4.5 h-4.5 text-[#F5C518]" />
          <span className="text-[10.5px] font-bold mt-1">Buckets</span>
        </a>
        <a
          href={BRAND_INFO.phoneHref}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/90 hover:text-[#F5C518] active:bg-white/10"
        >
          <Phone className="w-4.5 h-4.5 text-[#F5C518]" />
          <span className="text-[10.5px] font-bold mt-1">Call</span>
        </a>
        <button
          onClick={() => setCartOpen(true)}
          className="btn-gold-metallic flex flex-col items-center justify-center py-1.5 rounded-xl cursor-pointer relative"
        >
          <ShoppingBag className="w-4.5 h-4.5 text-[#8B0D18]" />
          <span className="text-[10.5px] font-extrabold mt-1 tabular-nums">
            ₹{cartTotal.toLocaleString('en-IN')}
          </span>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-2 w-4 h-4 rounded-full bg-[#8B0D18] text-white text-[9px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Add-to-Cart Toast with Chef Mascot */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-22 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#140E0E] text-white border-2 border-[#F5C518] pl-2 pr-5 py-1.5 rounded-full shadow-2xl inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-full bg-[#9E101D] border border-[#F5C518] flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="./images/ss-mascot-avatar.png"
                alt="SS Chef"
                className="w-8 h-8 object-contain"
              />
            </span>
            <Check className="w-4 h-4 text-[#F5C518] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
