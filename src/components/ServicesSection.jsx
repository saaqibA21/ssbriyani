import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Wallet, ShoppingBag, Utensils, Sparkles } from 'lucide-react';
import { SERVICES_LIST } from '../data/brandData';

const ICONS = { Truck, Wallet, ShoppingBag, Utensils, Sparkles };

export default function ServicesSection() {
  return (
    <section className="bg-brick-light py-16 sm:py-20 border-t border-b border-[#B81422]/15/70">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#B81422] bg-white border border-[#B81422]/25 px-4 py-1.5 rounded-full mb-3">
            Serving Every Occasion
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#B81422]">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {SERVICES_LIST.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-white rounded-2xl p-5 sm:p-6 text-center shadow-[0_8px_24px_rgba(139,13,24,0.06)] border border-[#B81422]/15 hover:border-[#B81422]/50 hover:-translate-y-1 transition-all"
              >
                <div className="w-15 h-15 sm:w-16 sm:h-16 mx-auto rounded-full bg-royal-red-texture group-hover:bg-[#110B0B] border-[3px] border-[#F5C518] flex items-center justify-center text-white shadow-md transition-colors duration-300">
                  <Icon className="w-7 h-7 text-[#F5C518]" />
                </div>
                <h3 className="mt-4 font-slab font-bold text-sm sm:text-base text-neutral-900">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs text-neutral-500 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
