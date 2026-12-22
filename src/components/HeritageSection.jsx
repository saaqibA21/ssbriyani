import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { BRAND_INFO, HERITAGE_MILESTONES } from '../data/brandData';

export default function HeritageSection({ onOpenFounder }) {
  return (
    <section id="about" className="bg-brick-light py-16 sm:py-24 relative overflow-hidden">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Flanked Heritage Card — Direct modernization of the classic #infoUs section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Flank: Chicken Dum Biryani Medallion */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex lg:col-span-3 flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-full border-2 border-dashed border-[#B81422]/40 animate-[spin_40s_linear_infinite]" />
              <img
                src="./images/chicken-biryani.jpg"
                alt="Chicken Dum Biryani"
                className="w-56 h-56 xl:w-68 xl:h-68 rounded-full object-cover border-4 border-white shadow-[0_20px_45px_rgba(185,13,21,0.22)]"
              />
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#B81422] text-[#F5C518] text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                Chicken Dum • ₹280
              </span>
            </div>
          </motion.div>

          {/* Center: Iconic Corner-Bracket Welcome Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 heritage-frame bg-white rounded-2xl p-8 sm:p-11 shadow-[0_18px_50px_rgba(0,0,0,0.08)] border border-[#B81422]/15 text-center"
          >
            {/* Friendly Chef Mascot Greeting on Mobile & Tablet */}
            <div className="flex lg:hidden justify-center -mt-3 mb-3">
              <img
                src="./images/ss-mascot.png"
                alt="SS Hyderabad Biryani Official Chef Mascot"
                className="h-36 w-auto object-contain drop-shadow-[0_14px_22px_rgba(139,13,24,0.22)] select-none"
                draggable="false"
              />
            </div>

            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#B81422] bg-[#FDF2F2] px-4 py-1.5 rounded-full mb-4">
              Our Heritage • Since {BRAND_INFO.since}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#B81422] leading-tight">
              Welcome to SS Hyderabad Biryani
            </h2>
            <div className="flex items-center justify-center gap-2 my-4">
              <span className="h-[2px] w-10 bg-[#B81422]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-[#D9A406]" />
              <span className="h-[2px] w-10 bg-[#B81422]" />
            </div>
            <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
              We are one of South India’s most loved biryani brands, built on a unique signature style and uncompromising taste. Founded by Chairman{' '}
              <strong className="text-neutral-900">{BRAND_INFO.founder}</strong>, our journey began at a humble roadside stall in{' '}
              <strong className="text-neutral-900">Broadway, Chennai</strong> using his mother’s treasured secret spice recipe — before opening our very first 8-seater eatery in Perambur in 1998.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-[#8B0D18] font-slab italic font-semibold text-sm sm:text-base">
              <Quote className="w-4 h-4 text-[#D9A406] fill-[#D9A406]" />
              “{BRAND_INFO.tagline}”
            </div>

            {onOpenFounder && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenFounder}
                  className="btn-gold-metallic inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold px-6 py-2.5 rounded-full transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Meet Founder &amp; Awards →
                </button>
              </div>
            )}

            {/* Mobile Medallion Preview */}
            <div className="grid grid-cols-2 gap-4 mt-8 lg:hidden">
              <div className="text-center">
                <img
                  src="./images/chicken-biryani.jpg"
                  alt="Chicken Dum Biryani"
                  className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-white shadow-md"
                />
                <span className="mt-2 inline-block text-xs font-extrabold text-[#B81422]">Chicken Dum</span>
              </div>
              <div className="text-center">
                <img
                  src="./images/mutton-biryani.jpg"
                  alt="Mutton Dum Biryani"
                  className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-white shadow-md"
                />
                <span className="mt-2 inline-block text-xs font-extrabold text-[#B81422]">Mutton Dum</span>
              </div>
            </div>
          </motion.div>

          {/* Right Flank: Mutton Dum Biryani Medallion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex lg:col-span-3 flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-full border-2 border-dashed border-[#D9A406]/70 animate-[spin_45s_linear_infinite_reverse]" />
              <img
                src="./images/mutton-biryani.jpg"
                alt="Mutton Dum Biryani"
                className="w-56 h-56 xl:w-68 xl:h-68 rounded-full object-cover border-4 border-white shadow-[0_20px_45px_rgba(185,13,21,0.22)]"
              />
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#111111] text-[#F5C518] text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                Mutton Dum • ₹380
              </span>
            </div>
          </motion.div>
        </div>

        {/* Clean 4-Milestone Heritage Timeline */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HERITAGE_MILESTONES.map((step, i) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-sm hover:shadow-lg hover:border-[#B81422]/40 transition-all group"
            >
              <span className="inline-block font-slab font-extrabold text-xs tracking-widest uppercase bg-[#F5C518] text-[#111111] px-3 py-1 rounded-full">
                {step.year}
              </span>
              <h3 className="mt-3.5 font-display text-xl font-bold text-neutral-900 group-hover:text-[#B81422] transition-colors">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
