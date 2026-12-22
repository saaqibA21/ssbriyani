import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Users, ShoppingBag, Sparkles } from 'lucide-react';
import { BUCKET_OPTIONS } from '../data/menuData';

export default function BucketConfigurator({ onAddToCart }) {
  const [selectedType, setSelectedType] = useState('chicken');
  const [selectedSize, setSelectedSize] = useState('super');
  const [justAdded, setJustAdded] = useState(false);

  const bucket = BUCKET_OPTIONS.find((b) => b.id === selectedType);
  const pack = bucket.packs[selectedSize];

  const handleAdd = () => {
    onAddToCart({
      id: pack.id,
      name: pack.name,
      price: pack.price,
      isVeg: bucket.isVeg,
      category: 'SS Bucket Biryani®',
      image: bucket.image,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section id="buckets" className="bg-obsidian-texture text-white py-16 sm:py-24 relative overflow-hidden">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-[#9E101D] border border-[#F5C518]/50 text-[#FDE047] text-xs font-extrabold uppercase tracking-[0.2em] pl-1.5 pr-4 py-1 rounded-full mb-4 shadow">
              <img
                src="./images/ss-mascot-avatar.png"
                alt="SS Chef"
                className="w-6 h-6 rounded-full bg-[#FBF8F3] object-contain border border-[#F5C518]"
              />
              <Sparkles className="w-3.5 h-3.5" />
              Chef’s Feast Builder
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              Configure Your{' '}
              <span className="text-[#F5C518]">SS Bucket Biryani®</span>
            </h2>
            <p className="mt-3 text-neutral-300 text-sm sm:text-base">
              Pick your favorite variety and pack size. Every bucket arrives piping hot with our signature Special Bread Halwa, Brinjal Curry, Onion Raitha, and serving essentials.
            </p>
          </div>

          {/* Type Selector Tabs */}
          <div className="inline-flex bg-white/10 p-1.5 rounded-full border border-[#F5C518]/25 self-start lg:self-auto w-full sm:w-auto justify-between sm:justify-start">
            {BUCKET_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedType(opt.id)}
                className={`flex-1 sm:flex-none justify-center px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                  selectedType === opt.id
                    ? 'btn-gold-metallic shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full border ${
                    opt.isVeg
                      ? 'bg-emerald-500 border-emerald-700'
                      : 'bg-[#B81422] border-red-900'
                  }`}
                />
                {opt.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Split Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#181212] border border-white/12 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl">
          {/* Left: High-Res Bucket Photo */}
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={bucket.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] border-2 border-[#F5C518]/40 shadow-[0_20px_50px_rgba(237,27,36,0.3)]"
              >
                <img
                  src={bucket.image}
                  alt={bucket.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-[#B81422] text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                    {pack.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="text-[#F5C518] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Ideal for {pack.serves}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                      {bucket.name}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Size Toggle + Included Checklist + Price CTA */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              {bucket.description}
            </p>

            {/* Pack Size Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
              {[
                { key: 'super', label: 'Super Pack', serves: '4–5 Persons', price: bucket.packs.super.price },
                { key: 'standard', label: 'Standard Pack', serves: '8–9 Persons', price: bucket.packs.standard.price },
              ].map((s) => {
                const active = selectedSize === s.key;
                return (
                  <button
                    key={s.key}
                    onClick={() => setSelectedSize(s.key)}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#B81422]/20 border-[#F5C518] shadow-[0_0_24px_rgba(254,241,2,0.18)]'
                        : 'bg-white/5 border-white/15 hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-slab font-bold text-white text-base">{s.label}</span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          active ? 'border-[#F5C518] bg-[#F5C518]' : 'border-white/40'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 text-[#111111] stroke-[3]" />}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-300 mt-1 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#F5C518]" />
                      {s.serves}
                    </div>
                    <div className="mt-2 font-extrabold text-xl text-[#F5C518] tabular-nums">
                      ₹{s.price.toLocaleString('en-IN')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Included Breakdown */}
            <div className="mt-6 bg-black/40 border border-white/10 rounded-2xl p-5">
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5C518] mb-3">
                What’s Inside This Bucket
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {pack.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-200">
                    <Check className="w-4 h-4 text-[#F5C518] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Row */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-neutral-400 uppercase font-bold tracking-wider">Total Pack Price</div>
                <div className="font-slab text-3xl sm:text-4xl font-extrabold text-[#F5C518] tabular-nums">
                  ₹{pack.price.toLocaleString('en-IN')}
                </div>
              </div>

              <button
                onClick={handleAdd}
                className={`inline-flex items-center gap-2.5 font-extrabold text-sm sm:text-base px-8 py-4 rounded-full shadow-xl transition-all duration-200 cursor-pointer ${
                  justAdded
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#B81422] hover:bg-[#F5C518] text-white hover:text-[#111111]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Order!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    Add Bucket to Order
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
