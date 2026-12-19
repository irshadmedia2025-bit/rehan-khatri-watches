import React from 'react';
import { StoreSettings } from '../types/watch';
import { MessageCircle, ShieldCheck, Lock, MapPin, Watch as WatchIcon } from 'lucide-react';
import { buildGeneralWhatsAppLink } from '../services/storeService';

interface NavbarProps {
  settings: StoreSettings;
  currentView: 'store' | 'admin';
  onNavigate: (view: 'store' | 'admin') => void;
  onScrollToSection: (sectionId: string) => void;
  isAdminAuthenticated: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  currentView,
  onNavigate,
  onScrollToSection,
  isAdminAuthenticated,
}) => {
  const whatsAppLink = buildGeneralWhatsAppLink(settings);

  return (
    <header className="sticky top-0 z-40 bg-[#070d1e]/95 backdrop-blur-md border-b border-[#d4af37]/20 transition-all">
      {/* Top micro-bar for Karachi boutique trust */}
      <div className="bg-[#040814] text-[11px] text-[#e8c766]/80 px-4 py-1.5 flex items-center justify-between border-b border-[#d4af37]/10">
        <div className="flex items-center gap-1.5 truncate">
          <MapPin className="w-3 h-3 text-[#d4af37] shrink-0" />
          <span className="truncate">Shop No. 61, Burhani Center, M.A. Jinnah Road, Karachi · 100% Genuine Timepieces</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#25D366] hover:underline flex items-center gap-1 font-medium text-[11px]"
          >
            <span>WhatsApp: {settings.whatsappDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Top Bar Contract: Brand - Nav Links - Primary CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => onNavigate('store')}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-[#d4af37] via-[#b89122] to-[#7a5e10] p-[1px] shadow-sm shadow-[#d4af37]/20">
            <div className="w-full h-full bg-[#070d1e] rounded-[7px] flex items-center justify-center">
              <WatchIcon className="w-5 h-5 text-[#d4af37] group-hover:scale-105 transition-transform" />
            </div>
          </div>
          <div>
            <span className="block font-['Cinzel'] text-base sm:text-xl font-bold tracking-wider text-slate-100 group-hover:text-[#faebb5] transition-colors leading-tight">
              REHAN KHATRI
            </span>
            <span className="block text-[9px] sm:text-[10px] tracking-[0.25em] text-[#d4af37] uppercase font-medium">
              Watches · Karachi
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links (Desktop/Tablet) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-medium tracking-wide">
          <button
            onClick={() => {
              onNavigate('store');
              setTimeout(() => onScrollToSection('catalog-section'), 50);
            }}
            className={`transition-colors hover:text-[#d4af37] whitespace-nowrap shrink-0 ${
              currentView === 'store' ? 'text-[#d4af37]' : 'text-slate-300'
            }`}
          >
            Curated Collection
          </button>
          <button
            onClick={() => {
              onNavigate('store');
              setTimeout(() => onScrollToSection('boutique-section'), 50);
            }}
            className="text-slate-300 hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0"
          >
            Karachi Showroom
          </button>
          <button
            onClick={() => {
              onNavigate('store');
              setTimeout(() => onScrollToSection('authenticity-section'), 50);
            }}
            className="text-slate-300 hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span>Authenticity</span>
          </button>
          <button
            onClick={() => onNavigate('admin')}
            className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded border ${
              currentView === 'admin'
                ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#faebb5]'
                : 'border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
            title="Shop Owner Portal (/admin)"
          >
            <Lock className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Admin</span>
            {isAdminAuthenticated && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action (WhatsApp Concierge) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Mobile Admin toggle button */}
          <button
            onClick={() => onNavigate(currentView === 'admin' ? 'store' : 'admin')}
            className="md:hidden p-2 rounded-lg bg-[#0b142c] border border-[#d4af37]/30 text-slate-300 hover:text-[#d4af37] active:scale-95 transition-transform"
            aria-label="Admin Page"
          >
            <Lock className="w-4 h-4 text-[#d4af37]" />
          </button>

          {/* Primary Action Button: WhatsApp Concierge */}
          <a
            href={whatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 sm:h-11 px-3 sm:px-4 rounded-lg bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-medium text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 shadow-md shadow-[#25D366]/20 transition-all whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </header>
  );
};
