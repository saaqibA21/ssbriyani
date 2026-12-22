import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

export default function CateringModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    guests: '250',
    eventType: 'Wedding / Reception',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#F5C518]"
          >
            <div className="bg-royal-red-texture text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#F5C518]">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#FBF8F3] border-2 border-[#F5C518] flex items-center justify-center overflow-hidden shrink-0 shadow">
                  <img
                    src="./images/ss-mascot-avatar.png"
                    alt="SS Chef"
                    className="w-11 h-11 object-contain"
                  />
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl leading-tight">SS Wedding Caterers</h3>
                  <p className="text-xs text-[#F5C518] font-semibold">25+ Years of Feast Excellence</p>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <img
                  src="./images/ss-mascot.png"
                  alt="SS Chef celebrating"
                  className="h-36 w-auto mx-auto object-contain mb-3 drop-shadow-md"
                />
                <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Submitted
                </div>
                <h4 className="font-display text-2xl font-bold text-neutral-900">
                  Inquiry Received!
                </h4>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  Thank you, <strong>{form.name}</strong>! Our catering team will reach out to{' '}
                  <strong>{form.phone}</strong> shortly regarding your{' '}
                  <strong>{form.eventType}</strong> for {form.guests} guests.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={resetAndClose}
                    className="bg-[#B81422] text-[#F5C518] font-extrabold text-sm px-6 py-3 rounded-full cursor-pointer"
                  >
                    Done
                  </button>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 border-2 border-[#B81422] text-[#B81422] font-bold text-sm px-5 py-3 rounded-full"
                  >
                    <Phone className="w-4 h-4" />
                    Call Desk
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#B81422] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98400 XXXXX"
                      className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#B81422] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Event Date *</label>
                    <input
                      required
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#B81422] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Expected Guests</label>
                    <input
                      type="number"
                      min="25"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#B81422] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">Occasion Type</label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#B81422] focus:outline-none"
                  >
                    <option>Wedding / Reception</option>
                    <option>Engagement / Family Function</option>
                    <option>Corporate Lunch / Event</option>
                    <option>Birthday / Private Party</option>
                    <option>Bulk Bucket Biryani Order</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">Menu &amp; Venue Notes</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Area/Venue in Chennai, preferred Mutton/Chicken/Veg counters..."
                    className="w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#B81422] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#B81422] hover:bg-[#111111] text-[#F5C518] font-extrabold text-sm py-3.5 rounded-full shadow-lg transition-colors cursor-pointer"
                >
                  Request Custom Catering Proposal
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
