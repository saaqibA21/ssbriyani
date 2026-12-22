import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPECIALITY_CARDS } from '../data/brandData';

export default function SpecialityGrid({ onNavigateCategory }) {
  const handleCardClick = (card) => {
    if (card.category) {
      onNavigateCategory(card.category);
    } else {
      const el = document.querySelector(card.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="speciality" className="bg-crimson-pattern texture-grain py-14 sm:py-24 relative overflow-hidden">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
        {/* Section Title — Iconic White & Gold on Signature Red */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 bg-black/30 border border-[#F5C518]/55 text-[#FDE047] text-xs font-extrabold uppercase tracking-[0.22em] pl-1.5 pr-4 py-1 rounded-full mb-4 shadow">
            <img
              src="./images/ss-mascot-avatar.png"
              alt="SS Chef"
              className="w-6 h-6 rounded-full bg-[#FBF8F3] object-contain border border-[#F5C518]"
            />
            Signature Feasts
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white drop-shadow-md">
            Our Speciality
          </h2>
          <p className="mt-3 text-white/90 text-sm sm:text-base font-medium">
            From aromatic saffron Dum Biryani buckets to sizzling Mutton Kola Urundai and crunchy SS Halal Fried Chicken — every dish is crafted to share.
          </p>
        </div>

        {/* Modernized 4×2 White-Framed Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPECIALITY_CARDS.map((card, i) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group text-left bg-white rounded-2xl p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.22)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-neutral-900">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-[#F5C518] text-[#111111] text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow">
                  {card.tag}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="px-2 pt-3 pb-1.5 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-slab font-bold text-base text-neutral-900 group-hover:text-[#B81422] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">{card.subtitle}</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#FDF2F2] text-[#B81422] group-hover:bg-[#B81422] group-hover:text-[#F5C518] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
