import React, { useState } from 'react';
import { Watch, StoreSettings } from '../types/watch';
import { formatPKR, buildWhatsAppOrderLink } from '../services/storeService';
import { MessageCircle, Shield, Sparkles, Eye, CheckCircle2 } from 'lucide-react';

interface WatchCardProps {
  watch: Watch;
  settings: StoreSettings;
  onSelectWatch: (watch: Watch) => void;
  onQuickPriceEdit?: (watch: Watch) => void; // Available if admin is browsing
  isAdmin?: boolean;
}

export const WatchCard: React.FC<WatchCardProps> = ({
  watch,
  settings,
  onSelectWatch,
  onQuickPriceEdit,
  isAdmin = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const whatsAppUrl = buildWhatsAppOrderLink(watch, settings);

  return (
    <div className="group relative bg-[#0b142c] rounded-2xl border border-[#d4af37]/25 hover:border-[#d4af37]/60 overflow-hidden shadow-lg shadow-black/40 transition-all duration-300 flex flex-col justify-between">
      {/* Top badges bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        {watch.isSold ? (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase bg-rose-950/90 text-rose-300 border border-rose-500/40 backdrop-blur-md shadow-sm">
            Sold / Reserved
          </span>
        ) : watch.isFeatured ? (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-medium tracking-wide bg-[#070d1e]/85 text-[#f3e5ab] border border-[#d4af37]/35 backdrop-blur-md flex items-center gap-1 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#d4af37]" />
            <span>Featured</span>
          </span>
        ) : (
          <span className="px-2 py-0.5 rounded text-[10px] font-medium tracking-wide text-slate-300 bg-[#070d1e]/80 border border-slate-700/60 backdrop-blur-sm">
            {watch.condition}
          </span>
        )}

        <div className="flex items-center gap-1 text-[11px] text-[#e8c766] bg-[#070d1e]/85 border border-[#d4af37]/25 px-2 py-0.5 rounded-md backdrop-blur-sm">
          <Shield className="w-3 h-3 text-[#d4af37]" />
          <span>100% Genuine</span>
        </div>
      </div>

      {/* Main Image Area */}
      <div
        onClick={() => onSelectWatch(watch)}
        className="relative w-full aspect-[4/3] bg-[#070d1e] cursor-pointer overflow-hidden flex items-center justify-center border-b border-[#d4af37]/15 group/img"
      >
        {!imageError ? (
          <img
            src={watch.image}
            alt={watch.name}
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105 ${
              watch.isSold ? 'opacity-65 grayscale-[30%]' : ''
            }`}
          />
        ) : (
          /* Styled luxury fallback container */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0b142c] to-[#070d1e]">
            <div className="w-14 h-14 rounded-full border border-[#d4af37]/40 flex items-center justify-center mb-2 bg-[#d4af37]/10">
              <Sparkles className="w-6 h-6 text-[#d4af37]" />
            </div>
            <span className="font-['Cinzel'] text-sm text-[#faebb5] font-semibold line-clamp-1">
              {watch.brand}
            </span>
            <span className="text-xs text-slate-400 mt-1">{watch.referenceNumber}</span>
          </div>
        )}

        {/* Hover quick preview pill */}
        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="px-3 py-1.5 rounded-full bg-[#070d1e]/90 text-xs font-medium text-[#f3e5ab] border border-[#d4af37]/40 flex items-center gap-1.5 shadow-lg">
            <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>View Specifications</span>
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Reference */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="text-[11px] font-bold tracking-widest text-[#d4af37] uppercase font-['Cinzel']">
              {watch.brand}
            </span>
            <span className="text-[11px] font-mono text-slate-400">{watch.referenceNumber}</span>
          </div>

          {/* Watch Title */}
          <h3
            onClick={() => onSelectWatch(watch)}
            className="text-base sm:text-lg font-semibold text-slate-100 hover:text-[#faebb5] cursor-pointer transition-colors leading-snug line-clamp-2"
          >
            {watch.name}
          </h3>

          {/* Quick Specifications Metadata (No pills, clean unboxed with dots) */}
          <div className="mt-2.5 flex items-center flex-wrap gap-x-2 gap-y-1 text-[11px] text-slate-300">
            <span>{watch.caseMaterial}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{watch.dialColor}</span>
            {watch.caseDiameter && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>{watch.caseDiameter}</span>
              </>
            )}
          </div>
        </div>

        {/* Price and Action Section */}
        <div className="mt-4 pt-3.5 border-t border-[#d4af37]/15">
          {/* Price display in PKR */}
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase tracking-wider">
                Price in Karachi
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-bold font-mono tracking-tight text-[#faebb5]">
                  PKR {formatPKR(watch.price)}
                </span>
              </div>
              {watch.originalPrice && watch.originalPrice > watch.price && (
                <span className="text-xs text-slate-400 line-through font-mono">
                  PKR {formatPKR(watch.originalPrice)}
                </span>
              )}
            </div>

            {isAdmin && onQuickPriceEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickPriceEdit(watch);
                }}
                className="text-xs text-[#d4af37] underline hover:text-[#faebb5] p-1 font-medium"
              >
                Edit Price
              </button>
            )}
          </div>

          {/* Mandatory Green "Order on WhatsApp" Button */}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full min-h-[46px] rounded-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98] ${
              watch.isSold
                ? 'bg-[#153424] text-emerald-300 border border-emerald-600/40 hover:bg-[#1a442e]'
                : 'bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[#25D366]/25 hover:shadow-lg hover:shadow-[#25D366]/30'
            }`}
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" />
            <span className="font-semibold tracking-wide truncate">
              {watch.isSold ? 'Inquire on WhatsApp (Source Model)' : 'Order on WhatsApp'}
            </span>
          </a>

          {/* Secondary micro-link for full inspection */}
          <button
            onClick={() => onSelectWatch(watch)}
            className="w-full mt-2 text-center text-[11px] text-slate-400 hover:text-[#d4af37] py-1 transition-colors"
          >
            View Full Specs & Karachi Showroom Details →
          </button>
        </div>
      </div>
    </div>
  );
};
