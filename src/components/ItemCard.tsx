import React from 'react';
import { 
  Heart, 
  MessageCircle, 
  Phone, 
  Sparkles, 
  MapPin,
  Flame,
  Clock,
  Layers,
  Award
} from 'lucide-react';
import { SweetItem, SHOP_INFO, SWEETS_DATA } from '../data/sweetsData';

interface ItemCardProps {
  sweet: SweetItem;
  scrollProgress: number; // 0 to 1 continuous
  isLiked: boolean;
  likesCount: number;
  onToggleLike: () => void;
  onScrollToDetails?: () => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  sweet,
  scrollProgress,
  isLiked,
  likesCount,
  onToggleLike,
  onScrollToDetails,
}) => {
  // Coordinated full-stage scroll calculations (mapped past introThreshold = 0.08)
  const totalItems = SWEETS_DATA.length;
  const introThreshold = 0.08;
  const sweetProgress = scrollProgress <= introThreshold ? 0 : Math.min(1, (scrollProgress - introThreshold) / (1 - introThreshold));
  const continuousIndex = sweetProgress * (totalItems - 1);
  const distFromActive = continuousIndex - sweet.index;

  // 3D perspective tilt & subtle lift on the card in sync with plate
  const cardRotateY = Math.max(-10, Math.min(10, distFromActive * -4.5));
  const cardTranslateY = Math.abs(distFromActive) * 4;
  const cardScale = Math.max(0.95, 1 - Math.abs(distFromActive) * 0.025);
  const copyOpacity = Math.max(0.8, 1 - Math.abs(distFromActive) * 0.25);

  const defaultWhatsAppMsg = `Hello ${SHOP_INFO.name} (${SHOP_INFO.location}), I would like to enquire about ordering "${sweet.title}". Please share availability for pickup or dispatch.`;
  const whatsAppDirectUrl = SHOP_INFO.whatsappUrl(defaultWhatsAppMsg);

  return (
    <div 
      className="w-full max-w-lg mx-auto glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 lg:p-6 shadow-xl shadow-sky-900/5 relative overflow-hidden transition-transform duration-200 ease-out transform-style-3d"
      style={{
        transform: `perspective(1000px) rotateY(${cardRotateY}deg) translateY(${cardTranslateY}px) scale(${cardScale})`,
      }}
    >
      
      {/* Top dynamic blue accent stripe */}
      <div 
        className="absolute top-0 left-0 right-0 h-1 sm:h-1.5 transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, ${sweet.accent.arcGradient[0]}, ${sweet.accent.arcGradient[1]})`
        }}
      />

      {/* Header: Eyebrow + Tamil Script + Like Counter */}
      <div 
        className="flex items-center justify-between gap-2 mb-1.5 transition-opacity duration-200"
        style={{ opacity: copyOpacity }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100">
            {sweet.eyebrow}
          </span>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 font-serif-brand">
            {sweet.tamilTitle}
          </span>
        </div>

        {/* Like Button */}
        <button
          onClick={onToggleLike}
          aria-label={isLiked ? 'Unlike' : 'Like'}
          className={`flex items-center gap-1 px-2 py-0.5 rounded-xl border text-[11px] font-bold font-mono transition-all duration-200 active:scale-95 shrink-0 ${
            isLiked 
              ? 'bg-sky-50 border-sky-300 text-sky-700 shadow-sm' 
              : 'bg-white border-slate-200 text-slate-500 hover:text-sky-600'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-sky-600 text-sky-600' : ''}`} />
          <span>{likesCount}</span>
        </button>
      </div>

      {/* Hero Title */}
      <div 
        className="mb-2 transition-opacity duration-200"
        style={{ opacity: copyOpacity }}
      >
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 font-heading tracking-tight">
          {sweet.title}
        </h2>
        <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
          <MapPin className="w-3 h-3 text-sky-600 shrink-0" />
          <span>{SHOP_INFO.name} Kitchen, {SHOP_INFO.location}</span>
          <span className="text-slate-300">•</span>
          <span className="text-sky-700 font-bold">{sweet.badge}</span>
        </div>
      </div>

      {/* 4-LINE SWEET STORY (COVERING WHAT, TEXTURE/FLAVOUR, CRAFT & ENJOYMENT) */}
      <div 
        className="space-y-1.5 p-2.5 sm:p-3 rounded-2xl bg-sky-50/50 border border-sky-100/80 mb-3 transition-opacity duration-200 text-[11px] sm:text-xs text-slate-700 leading-snug"
        style={{ opacity: copyOpacity }}
      >
        {/* Line 1: What it is */}
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 font-bold text-[9px] mt-0.5">
            1
          </div>
          <p className="font-medium text-slate-800">
            {sweet.fourLineStory.line1 || sweet.fourLineStory.what}
          </p>
        </div>

        {/* Line 2: Texture & Flavour */}
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 font-bold text-[9px] mt-0.5">
            2
          </div>
          <p className="text-slate-600">
            {sweet.fourLineStory.line2 || sweet.fourLineStory.texture}
          </p>
        </div>

        {/* Line 3: How it is crafted at SK Sweets Thirukattupalli */}
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 font-bold text-[9px] mt-0.5">
            3
          </div>
          <p className="text-slate-600">
            {sweet.fourLineStory.line3 || sweet.fourLineStory.craft}
          </p>
        </div>

        {/* Line 4: When it is enjoyed */}
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 font-bold text-[9px] mt-0.5">
            4
          </div>
          <p className="text-sky-900 font-semibold italic">
            {sweet.fourLineStory.line4 || sweet.fourLineStory.enjoyment}
          </p>
        </div>
      </div>

      {/* Single Clean Action Row Connected to 9092347189 */}
      <div className="pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-2">
        {/* WhatsApp Order Enquiry */}
        <a
          href={whatsAppDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-md shadow-sky-600/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          title={`WhatsApp ${SHOP_INFO.name}: ${SHOP_INFO.phone}`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp Enquiry</span>
        </a>

        {/* Direct Phone Call */}
        <a
          href={`tel:${SHOP_INFO.phone}`}
          className="py-2.5 px-3 rounded-xl font-bold text-xs text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-sm"
          title={`Call ${SHOP_INFO.name} Thirukattupalli: ${SHOP_INFO.phone}`}
        >
          <Phone className="w-3.5 h-3.5 text-sky-600" />
          <span>Call {SHOP_INFO.phone}</span>
        </a>
      </div>

      {/* Optional Link to Deep Details Section */}
      {onScrollToDetails && (
        <button
          onClick={onScrollToDetails}
          className="w-full mt-2 text-center text-[11px] font-semibold text-sky-700 hover:text-sky-800 transition-colors flex items-center justify-center gap-1"
        >
          <span>View Deep Ingredients & Kitchen Notes ↓</span>
        </button>
      )}

    </div>
  );
};
