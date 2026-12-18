import React from 'react';
import { Watch as WatchIcon, MapPin, MessageCircle, Lock, ShieldCheck } from 'lucide-react';
import { StoreSettings } from '../types/watch';
import { buildGeneralWhatsAppLink } from '../services/storeService';

interface BottomNavProps {
  currentView: 'store' | 'admin';
  onNavigate: (view: 'store' | 'admin') => void;
  onScrollToSection: (sectionId: string) => void;
  settings: StoreSettings;
  isAdminAuthenticated: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  onScrollToSection,
  settings,
  isAdminAuthenticated,
}) => {
  const whatsAppUrl = buildGeneralWhatsAppLink(settings);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070d1e]/95 backdrop-blur-lg border-t border-[#d4af37]/20 px-2 py-1 shadow-2xl"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-4 items-center h-14 max-w-md mx-auto">
        {/* Tab 1: Collection */}
        <button
          onClick={() => {
            onNavigate('store');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center h-full active:scale-95 transition-all ${
            currentView === 'store' ? 'text-[#d4af37]' : 'text-slate-400'
          }`}
        >
          <WatchIcon className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-1">Collection</span>
        </button>

        {/* Tab 2: Karachi Showroom */}
        <button
          onClick={() => {
            onNavigate('store');
            setTimeout(() => onScrollToSection('boutique-section'), 50);
          }}
          className="flex flex-col items-center justify-center h-full text-slate-400 hover:text-slate-200 active:scale-95 transition-all"
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight mt-1">Karachi</span>
        </button>

        {/* Tab 3: Direct WhatsApp */}
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center h-full text-[#25D366] active:scale-95 transition-all"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 fill-current" />
            <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
          </div>
          <span className="text-[10px] font-bold tracking-tight mt-1">WhatsApp</span>
        </a>

        {/* Tab 4: Admin Portal */}
        <button
          onClick={() => onNavigate(currentView === 'admin' ? 'store' : 'admin')}
          className={`flex flex-col items-center justify-center h-full active:scale-95 transition-all ${
            currentView === 'admin' ? 'text-[#d4af37]' : 'text-slate-400'
          }`}
        >
          <div className="relative">
            <Lock className="w-5 h-5" />
            {isAdminAuthenticated && (
              <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
            )}
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-1">
            {currentView === 'admin' ? 'Store' : 'Admin'}
          </span>
        </button>
      </div>
    </nav>
  );
};
