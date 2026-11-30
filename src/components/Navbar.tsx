import React from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { SHOP_INFO, SweetItem } from '../data/sweetsData';

interface NavbarProps {
  activeSweet?: SweetItem;
  isSweetsVisible: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSweet, isSweetsVisible }) => {
  const defaultWhatsAppMsg = `Hello SK Sweets (Thirukattupalli), I would like to enquire about ordering traditional sweets.`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-2 sm:px-6 py-2 sm:py-2.5 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 xs:gap-2 glass-panel rounded-2xl px-2.5 xs:px-3 sm:px-5 py-1.5 sm:py-2">
        
        {/* Brand identity (Never clips on 360px screens) */}
        <div className="flex items-center gap-1.5 xs:gap-2.5 min-w-0">
          <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-sky-500 via-sky-600 to-blue-700 flex items-center justify-center text-white shadow-sm shadow-sky-500/20 font-serif-brand font-bold text-xs xs:text-sm shrink-0">
            SK
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-xs xs:text-sm sm:text-base tracking-tight text-slate-900 truncate">
                {SHOP_INFO.name}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80">
                {SHOP_INFO.tamilName}
              </span>
            </div>

            <div className="flex items-center gap-1 text-[10px] xs:text-[11px] text-slate-500 truncate">
              <MapPin className="w-2.5 h-2.5 xs:w-3 xs:h-3 text-sky-600 shrink-0" />
              <span className="truncate">{SHOP_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Center active item indicator when sweets are revealed */}
        {isSweetsVisible && activeSweet && (
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/80 border border-slate-200/60 text-xs">
            <span className="text-slate-500">Delicacy:</span>
            <span className="font-bold text-slate-800">{activeSweet.title}</span>
            <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-1.5 py-0.2 rounded-md">
              {activeSweet.index + 1} / 5
            </span>
          </div>
        )}

        {/* Action Contacts: Call & WhatsApp (Clean, Never Collides on 360px screens) */}
        <div className="flex items-center gap-1 xs:gap-2 shrink-0">
          {/* Phone call pill */}
          <a
            href={`tel:${SHOP_INFO.phone}`}
            className="flex items-center gap-1 px-2 xs:px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs transition-all"
            title={`Call ${SHOP_INFO.name}: ${SHOP_INFO.phone}`}
          >
            <div className="w-4 h-4 rounded-md bg-sky-50 text-sky-600 flex items-center justify-center">
              <Phone className="w-2.5 h-2.5" />
            </div>
            <span className="hidden sm:inline font-mono font-medium text-slate-800">{SHOP_INFO.phone}</span>
            <span className="sm:hidden font-semibold text-[11px]">Call</span>
          </a>

          {/* WhatsApp Enquiry */}
          <a
            href={SHOP_INFO.whatsappUrl(defaultWhatsAppMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-2.5 xs:px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-sm shadow-sky-600/20 active:scale-95 transition-all"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">WhatsApp</span>
            <span className="xs:hidden text-[11px]">Chat</span>
          </a>
        </div>

      </div>
    </header>
  );
};
