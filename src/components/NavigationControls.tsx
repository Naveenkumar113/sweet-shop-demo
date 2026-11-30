import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SweetItem, SWEETS_DATA } from '../data/sweetsData';

interface NavigationControlsProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  scrollProgress: number;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({
  activeIndex,
  onSelectIndex,
  onPrev,
  onNext,
}) => {
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === SWEETS_DATA.length - 1;

  return (
    <div className="w-full max-w-2xl mx-auto px-2 mt-2 sm:mt-3 z-20">
      
      {/* Controller Bar: Prev / Dots / Next */}
      <div className="flex items-center justify-between gap-2 glass-panel-subtle rounded-2xl px-3 py-1.5 shadow-sm">
        
        {/* Previous Button (Bounded) */}
        <button
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Previous Sweet"
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
            isFirst
              ? 'opacity-35 cursor-not-allowed bg-slate-100 text-slate-400 border border-slate-200'
              : 'text-slate-700 bg-white hover:bg-sky-50 hover:text-sky-700 border border-slate-200 active:scale-95'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">Prev</span>
        </button>

        {/* Numbered Pager Dots */}
        <div className="flex items-center gap-1.5">
          {SWEETS_DATA.map((sweet, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={sweet.id}
                onClick={() => onSelectIndex(index)}
                aria-label={`Go to ${sweet.title}`}
                className={`flex items-center transition-all duration-200 rounded-full ${
                  isActive 
                    ? 'px-2.5 py-0.5 bg-sky-600 text-white shadow-md shadow-sky-600/30' 
                    : 'w-6 h-6 bg-white/80 hover:bg-white text-slate-500 border border-slate-200/80 justify-center'
                }`}
              >
                <span className="text-[10px] font-bold">
                  {`0${index + 1}`}
                </span>
                {isActive && (
                  <span className="hidden sm:inline-block ml-1 text-[11px] font-medium max-w-[85px] truncate">
                    {sweet.title.split(' ')[0]}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Next Button (Bounded) */}
        <button
          onClick={onNext}
          disabled={isLast}
          aria-label="Next Sweet"
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
            isLast
              ? 'opacity-35 cursor-not-allowed bg-slate-100 text-slate-400 border border-slate-200'
              : 'text-slate-700 bg-white hover:bg-sky-50 hover:text-sky-700 border border-slate-200 active:scale-95'
          }`}
        >
          <span className="hidden xs:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

      </div>

      {/* Compact Thumbnail Pill Bar */}
      <div className="mt-1.5 flex items-center justify-center gap-1.5 overflow-x-auto py-0.5 scrollbar-none">
        {SWEETS_DATA.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              onClick={() => onSelectIndex(idx)}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-lg transition-all shrink-0 ${
                isSelected 
                  ? 'bg-white shadow-sm ring-1.5 ring-sky-500 text-slate-900 scale-105' 
                  : 'bg-white/60 hover:bg-white text-slate-500 opacity-75 hover:opacity-100'
              }`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-4 h-4 object-contain rounded-full" 
              />
              <span className="text-[10px] font-semibold max-w-[85px] truncate hidden sm:inline">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
};
