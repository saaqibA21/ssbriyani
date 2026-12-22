import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Minus, FileDown, Flame, Leaf } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { BRAND_INFO } from '../data/brandData';

export default function MenuSection({
  activeCategory,
  setActiveCategory,
  cart,
  onAddToCart,
  onUpdateQty,
}) {
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (vegOnly && !item.isVeg) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeCategory, search, vegOnly]);

  const getQty = (id) => {
    const found = cart.find((c) => c.id === id);
    return found ? found.qty : 0;
  };

  return (
    <section id="menu" className="bg-linen-warm py-14 sm:py-24 relative border-t border-[#B81422]/10">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#B81422] bg-[#FDF2F2] border border-[#B81422]/15 px-4 py-1.5 rounded-full mb-3">
              Online Menu • Min. Order ₹{BRAND_INFO.minOrder.toLocaleString('en-IN')}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-neutral-900">
              Explore Our <span className="text-[#B81422]">Menu</span>
            </h2>
            <p className="mt-2 text-neutral-600 text-sm sm:text-base max-w-xl">
              Authentic Hyderabadi Dum Biryani, SS Halal Fried Chicken, sizzling starters, tandoori kebabs, Arabian grill, breads &amp; Indo-Chinese favorites.
            </p>
          </div>

          <a
            href={BRAND_INFO.pdfMenu}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:self-auto bg-white hover:bg-[#B81422] text-neutral-900 hover:text-white border-2 border-[#B81422] font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-all"
          >
            <FileDown className="w-4 h-4 text-[#B81422] group-hover:text-white" />
            Download PDF Menu
          </a>
        </div>

        {/* Search & Veg Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Chicken Biryani, Kola Urundai, Shawarma, HFC, Paneer..."
              className="w-full pl-11 pr-4 py-3 rounded-full border-2 border-neutral-200 focus:border-[#B81422] focus:outline-none text-sm font-medium bg-neutral-50/70 transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={() => setVegOnly(!vegOnly)}
            className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border-2 text-sm font-bold transition-all cursor-pointer shrink-0 ${
              vegOnly
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                : 'bg-white border-neutral-200 text-neutral-700 hover:border-emerald-500'
            }`}
          >
            <Leaf className="w-4 h-4" />
            Veg Only
          </button>
        </div>

        {/* Signature Red-Outlined Category Pills (snap-scrollable on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 mb-7 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {MENU_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-start px-4 py-2.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#9E101D] border-[#9E101D] text-[#FDE047] shadow-[0_6px_16px_rgba(139,13,24,0.28)]'
                    : 'bg-white border-[#B81422]/25 text-neutral-800 hover:border-[#B81422] hover:text-[#B81422]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-5">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {activeCategory !== 'all' &&
            ` in ${MENU_CATEGORIES.find((c) => c.id === activeCategory)?.label}`}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-[#B81422]/30 shadow-xs">
            <img
              src="./images/ss-mascot.png"
              alt="SS Chef"
              className="h-32 w-auto mx-auto object-contain mb-3 drop-shadow-md"
            />
            <p className="font-slab font-bold text-lg text-neutral-800">
              Chef couldn’t find that dish!
            </p>
            <p className="text-xs text-neutral-500 mt-1">Try another search or browse all categories.</p>
            <button
              onClick={() => {
                setSearch('');
                setVegOnly(false);
                setActiveCategory('all');
              }}
              className="mt-4 bg-[#9E101D] hover:bg-[#8B0D18] text-[#FDE047] text-sm font-bold px-5 py-2.5 rounded-full cursor-pointer shadow"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item) => {
              const qty = getQty(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl p-5 border border-neutral-200 hover:border-[#B81422]/50 hover:shadow-[0_12px_30px_rgba(237,27,36,0.09)] transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {/* Standard Indian Veg / Non-Veg Square Dot Symbol */}
                        <span
                          className={`w-4 h-4 rounded-[3px] border-2 flex items-center justify-center shrink-0 ${
                            item.isVeg ? 'border-emerald-600' : 'border-[#B81422]'
                          }`}
                          title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? 'bg-emerald-600' : 'bg-[#B81422]'
                            }`}
                          />
                        </span>
                        {item.popular && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-[#F5C518] text-[#111111] px-2 py-0.5 rounded-full">
                            <Flame className="w-3 h-3 text-[#B81422]" />
                            Bestseller
                          </span>
                        )}
                      </div>
                      <span className="font-slab font-extrabold text-lg text-[#B81422] tabular-nums shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-slab font-bold text-base text-neutral-900 leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-neutral-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Add / Quantity Stepper */}
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                      {MENU_CATEGORIES.find((c) => c.id === item.category)?.label}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() =>
                          onAddToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            isVeg: item.isVeg,
                            category:
                              MENU_CATEGORIES.find((c) => c.id === item.category)?.label || 'Menu',
                          })
                        }
                        className="inline-flex items-center gap-1 bg-[#FDF2F2] hover:bg-[#B81422] text-[#B81422] hover:text-white border border-[#B81422]/30 font-extrabold text-xs px-4 py-2 rounded-full transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 bg-[#B81422] text-white rounded-full px-1.5 py-1 shadow-sm">
                        <button
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-extrabold min-w-[18px] text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, qty + 1)}
                          className="w-6 h-6 rounded-full bg-[#F5C518] text-[#111111] flex items-center justify-center cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
