import React from 'react';
import { Phone, CalendarHeart, CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

export default function CateringSection({ onOpenCatering }) {
  return (
    <section id="catering" className="relative bg-[#110B0B] text-white overflow-hidden">
      {/* Full-Bleed Wedding Catering Backdrop */}
      <div className="absolute inset-0">
        <img
          src="./images/wedding-catering.jpg"
          alt="SS Wedding Caterers royal banquet setup"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#110B0B] via-[#110B0B]/88 to-[#5E070F]/45" />
      </div>

      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-20 sm:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 bg-[#F5C518] text-[#111111] text-xs font-extrabold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full shadow-lg mb-5">
            <CalendarHeart className="w-4 h-4 text-[#B81422]" />
            SS Wedding Caterers • 25+ Years of Expertise
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
            Grand Weddings &amp;{' '}
            <span className="text-[#F5C518]">Royal Feasts</span>
          </h2>
          <p className="mt-4 text-neutral-200 text-base sm:text-lg leading-relaxed">
            Turn weddings, receptions, corporate events, and family celebrations into unforgettable culinary memories with our live dum handi counters, authentic South Indian feasts, and non-veg buffet spreads.
          </p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-neutral-100">
            {[
              'Live Hyderabadi Dum Counters',
              'Authentic Bread Halwa & Desserts',
              'Traditional Veg & Non-Veg Buffets',
              'Corporate & Bulk Bucket Orders',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F5C518] shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenCatering}
              className="inline-flex items-center gap-2 bg-[#B81422] hover:bg-[#F5C518] text-white hover:text-[#111111] font-extrabold text-sm sm:text-base px-8 py-4 rounded-full shadow-[0_10px_28px_rgba(237,27,36,0.45)] transition-all cursor-pointer"
            >
              Request Catering Quote
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-[#F5C518]/60 text-[#F5C518] font-bold text-sm sm:text-base px-6 py-4 rounded-full backdrop-blur-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              {BRAND_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
