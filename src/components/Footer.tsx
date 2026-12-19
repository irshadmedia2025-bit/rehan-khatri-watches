import React from 'react';
import { StoreSettings } from '../types/watch';
import { Watch as WatchIcon, MessageCircle, MapPin, Lock } from 'lucide-react';
import { buildGeneralWhatsAppLink } from '../services/storeService';

interface FooterProps {
  settings: StoreSettings;
  onNavigateAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigateAdmin }) => {
  const whatsAppUrl = buildGeneralWhatsAppLink(settings);

  return (
    <footer className="bg-[#040814] border-t border-[#d4af37]/20 pt-12 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 text-slate-400">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4af37] to-[#7a5e10] p-[1px]">
                <div className="w-full h-full bg-[#070d1e] rounded-[7px] flex items-center justify-center">
                  <WatchIcon className="w-4 h-4 text-[#d4af37]" />
                </div>
              </div>
              <div>
                <span className="font-['Cinzel'] text-lg font-bold tracking-wider text-slate-100 block leading-tight">
                  REHAN KHATRI
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#d4af37] uppercase font-medium block">
                  Watches · Karachi
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Karachi’s premier destination for rare, unworn, and collector-grade luxury timepieces in gold and prestige complications. Every timepiece is physically authenticated in Karachi.
            </p>
            <div className="pt-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#25D366] hover:underline"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Concierge: {settings.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Karachi Showroom */}
          <div className="space-y-2">
            <h4 className="font-['Cinzel'] text-xs font-bold text-slate-200 uppercase tracking-widest">
              Showroom Location
            </h4>
            <div className="text-xs text-slate-400 space-y-1">
              <p className="flex items-start gap-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </p>
              <p className="text-slate-400 pl-5">Burhani Center, M.A. Jinnah Road, Karachi, Pakistan</p>
              <p className="text-[11px] text-[#faebb5] pl-5 mt-1">{settings.openingHours}</p>
            </div>
          </div>

          {/* Quick Links & Admin */}
          <div className="space-y-2">
            <h4 className="font-['Cinzel'] text-xs font-bold text-slate-200 uppercase tracking-widest">
              Store Access
            </h4>
            <div className="flex flex-col gap-1.5 text-xs text-slate-400">
              <a href="#catalog-section" className="hover:text-[#d4af37] transition-colors">
                Available Timepieces
              </a>
              <a href="#boutique-section" className="hover:text-[#d4af37] transition-colors">
                Karachi VIP Lounge
              </a>
              <button
                onClick={onNavigateAdmin}
                className="text-left hover:text-[#d4af37] transition-colors flex items-center gap-1.5 text-slate-400"
              >
                <Lock className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Shop Owner Login (/admin)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Rehan Khatri Watches Karachi. All rights reserved.</p>
          <p className="text-slate-600 text-center sm:text-right">
            Independent luxury watch dealer in Karachi, Pakistan. All brand names are trademarks of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
};
