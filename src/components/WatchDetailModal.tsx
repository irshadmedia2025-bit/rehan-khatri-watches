import React, { useState } from 'react';
import { Watch, StoreSettings } from '../types/watch';
import { formatPKR, buildWhatsAppOrderLink, getCleanWhatsAppPhone } from '../services/storeService';
import { X, MessageCircle, ShieldCheck, MapPin, Check, Sparkles } from 'lucide-react';

interface WatchDetailModalProps {
  watch: Watch | null;
  settings: StoreSettings;
  onClose: () => void;
}

export const WatchDetailModal: React.FC<WatchDetailModalProps> = ({
  watch,
  settings,
  onClose,
}) => {
  const [imageError, setImageError] = useState(false);

  if (!watch) return null;

  const orderWhatsAppUrl = buildWhatsAppOrderLink(watch, settings);
  
  // Custom VIP Viewing WhatsApp URL
  const cleanPhone = getCleanWhatsAppPhone(settings.whatsappNumber);
  const viewingMessage = encodeURIComponent(
    `As-salamu alaykum Rehan Khatri Watches! I would like to schedule a viewing at your Burhani Center, M.A. Jinnah Road, Karachi showroom for the ${watch.name} (${watch.referenceNumber}) priced at PKR ${formatPKR(watch.price)}.`
  );
  const viewingWhatsAppUrl = `https://wa.me/${cleanPhone}?text=${viewingMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="fixed inset-0 -z-10" 
        onClick={onClose}
        aria-hidden="true" 
      />

      <div className="relative w-full max-w-3xl bg-[#0b142c] rounded-2xl sm:rounded-3xl border border-[#d4af37]/30 shadow-2xl shadow-black overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 bg-[#070d1e]/95 backdrop-blur-md border-b border-[#d4af37]/20">
          <div className="flex items-center gap-2">
            <span className="font-['Cinzel'] text-xs font-bold tracking-widest text-[#d4af37] uppercase">
              {watch.brand}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-xs font-mono text-slate-300">{watch.referenceNumber}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Main Visual */}
          <div className="relative w-full aspect-[4/3] max-h-[380px] bg-[#070d1e] rounded-xl overflow-hidden border border-[#d4af37]/20 flex items-center justify-center">
            {!imageError ? (
              <img
                src={watch.image}
                alt={watch.name}
                onError={() => setImageError(true)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8">
                <Sparkles className="w-10 h-10 text-[#d4af37] mx-auto mb-2" />
                <p className="font-['Cinzel'] text-[#faebb5] font-semibold">{watch.name}</p>
              </div>
            )}

            {watch.isSold && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-rose-900/90 text-rose-200 border border-rose-500 text-xs font-bold uppercase rounded-md shadow-lg">
                Sold / Reserved
              </div>
            )}
          </div>

          {/* Title & Price Header */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Cinzel'] text-slate-100 leading-tight">
              {watch.name}
            </h2>
            <div className="mt-3 flex items-baseline justify-between flex-wrap gap-2">
              <div>
                <span className="text-xs text-slate-400 block uppercase tracking-wider">
                  Direct Price (PKR)
                </span>
                <span className="text-2xl sm:text-3xl font-mono font-bold text-[#faebb5]">
                  PKR {formatPKR(watch.price)}
                </span>
                {watch.originalPrice && watch.originalPrice > watch.price && (
                  <span className="ml-3 text-sm text-slate-400 line-through font-mono">
                    PKR {formatPKR(watch.originalPrice)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/30 px-3 py-1.5 rounded-lg">
                <Check className="w-3.5 h-3.5" />
                <span>Ready for Inspection in Karachi</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="text-sm text-slate-300 leading-relaxed bg-[#070d1e]/60 p-4 rounded-xl border border-slate-800">
            <p>{watch.description}</p>
          </div>

          {/* Horology Specifications Table */}
          <div>
            <h4 className="text-xs uppercase font-['Cinzel'] tracking-widest text-[#d4af37] mb-3">
              Master Horological Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Reference Number</span>
                <span className="font-mono text-slate-200">{watch.referenceNumber}</span>
              </div>
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Condition</span>
                <span className="font-medium text-[#f3e5ab]">{watch.condition}</span>
              </div>
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Case Material</span>
                <span className="text-slate-200 truncate ml-2 text-right">{watch.caseMaterial}</span>
              </div>
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Dial Color</span>
                <span className="text-slate-200 truncate ml-2 text-right">{watch.dialColor}</span>
              </div>
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Movement Calibre</span>
                <span className="text-slate-200 truncate ml-2 text-right">{watch.movement}</span>
              </div>
              <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                <span className="text-slate-400">Box & Papers</span>
                <span className="text-slate-200">{watch.boxAndPapers ? 'Included (Original Box & Certificates)' : 'Showroom Certificate'}</span>
              </div>
              {watch.caseDiameter && (
                <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Case Diameter</span>
                  <span className="text-slate-200">{watch.caseDiameter}</span>
                </div>
              )}
              {watch.year && (
                <div className="p-3 bg-[#070d1e] rounded-lg border border-slate-800/80 flex justify-between">
                  <span className="text-slate-400">Production Year</span>
                  <span className="text-slate-200">{watch.year}</span>
                </div>
              )}
            </div>
          </div>

          {/* Karachi Showroom & Trust Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#070d1e] to-[#0e1834] border border-[#d4af37]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  {settings.shopName} · Karachi Showroom
                </p>
                <p className="text-[11px] text-slate-400">{settings.address}</p>
                <p className="text-[11px] text-[#e8c766] mt-0.5">
                  Private VIP viewing by appointment · Insured delivery available
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-300 shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>Full Authenticity Guarantee</span>
            </div>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="sticky bottom-0 p-4 sm:p-5 bg-[#070d1e] border-t border-[#d4af37]/25 flex flex-col sm:flex-row items-stretch gap-3">
          {/* Main WhatsApp Order Button */}
          <a
            href={orderWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/25 transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-white shrink-0" />
            <span>Order on WhatsApp (PKR {formatPKR(watch.price)})</span>
          </a>

          {/* Secondary VIP Appointment Button */}
          <a
            href={viewingWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 rounded-xl bg-[#0b142c] hover:bg-[#101c3d] border border-[#d4af37]/40 text-[#faebb5] font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#d4af37]" />
            <span>Book Karachi Viewing</span>
          </a>
        </div>
      </div>
    </div>
  );
};
