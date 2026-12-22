import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { BRANCHES } from '../data/branchesData';

export default function CartDrawer({
  open,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [fulfillment, setFulfillment] = useState('delivery');
  const [outlet, setOutlet] = useState(BRANCHES[0].name);
  const [note, setNote] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const minOrder = BRAND_INFO.minOrder;
  const remaining = Math.max(0, minOrder - subtotal);
  const progress = Math.min(100, (subtotal / minOrder) * 100);
  const qualifies = fulfillment === 'pickup' || subtotal >= minOrder;

  const handleWhatsAppOrder = () => {
    const lines = cart.map(
      (i) => `• ${i.name} × ${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`
    );
    const msg = [
      `Hello SS Hyderabad Biryani! I would like to place an order:`,
      `Mode: ${fulfillment === 'delivery' ? 'Home Delivery' : 'Express Pickup'}`,
      `Preferred Outlet: ${outlet}`,
      ``,
      ...lines,
      ``,
      `Estimated Total: ₹${subtotal.toLocaleString('en-IN')}`,
      note ? `Note: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs z-[60]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header with Official Chef Mascot Avatar */}
            <div className="bg-royal-red-texture text-white px-5 py-3.5 flex items-center justify-between border-b-4 border-[#F5C518]">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#FBF8F3] border-2 border-[#F5C518] flex items-center justify-center overflow-hidden shadow-md shrink-0">
                  <img
                    src="./images/ss-mascot-avatar.png"
                    alt="SS Chef"
                    className="w-11 h-11 object-contain"
                  />
                </span>
                <div>
                  <h2 className="font-display font-bold text-lg leading-tight">Your Feast Order</h2>
                  <p className="text-[11px] text-[#F5C518] font-semibold">
                    {(() => {
                      const totalItems = cart.reduce((s, i) => s + i.qty, 0);
                      return `${totalItems} ${totalItems === 1 ? 'item' : 'items'} selected`;
                    })()}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Min Order Progress Bar */}
            {fulfillment === 'delivery' && (
              <div className="bg-[#FAF7F2] px-5 py-3 border-b border-neutral-200">
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  {remaining > 0 ? (
                    <span className="text-neutral-700">
                      Add <strong className="text-[#B81422]">₹{remaining.toLocaleString('en-IN')}</strong> more for online delivery
                    </span>
                  ) : (
                    <span className="text-emerald-700 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Minimum order value reached!
                    </span>
                  )}
                  <span className="text-neutral-500">Min ₹{minOrder.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      remaining === 0 ? 'bg-emerald-500' : 'bg-[#B81422]'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-10">
                  <img
                    src="./images/ss-mascot.png"
                    alt="SS Chef Mascot"
                    className="h-44 w-auto mx-auto object-contain mb-3 drop-shadow-[0_14px_24px_rgba(139,13,24,0.22)]"
                  />
                  <h3 className="font-slab font-bold text-lg text-neutral-900">Your cart is empty</h3>
                  <p className="text-sm text-neutral-500 mt-1 max-w-xs mx-auto">
                    Add a signature SS Bucket Biryani® or pick dishes from our full menu to get started.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-5 bg-[#9E101D] hover:bg-[#8B0D18] text-[#FDE047] font-extrabold text-sm px-6 py-2.5 rounded-full cursor-pointer shadow-md"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 bg-neutral-100 p-1 rounded-full">
                    {[
                      { id: 'delivery', label: 'Home Delivery' },
                      { id: 'pickup', label: 'Express Pickup' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setFulfillment(opt.id)}
                        className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                          fulfillment === opt.id
                            ? 'bg-[#B81422] text-white shadow'
                            : 'text-neutral-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Items */}
                  <div className="divide-y divide-neutral-100">
                    {cart.map((item) => (
                      <div key={item.id} className="py-3.5 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-3.5 h-3.5 rounded-[2px] border flex items-center justify-center shrink-0 ${
                                item.isVeg ? 'border-emerald-600' : 'border-[#B81422]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  item.isVeg ? 'bg-emerald-600' : 'bg-[#B81422]'
                                }`}
                              />
                            </span>
                            <h4 className="font-slab font-bold text-sm text-neutral-900 leading-snug">
                              {item.name}
                            </h4>
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-0.5">{item.category}</p>
                          <div className="text-sm font-extrabold text-[#B81422] mt-1 tabular-nums">
                            ₹{(item.price * item.qty).toLocaleString('en-IN')}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="inline-flex items-center gap-1.5 bg-neutral-100 rounded-full p-1">
                            <button
                              onClick={() => onUpdateQty(item.id, item.qty - 1)}
                              className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center hover:bg-[#FDF2F2] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-extrabold min-w-[18px] text-center tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.id, item.qty + 1)}
                              className="w-6 h-6 rounded-full bg-[#B81422] text-white flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemove(item.id)}
                            className="text-neutral-400 hover:text-[#B81422] text-[11px] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Branch Selector + Note */}
                  <div className="pt-2 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        Preferred Outlet
                      </label>
                      <select
                        value={outlet}
                        onChange={(e) => setOutlet(e.target.value)}
                        className="w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm font-medium bg-white focus:border-[#B81422] focus:outline-none"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} ({b.region})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        Cooking / Delivery Note (optional)
                      </label>
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Extra raitha, less spicy, delivery landmark..."
                        className="w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm focus:border-[#B81422] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-neutral-200 bg-[#FAF7F2] px-5 py-4 space-y-3">
                {/* Charming Chef Freshness Strip */}
                <div className="flex items-center gap-2.5 bg-white border border-[#B81422]/15 rounded-2xl px-3 py-2 shadow-xs">
                  <img
                    src="./images/ss-mascot-avatar.png"
                    alt="SS Chef Guarantee"
                    className="w-9 h-9 rounded-full bg-[#FDF2F2] border border-[#F5C518] object-contain shrink-0"
                  />
                  <p className="text-[11.5px] leading-snug text-neutral-700 font-medium">
                    <strong className="text-[#9E101D]">Chef’s Promise:</strong> Sealed piping hot &amp; freshly prepared upon order confirmation!
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-600">Estimated Total</span>
                  <span className="font-slab text-2xl font-extrabold text-[#B81422] tabular-nums">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={handleWhatsAppOrder}
                  disabled={!qualifies}
                  className={`w-full inline-flex items-center justify-center gap-2 font-extrabold text-sm py-3.5 rounded-full shadow-lg transition-all cursor-pointer ${
                    qualifies
                      ? 'bg-[#25D366] hover:bg-[#1FB857] text-white'
                      : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                  }`}
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  Send Order via WhatsApp
                </button>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-1 font-bold text-[#B81422] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call {BRAND_INFO.phone}
                  </a>
                  <button
                    onClick={onClearCart}
                    className="text-neutral-500 hover:text-neutral-900 font-semibold cursor-pointer"
                  >
                    Clear cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
