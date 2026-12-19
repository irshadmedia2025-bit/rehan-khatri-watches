import React from 'react';
import { Search, Sparkles, ShieldCheck, MapPin } from 'lucide-react';

interface HeroBannerProps {
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: 'all' | 'available' | 'sold';
  onStatusFilterChange: (status: 'all' | 'available' | 'sold') => void;
  brands: string[];
  totalAvailableCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  brands,
  totalAvailableCount,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#d4af37]/20 bg-gradient-to-b from-[#040814] via-[#070d1e] to-[#0b142c]">
      {/* Decorative luxury gold ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-[#d4af37]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Quiet gold luxury kicker */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#070d1e]/90 border border-[#d4af37]/30 text-xs text-[#faebb5] mb-5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="font-medium tracking-wide">Burhani Center, M.A. Jinnah Road, Karachi · VIP Private Showroom</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-100 max-w-3xl mx-auto leading-[1.15] text-balance">
          Rare Swiss Luxury,{' '}
          <span className="text-gold-gradient">
            Preserved in Karachi
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Curating the world’s most coveted horological icons in 18k gold and prestige complications. 
          Instant orders and private viewings arranged directly via WhatsApp.
        </p>

        {/* Karachi Trust Markers (Clean unboxed inline text) */}
        <div className="mt-5 flex items-center justify-center flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span>100% Guaranteed Authenticity</span>
          </div>
          <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#d4af37]" />
            <span>Same-Day Insured Delivery in Karachi</span>
          </div>
          <span aria-hidden="true" className="text-slate-600 hidden sm:inline">·</span>
          <div className="text-[#f3e5ab] font-mono">
            {totalAvailableCount} Timepieces Available
          </div>
        </div>

        {/* Search & Filter Control Bar */}
        <div className="mt-8 sm:mt-10 max-w-2xl mx-auto">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by watch name, reference (e.g. 228238), or dial..."
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#070d1e]/90 border border-[#d4af37]/30 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-slate-100 placeholder-slate-500 text-sm outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white px-1.5 py-0.5 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Brand Horizontal Filter Bar (Interactive Button controls) */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 px-1">
            <button
              onClick={() => onSelectBrand('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedBrand === 'all'
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] font-semibold shadow-sm'
                  : 'bg-[#070d1e] border border-slate-800 text-slate-300 hover:text-[#faebb5] hover:border-[#d4af37]/40'
              }`}
            >
              All Brands
            </button>
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => onSelectBrand(b)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedBrand === b
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#b89122] text-[#070d1e] font-semibold shadow-sm'
                    : 'bg-[#070d1e] border border-slate-800 text-slate-300 hover:text-[#faebb5] hover:border-[#d4af37]/40'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          {/* Status Segmented Control */}
          <div className="mt-3 flex items-center justify-between text-xs px-1">
            <div className="flex items-center gap-1 p-0.5 bg-[#070d1e] rounded-lg border border-slate-800">
              <button
                onClick={() => onStatusFilterChange('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  statusFilter === 'all' ? 'bg-[#0b142c] text-[#faebb5] border border-[#d4af37]/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => onStatusFilterChange('available')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  statusFilter === 'available' ? 'bg-[#0b142c] text-[#faebb5] border border-[#d4af37]/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Available Now
              </button>
              <button
                onClick={() => onStatusFilterChange('sold')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  statusFilter === 'sold' ? 'bg-[#0b142c] text-[#faebb5] border border-[#d4af37]/30' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sold Archive
              </button>
            </div>

            <span className="text-[11px] text-slate-400 font-mono">
              Prices in PKR (₨)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
