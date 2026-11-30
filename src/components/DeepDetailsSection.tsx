import React, { useState } from 'react';
import { 
  Star, 
  Heart, 
  ChefHat, 
  Sparkles, 
  Utensils, 
  CheckCircle2, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck,
  Info
} from 'lucide-react';
import { SweetItem, SHOP_INFO } from '../data/sweetsData';

interface DeepDetailsSectionProps {
  sweet: SweetItem;
  isLiked: boolean;
  likesCount: number;
  onToggleLike: () => void;
}

export const DeepDetailsSection: React.FC<DeepDetailsSectionProps> = ({
  sweet,
  isLiked,
  likesCount,
  onToggleLike,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'kitchenNote'>('overview');

  const defaultWhatsAppMsg = `Hello ${SHOP_INFO.name} (${SHOP_INFO.location}), I am viewing the deep details for "${sweet.title}" and would like to enquire about ordering.`;
  const whatsAppDirectUrl = SHOP_INFO.whatsappUrl(defaultWhatsAppMsg);

  return (
    <section id="deep-details-section" className="relative z-20 bg-white border-t border-slate-200 py-10 sm:py-14 px-3 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Confectionery Archive</span>
          </div>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 font-heading">
            {sweet.title} — Deep Craft & Heritage
          </h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Crafted daily at {SHOP_INFO.name} kitchen along the Cauvery delta basin, Thirukattupalli.
          </p>
        </div>

        {/* Structured Web-Page Detail Card */}
        <div className="glass-panel rounded-3xl p-4 sm:p-7 shadow-lg border border-slate-200/80">
          
          {/* Top Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">
                {sweet.badge}
              </span>
              <span className="text-xs font-semibold text-slate-400 font-serif-brand">
                {sweet.tamilTitle}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Star Rating Badge */}
              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-xl text-amber-800 border border-amber-200/60 font-semibold text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>4.9 / 5.0</span>
                <span className="text-amber-600/70 font-normal text-[11px]">(Delta Verified)</span>
              </div>

              {/* Like Button */}
              <button
                onClick={onToggleLike}
                className={`flex items-center gap-1 px-3 py-1 rounded-xl border text-xs font-bold font-mono transition-all ${
                  isLiked 
                    ? 'bg-sky-50 border-sky-300 text-sky-700 shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-600 hover:text-sky-600'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-sky-600 text-sky-600' : ''}`} />
                <span>{likesCount}</span>
              </button>
            </div>
          </div>

          {/* Interactive Tabs Header */}
          <div className="flex p-1 bg-slate-100/90 rounded-2xl gap-1 text-xs font-semibold my-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>Overview & Taste</span>
            </button>

            <button
              onClick={() => setActiveTab('ingredients')}
              className={`flex-1 py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'ingredients'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Ingredients & Highlights</span>
            </button>

            <button
              onClick={() => setActiveTab('kitchenNote')}
              className={`flex-1 py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'kitchenNote'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>Thirukattupalli Note</span>
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="min-h-[160px] py-1">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sweet.overview}
                </p>

                {/* Taste Profile Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Sweetness</span>
                    <span className="text-xs font-bold text-sky-900">{sweet.tasteProfile.sweetness}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Texture</span>
                    <span className="text-xs font-bold text-sky-900 truncate block">{sweet.tasteProfile.texture}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Shelf Life</span>
                    <span className="text-xs font-bold text-sky-900">{sweet.tasteProfile.shelfLife}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                    <span className="text-[10px] text-slate-500 block uppercase font-medium">Serving</span>
                    <span className="text-xs font-bold text-sky-900">{sweet.tasteProfile.servingTemp}</span>
                  </div>
                </div>

                {/* Customer Review Quote */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs">
                  <div className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    ★
                  </div>
                  <div>
                    <p className="italic text-slate-700 text-xs">
                      "{sweet.customerReview.comment}"
                    </p>
                    <p className="font-semibold text-slate-500 text-[11px] mt-0.5">
                      — {sweet.customerReview.author}, {sweet.customerReview.location}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INGREDIENTS */}
            {activeTab === 'ingredients' && (
              <div className="space-y-3.5 animate-in fade-in duration-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sweet.ingredients.map((ing, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        <span>{ing.name}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {ing.benefit}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Kitchen Highlights:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {sweet.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: KITCHEN NOTE */}
            {activeTab === 'kitchenNote' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50/40 border border-sky-100 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <ChefHat className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-sky-950 uppercase tracking-wide">
                      Master Confectioner Dispatch
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                      "{sweet.kitchenNote}"
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    <span>Daily Batches: <strong>7:30 AM & 3:30 PM</strong></span>
                  </div>
                  <div className="font-semibold text-sky-800">
                    Cauvery Delta Pure Cow Ghee
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Footer connected to 9092347189 */}
          <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Prepared in controlled small batches daily at {SHOP_INFO.name}, Thirukattupalli.</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={whatsAppDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-md shadow-sky-600/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={`tel:${SHOP_INFO.phone}`}
                className="py-2.5 px-4 rounded-xl font-bold text-xs text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Call {SHOP_INFO.phone}</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
