import React from 'react';
import { StoreSettings } from '../types/watch';
import { MapPin, ShieldCheck, Clock, MessageCircle, Phone, Award } from 'lucide-react';
import { buildGeneralWhatsAppLink } from '../services/storeService';

interface BoutiqueSectionProps {
  settings: StoreSettings;
}

export const BoutiqueSection: React.FC<BoutiqueSectionProps> = ({ settings }) => {
  const whatsAppUrl = buildGeneralWhatsAppLink(settings);

  return (
    <section id="boutique-section" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/20 bg-[#070d1e]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-['Cinzel'] text-xs font-bold tracking-[0.25em] text-[#d4af37] uppercase">
            Karachi Showroom & Concierge
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold font-['Cinzel'] text-slate-100">
            A Bespoke Horological Experience
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Located at Shop No. 61, Street 02, Burhani Center, M.A. Jinnah Road, Karachi. Offering private
            appointments, same-day insured hand delivery, and international authentication standards.
          </p>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Pillar 1 */}
          <div className="p-6 rounded-2xl bg-[#0b142c] border border-[#d4af37]/25 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#070d1e] border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37] mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-2">
              100% Authenticity Guaranteed
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every timepiece undergoes multi-point inspection by certified master horologists. Serial numbers,
              calibres, and gold hallmarks verified against official Swiss registries.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 rounded-2xl bg-[#0b142c] border border-[#d4af37]/25 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#070d1e] border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37] mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-2">
              Burhani Center Showroom
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Experience the weight and luster of 18k gold in person. Visit our showroom at 
              Shop No. 61, Street 02, Burhani Center, M.A. Jinnah Road, Karachi for personal consultation.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 rounded-2xl bg-[#0b142c] border border-[#d4af37]/25 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#070d1e] border border-[#d4af37]/35 flex items-center justify-center text-[#25D366] mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-2">
              Direct WhatsApp Ordering
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              No complicated checkouts or delays. Click the green WhatsApp button under any watch to instantly
              connect with Rehan Khatri for payment, viewing, or courier arrangements.
            </p>
          </div>
        </div>

        {/* Karachi Showroom Contact Card */}
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0b142c] via-[#070d1e] to-[#040814] border border-[#d4af37]/30 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#d4af37]">
                Karachi Private Boutique
              </span>
              <h3 className="font-['Cinzel'] text-xl sm:text-3xl font-bold text-slate-100 mt-1 mb-4">
                Visit Rehan Khatri Watches
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-slate-100 block">{settings.address}</span>
                    <span className="text-slate-400 text-xs">Street 02, Burhani Center, M.A. Jinnah Road, Karachi, Sindh, Pakistan</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-slate-100 block">{settings.openingHours}</span>
                    <span className="text-slate-400 text-xs">Prior appointment recommended for private viewings</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-slate-100 block">{settings.whatsappDisplay}</span>
                    <span className="text-slate-400 text-xs">Instant WhatsApp Concierge response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Card */}
            <div className="p-6 rounded-2xl bg-[#070d1e]/80 border border-[#d4af37]/25 text-center flex flex-col items-center justify-center">
              <Award className="w-10 h-10 text-[#d4af37] mb-3" />
              <h4 className="font-['Cinzel'] text-base font-bold text-slate-100 mb-1">
                Have a Specific Model in Mind?
              </h4>
              <p className="text-xs text-slate-300 mb-5 max-w-sm">
                Looking for a specific Rolex Daytona, Patek Philippe Nautilus, or Audemars Piguet? We source rare timepieces globally for Karachi collectors.
              </p>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-xs min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Message Rehan Khatri on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
