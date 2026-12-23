import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  MapPin,
  Calendar,
  Quote,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ArrowRight,
} from 'lucide-react';
import { FOUNDER_PROFILE, AWARD_FILTERS, AWARDS_LIST } from '../data/founderData';

export default function FounderPage({ onBackHome, onOpenMenu, onOpenBuckets }) {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleAwards = useMemo(() => {
    if (filter === 'all') return AWARDS_LIST;
    return AWARDS_LIST.filter((a) => a.type === filter);
  }, [filter]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % visibleAwards.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + visibleAwards.length) % visibleAwards.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleAwards.length]);

  const activeAward = lightboxIdx !== null ? visibleAwards[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      {/* 1. Royal Hyderabadi Arch & Obsidian Founder Hero */}
      <section className="bg-obsidian-texture text-white relative overflow-hidden border-b-4 border-[#F5C518]">
        {/* Layered cinematic warm crimson & gold ambient stage lighting */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_45%,rgba(184,20,34,0.38)_0%,transparent_52%),radial-gradient(ellipse_at_80%_20%,rgba(245,197,24,0.14)_0%,transparent_48%),linear-gradient(125deg,rgba(17,11,11,0.2)_0%,rgba(94,7,15,0.35)_55%,rgba(17,11,11,0.92)_100%)]" />
        {/* Delicate ornamental lattice overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(#F5C518 1px, transparent 1px), radial-gradient(#F5C518 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            backgroundPosition: '0 0, 18px 18px',
          }}
        />
        {/* Oversized whisper-subtle heritage year watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden xl:block absolute -right-6 -bottom-14 font-display font-extrabold text-[260px] leading-none tracking-tighter text-[#F5C518]/[0.045]"
        >
          1998
        </div>

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-6 pb-14 sm:pt-8 sm:pb-18 lg:py-16 relative z-10">
          {/* Top Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 lg:mb-10">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#FDE047] bg-white/8 hover:bg-[#9E101D] border border-[#F5C518]/35 px-4 py-2 rounded-full transition-colors cursor-pointer backdrop-blur-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <div className="hidden sm:inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-300">
              <span className="w-6 h-[1px] bg-[#F5C518]/60" />
              <span>Broadway, Chennai</span>
              <span className="text-[#F5C518]">→</span>
              <span>30+ Outlets</span>
              <span className="w-6 h-[1px] bg-[#F5C518]/60" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* Left: Royal Hyderabadi Arched Portrait Presentation */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
                {/* Warm radiant backlight halo behind the arch */}
                <div className="absolute -inset-6 rounded-t-full rounded-b-[40px] bg-gradient-to-b from-[#F5C518]/25 via-[#B81422]/40 to-transparent blur-2xl pointer-events-none" />

                {/* Offset architectural gold ghost arch echo */}
                <div className="hidden sm:block absolute -top-3.5 -right-3.5 bottom-6 left-6 rounded-t-full rounded-b-[32px] border border-[#F5C518]/35 pointer-events-none" />

                {/* Main double-bezel royal arch frame */}
                <div className="relative rounded-t-full rounded-b-[32px] p-2 bg-gradient-to-b from-[#FDE047] via-[#D9A406] to-[#8B0D18] shadow-[0_30px_70px_rgba(0,0,0,0.72)]">
                  <div className="relative overflow-hidden rounded-t-full rounded-b-[26px] bg-[#A50C17] ring-1 ring-inset ring-white/20">
                    <img
                      src={FOUNDER_PROFILE.portrait}
                      alt={FOUNDER_PROFILE.name}
                      className="w-full aspect-[4/5] object-cover object-top scale-[1.03]"
                    />
                    {/* Seamless bottom velvet vignette melting jacket edge into card */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#14090A] via-[#14090A]/45 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F5C518]/30 rounded-t-full rounded-b-[26px]" />

                    {/* Nameplate tucked seamlessly inside bottom vignette */}
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 bg-[#110B0B]/85 backdrop-blur-md border border-[#F5C518]/55 text-[#FDE047] text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full shadow-lg">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        Chairman &amp; MD
                      </span>
                      <span className="bg-[#9E101D]/90 backdrop-blur-md border border-white/25 text-white text-[10px] font-extrabold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full shadow-lg">
                        Est. 1998
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating side credential chip */}
                <div className="hidden sm:flex items-center gap-2 absolute -left-5 bottom-20 bg-[#180E0E]/95 backdrop-blur-md border border-[#F5C518]/60 rounded-2xl px-3.5 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.55)]">
                  <span className="w-8 h-8 rounded-full bg-[#F5C518] text-[#110B0B] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-extrabold text-[#FDE047]">Honoris Causa</div>
                    <div className="text-[10px] text-neutral-300 font-medium">PhD • Colombo</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Regal Editorial Typography, Quote, Stats & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 bg-[#9E101D]/90 border border-[#F5C518]/55 text-[#FDE047] text-[10.5px] sm:text-xs font-extrabold uppercase tracking-[0.22em] px-4 py-1.5 rounded-full shadow-lg mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FDE047]" />
                Founder &amp; Visionary • Since 1998
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[64px] font-extrabold leading-[1.04] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.5)]">
                {FOUNDER_PROFILE.name}
              </h1>

              {/* Delicate ornamental gold rule */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mt-4 mb-3">
                <span className="h-[2px] w-14 bg-gradient-to-r from-[#F5C518] to-[#F5C518]/20 rounded-full" />
                <span className="font-slab text-[#F5C518] text-sm sm:text-base font-semibold tracking-wide">
                  {FOUNDER_PROFILE.company}
                </span>
              </div>

              <p className="mt-4 text-neutral-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {FOUNDER_PROFILE.lead}
              </p>

              {/* Elevated Glassmorphic Blessing Quote */}
              <blockquote className="mt-7 relative bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent border border-white/10 border-l-4 border-l-[#F5C518] rounded-2xl p-5 sm:p-6 max-w-2xl mx-auto lg:mx-0 backdrop-blur-sm shadow-lg text-left">
                <Quote className="w-6 h-6 text-[#F5C518]/80 mb-2" />
                <p className="font-display italic text-white text-base sm:text-[19px] leading-relaxed">
                  {FOUNDER_PROFILE.blessing}
                </p>
                <div className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C518]/85">
                  — {FOUNDER_PROFILE.name}
                </div>
              </blockquote>

              {/* Refined 4-Column Stat Tiles with Top Gold Bar */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto lg:mx-0">
                {FOUNDER_PROFILE.stats.map((s) => (
                  <div
                    key={s.label}
                    className="group relative overflow-hidden bg-white/[0.05] hover:bg-white/[0.09] border border-white/12 hover:border-[#F5C518]/50 rounded-2xl p-4 backdrop-blur-xs transition-all text-left"
                  >
                    <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C518] to-transparent opacity-70 group-hover:opacity-100" />
                    <div className="font-slab text-2xl sm:text-3xl font-extrabold text-[#FDE047] tabular-nums">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-neutral-300 mt-1 font-medium leading-snug">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hero Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#awards"
                  className="btn-gold-metallic inline-flex items-center gap-2 font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full transition-transform hover:-translate-y-0.5"
                >
                  <Award className="w-4.5 h-4.5" />
                  View 13 Awards &amp; Honors
                </a>
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-[#9E101D] border border-white/25 hover:border-[#F5C518]/60 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  Explore Menu
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. The Inspiring Journey (Warm Parchment Brick Texture) */}
      <section className="bg-brick-light py-16 sm:py-22 border-b border-[#B81422]/10">
        <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 heritage-frame bg-white rounded-3xl p-7 sm:p-10 shadow-[0_16px_44px_rgba(139,13,24,0.08)] border border-[#B81422]/15">
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#B81422] bg-[#FDF2F2] px-4 py-1.5 rounded-full mb-4">
                The Secret Behind The Taste
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#9E101D] leading-tight">
                A Legacy Built on Honesty, Hard Work &amp; Mother’s Recipe
              </h2>
              <div className="mt-5 space-y-4 text-neutral-700 text-sm sm:text-base leading-relaxed">
                {FOUNDER_PROFILE.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOUNDER_PROFILE.journeyChapters.map((chapter, i) => (
                <motion.div
                  key={chapter.year}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="bg-white rounded-2xl p-6 border border-[#B81422]/15 shadow-sm hover:shadow-lg hover:border-[#B81422]/45 transition-all"
                >
                  <span className="inline-block font-slab font-extrabold text-xs tracking-widest uppercase bg-[#F5C518] text-[#110B0B] px-3 py-1 rounded-full">
                    {chapter.year}
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-bold text-neutral-900">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {chapter.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Authentic Awards & Achievements Gallery (Royal Crimson Damask Texture) */}
      <section id="awards" className="bg-crimson-pattern texture-grain py-16 sm:py-24 relative overflow-hidden">
        <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 bg-black/30 border border-[#F5C518]/55 text-[#FDE047] text-xs font-extrabold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full mb-3">
                <Award className="w-3.5 h-3.5" />
                National &amp; International Recognition
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                Awards &amp; Achievements
              </h2>
              <p className="mt-2 text-white/90 text-sm sm:text-base max-w-2xl">
                Official trophies, plaques, convocation photos, and certificates presented to Dr. S. Abdul Samad across New Delhi, Bangkok, Colombo, and Tashkent. Click any honor to inspect it fullscreen.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
              {AWARD_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 transition-all whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'btn-gold-metallic border-[#FDE047]'
                      : 'bg-black/25 border-white/25 text-white hover:border-[#F5C518] hover:text-[#FDE047]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleAwards.map((award, i) => (
              <motion.button
                key={award.id}
                type="button"
                onClick={() => setLightboxIdx(i)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.25) }}
                className="group text-left bg-white rounded-2xl p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.25)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-neutral-900">
                  <img
                    src={award.image}
                    alt={award.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-[#F5C518] text-[#110B0B] text-[10.5px] font-extrabold px-2.5 py-1 rounded-full shadow inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {award.year}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/65 text-[#FDE047] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-slab font-bold text-sm sm:text-[15px] text-neutral-900 group-hover:text-[#9E101D] transition-colors leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-[11.5px] text-neutral-500 mt-1 line-clamp-2">
                      {award.issuer}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] font-bold text-[#9E101D]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {award.location}
                    </span>
                    <span className="uppercase text-[10px] tracking-wider bg-[#FDF2F2] px-2 py-0.5 rounded-full shrink-0">
                      {award.type}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing Mascot Invitation CTA */}
      <section className="bg-obsidian-texture text-white py-14 sm:py-18">
        <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <img
              src="./images/ss-mascot.png"
              alt="SS Chef Mascot"
              className="h-36 sm:h-40 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] shrink-0"
            />
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5C518]">
                Taste The Legacy Today
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-1">
                Ready to Enjoy Chennai’s Favorite Biryani?
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base mt-2 max-w-xl">
                Order a steaming SS Bucket Biryani® for the family or explore our complete 14-category online menu.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenBuckets}
              className="btn-gold-metallic inline-flex items-center gap-2 font-extrabold text-sm px-6 py-3.5 rounded-full cursor-pointer"
            >
              Build a Bucket
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenMenu}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-[#9E101D] border border-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors cursor-pointer"
            >
              Explore Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen Award Lightbox Modal */}
      <AnimatePresence>
        {activeAward && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIdx(null)}
              className="absolute inset-0 bg-black/88 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-4xl bg-[#161010] border-2 border-[#F5C518]/70 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#B81422] border border-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={activeAward.image}
                  alt={activeAward.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
                {visibleAwards.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + visibleAwards.length) % visibleAwards.length)
                      }
                      aria-label="Previous award"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-[#9E101D] border border-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % visibleAwards.length)}
                      aria-label="Next award"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-[#9E101D] border border-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#F5C518] text-[#110B0B] text-xs font-extrabold px-3 py-0.5 rounded-full">
                    {activeAward.year}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FDE047]">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeAward.location}
                  </span>
                  <span className="text-xs text-neutral-400">
                    • {activeAward.issuer}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {activeAward.title}
                </h3>
                <p className="text-sm text-neutral-300 mt-1.5 leading-relaxed">
                  {activeAward.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
