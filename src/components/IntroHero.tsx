import React from 'react';
import { ChevronDown, MapPin, Sparkles, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { SHOP_INFO } from '../data/sweetsData';

interface IntroHeroProps {
  onStartExploring: () => void;
  scrollProgress: number;
}

export const IntroHero: React.FC<IntroHeroProps> = ({ onStartExploring, scrollProgress }) => {
  // Smoothly fade out as user scrolls into the sweets showcase
  // At progress = 0: opacity = 1. At progress = 0.08: opacity = 0
  const progressRatio = Math.min(1, Math.max(0, scrollProgress / 0.08));
  const opacity = 1 - progressRatio;
  const translateY = progressRatio * -35;

  if (opacity <= 0.01) return null;

  return (
    <div 
      className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center transition-all duration-300 pointer-events-auto"
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: opacity < 0.2 ? 'none' : 'auto'
      }}
    >
      
      {/* Decorative Badge */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-sky-200/90 shadow-sm text-xs font-bold text-sky-900 mb-3 animate-in fade-in zoom-in-95 duration-500">
        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
        <span>Cauvery Delta Traditional Confectionery • காவிரி டெல்டா பாரம்பரியம்</span>
      </div>

      {/* Main Brand Title — Bold & Crisp Letters Layered Over Platter Photo */}
      <div className="space-y-1 max-w-3xl mx-auto">
        <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-black text-slate-950 font-serif-brand tracking-tight drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)]">
          {SHOP_INFO.name}
        </h1>
        <p className="text-base xs:text-lg sm:text-2xl font-bold text-sky-950 font-serif-brand drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
          {SHOP_INFO.tamilName} • {SHOP_INFO.location}
        </p>
      </div>

      {/* Welcoming Tagline Card (Frosted Glass with High Contrast) */}
      <div className="max-w-xl mx-auto mt-2.5 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-sky-200/80 shadow-md">
        <p className="text-xs xs:text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
          தூய பசும் நெய் மற்றும் பாலில் தினமும் தயாராகும் பாரம்பரிய இனிப்பு & கார வகைகள்.
        </p>
        <p className="text-slate-600 text-xs sm:text-sm mt-0.5 font-normal">
          Handcrafted daily with pure delta cow ghee, slow-simmered cardamom syrups, and authentic wood-fire heritage recipes.
        </p>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[11px] font-bold text-slate-800">
        <span className="px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-xs flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
          <span>100% Pure Delta Cow Ghee</span>
        </span>
        <span className="px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-xs flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-sky-600" />
          <span>Thirukattupalli Town Pride</span>
        </span>
        <span className="px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-xs flex items-center gap-1">
          <Phone className="w-3.5 h-3.5 text-sky-600" />
          <span className="font-mono text-sky-950">{SHOP_INFO.phone}</span>
        </span>
      </div>

      {/* Quick Action Buttons (Call / WhatsApp) */}
      <div className="flex items-center justify-center gap-2.5 mt-5">
        <a
          href={`tel:${SHOP_INFO.phone}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/30 transition-all hover:scale-105 active:scale-95"
          title={`Call ${SHOP_INFO.name}: ${SHOP_INFO.phone}`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call {SHOP_INFO.phone}</span>
        </a>
        <a
          href={SHOP_INFO.whatsappUrl(`Hello ${SHOP_INFO.name} (${SHOP_INFO.location}), I would like to enquire about your traditional sweets.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-sky-900 border border-sky-300 font-bold text-xs shadow-sm transition-all hover:scale-105 active:scale-95"
          title={`Chat with ${SHOP_INFO.name} on WhatsApp`}
        >
          <MessageCircle className="w-3.5 h-3.5 text-sky-600" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>

      {/* Interactive Scroll Down Cue */}
      <div className="mt-7 flex flex-col items-center gap-2 cursor-pointer group" onClick={onStartExploring}>
        <button
          className="px-4 py-2 rounded-2xl bg-white/95 hover:bg-white text-sky-950 border border-sky-200 shadow-md shadow-sky-900/10 flex items-center gap-2 text-xs font-bold transition-all group-hover:scale-105 active:scale-95 backdrop-blur-md"
        >
          <span>Scroll down to explore sweets • இனிப்புகளைக் காண கீழே உருட்டவும்</span>
          <ChevronDown className="w-4 h-4 text-sky-600 animate-bounce" />
        </button>
      </div>

    </div>
  );
};
