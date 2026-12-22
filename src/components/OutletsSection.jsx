import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Search, Copy, Check, Flame, Sparkles } from 'lucide-react';
import { BRANCHES } from '../data/branchesData';

const FILTERS = [
  { id: 'all', label: 'All Outlets (30)' },
  { id: 'bucket', label: 'SS Bucket Biryani' },
  { id: 'hfc', label: 'HFC Available' },
  { id: 'chennai', label: 'Chennai City' },
  { id: 'outside', label: 'Outside Chennai' },
];

export default function OutletsSection({ activeFilter, setActiveFilter }) {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      if (activeFilter === 'bucket' && !b.bucket) return false;
      if (activeFilter === 'hfc' && !b.hfc) return false;
      if (activeFilter === 'chennai' && b.region !== 'Chennai') return false;
      if (activeFilter === 'outside' && b.region !== 'Outside Chennai') return false;
      if (q && !b.name.toLowerCase().includes(q) && !b.address.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeFilter, query]);

  const copyAddress = (branch) => {
    navigator.clipboard?.writeText(`${branch.name} — ${branch.address}`).catch(() => {});
    setCopiedId(branch.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section id="outlets" className="bg-brick-light py-16 sm:py-24">
      <div className="w-full max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.22em] text-[#B81422] bg-white border border-[#B81422]/25 px-4 py-1.5 rounded-full mb-3">
            Find Us Near You
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-neutral-900">
            Our <span className="text-[#B81422]">30 Outlets</span>
          </h2>
          <p className="mt-3 text-neutral-600 text-sm sm:text-base">
            Across Chennai city, suburbs, Tiruvallur, Sriperumbudur, Ponneri, and Coimbatore. Open every day from 11:00 AM to 11:00 PM.
          </p>
        </div>

        {/* Search + Filter Controls */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-8">
          <div className="relative w-full lg:max-w-md">
            <Search className="w-4.5 h-4.5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, street, or pincode (e.g. Porur, 600042)..."
              className="w-full pl-11 pr-4 py-3 rounded-full border-2 border-neutral-200 bg-white focus:border-[#B81422] focus:outline-none text-sm font-medium shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`snap-start px-4 py-2.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#9E101D] border-[#9E101D] text-[#FDE047] shadow-md'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:border-[#B81422] hover:text-[#B81422]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Branch Cards Grid */}
        {filteredBranches.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-3xl border border-dashed border-neutral-300">
            <p className="font-slab font-bold text-neutral-700">No outlets found matching “{query}”.</p>
            <button
              onClick={() => {
                setQuery('');
                setActiveFilter('all');
              }}
              className="mt-3 bg-[#B81422] text-white text-xs font-bold px-5 py-2.5 rounded-full cursor-pointer"
            >
              Show All 30 Outlets
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredBranches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-2xl p-5 border border-neutral-200/90 hover:border-[#B81422]/50 shadow-sm hover:shadow-[0_12px_30px_rgba(237,27,36,0.1)] transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-[#FDF2F2] text-[#B81422] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="font-slab font-bold text-base text-neutral-900 leading-tight">
                          {branch.name}
                        </h3>
                        <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                          {branch.region}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => copyAddress(branch)}
                      title="Copy address"
                      className="p-2 rounded-full bg-neutral-100 hover:bg-[#F5C518] text-neutral-600 hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedId === branch.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-neutral-900 text-[#F5C518] px-2.5 py-0.5 rounded-full">
                      {branch.tag}
                    </span>
                    {branch.bucket && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-[#B81422] text-white px-2.5 py-0.5 rounded-full">
                        <Sparkles className="w-2.5 h-2.5" />
                        Bucket
                      </span>
                    )}
                    {branch.hfc && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-[#F5C518] text-[#111111] px-2.5 py-0.5 rounded-full">
                        <Flame className="w-2.5 h-2.5 text-[#B81422]" />
                        HFC
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    {branch.address}
                  </p>
                </div>

                {/* Click-to-call numbers */}
                <div className="pt-3 border-t border-neutral-100 flex flex-wrap gap-2">
                  {branch.phones.slice(0, 2).map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B81422] bg-[#FDF2F2] hover:bg-[#B81422] hover:text-white px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
