import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, ChevronLeft, ChevronRight, Flame, ShieldCheck, MapPin, Award } from 'lucide-react';
import { HERO_SLIDES, BRAND_INFO } from '../data/brandData';

export default function HeroSection({ onNavigateCategory, onNavigateOutletFilter }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[index];

  const handleCta = (cta) => {
    if (cta.category) {
      onNavigateCategory(cta.category);
    } else if (cta.filter) {
      onNavigateOutletFilter(cta.filter);
    } else {
      const el = document.querySelector(cta.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-[#110B0B] text-white overflow-hidden">
      {/* Main Carousel Viewport — tailored height for mobile above-the-fold clarity */}
      <div className="relative min-h-[470px] sm:min-h-[560px] lg:min-h-[640px] flex items-center">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            {/* Warm velvet crimson + obsidian vignette */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#120A0A]/94 via-[#1A090B]/70 to-[#120A0A]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120A0A]/88 via-transparent to-[#8B0D18]/25" />
          </motion.div>
        </AnimatePresence>

        {/* Warm ambient crimson glow */}
        <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#B81422]/32 blur-[120px]" />

        {/* Slide Copy + Official Chef Mascot */}
        <div className="relative z-10 w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 w-full py-12 sm:py-16 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="lg:col-span-7 max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + '-copy'}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#9E101D]/95 border border-[#F5C518]/55 text-[#FDE047] text-[10px] sm:text-xs font-extrabold tracking-[0.15em] uppercase px-3.5 sm:px-4 py-1.5 rounded-full shadow-lg mb-5 backdrop-blur-xs">
                    <Flame className="w-3.5 h-3.5 fill-[#F5C518] text-[#F5C518] shrink-0" />
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="font-display text-[34px] sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
                    {slide.title}
                  </h1>

                  <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      onClick={() => handleCta(slide.ctaPrimary)}
                      className="btn-gold-metallic inline-flex items-center justify-center gap-2 font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      {slide.ctaPrimary.label}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleCta(slide.ctaSecondary)}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-[#9E101D] border border-white/30 hover:border-[#F5C518]/60 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full backdrop-blur-sm transition-all duration-200 cursor-pointer"
                    >
                      {slide.ctaSecondary.label}
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-200">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#FDE047] bg-black/55 border border-[#F5C518]/40 px-3.5 py-1.5 rounded-full">
                      {slide.highlight}
                    </span>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#F5C518] transition-colors bg-black/35 px-3.5 py-1.5 rounded-full border border-white/15"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F5C518]" />
                      Dial {BRAND_INFO.phone}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Official 3D Chef Mascot (Desktop Hero Ambassador) */}
            <div className="hidden lg:flex lg:col-span-5 justify-end items-end relative">
              <div className="relative flex flex-col items-center">
                {/* Warm saffron glow halo behind mascot */}
                <div className="absolute -inset-6 rounded-full bg-[#F5C518]/18 blur-[65px] pointer-events-none" />
                <div className="absolute bottom-6 w-56 h-8 rounded-full bg-black/55 blur-xl pointer-events-none" />

                {/* Floating speech bubble */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.45 }}
                  className="mb-1 self-start -ml-6 bg-[#FBF8F3] text-[#110B0B] border-2 border-[#F5C518] px-4 py-2 rounded-2xl rounded-bl-xs shadow-[0_12px_30px_rgba(0,0,0,0.4)] text-xs font-extrabold tracking-wide whitespace-nowrap"
                >
                  <span className="text-[#9E101D]">Piping Hot Dum</span> • Ready Now!
                </motion.div>

                <motion.img
                  src="./images/ss-mascot.png"
                  alt="SS Hyderabad Biryani Official Chef Mascot"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 h-[430px] xl:h-[510px] w-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
                  draggable="false"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows (Desktop/Tablet) */}
        <div className="hidden md:flex items-center gap-2 absolute right-6 lg:right-12 bottom-10 z-20">
          <button
            onClick={() => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="w-11 h-11 rounded-full bg-black/50 hover:bg-[#B81422] border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="w-11 h-11 rounded-full bg-black/50 hover:bg-[#B81422] border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Progress Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-36 lg:right-44 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === index ? 'w-8 bg-[#F5C518]' : 'w-2 bg-white/40 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Textured Royal Crimson Bottom Trust Bar */}
      <div className="bg-royal-red-texture border-t-2 border-[#F5C518]/80 relative z-10 shadow-inner">
        <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-4 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 text-white">
          {[
            { icon: Award, value: 'Since 1998', label: '28+ Years of Dum Mastery' },
            { icon: ShieldCheck, value: '100% Halal', label: 'Sharia Certified Quality' },
            { icon: MapPin, value: '30+ Outlets', label: 'Chennai & Tamil Nadu' },
            { icon: Phone, value: BRAND_INFO.phone, label: 'Open Daily 11 AM – 11 PM' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 border border-[#F5C518]/65 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5C518]" />
                </div>
                <div className="leading-tight min-w-0">
                  <div className="font-slab font-bold text-xs sm:text-base text-[#FDE047] truncate">{stat.value}</div>
                  <div className="text-[10.5px] sm:text-xs text-white/90 font-medium leading-snug">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
