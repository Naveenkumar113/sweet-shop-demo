import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, RotateCw, Heart } from 'lucide-react';
import { SweetItem, SWEETS_DATA } from '../data/sweetsData';

interface ShowcaseStageProps {
  activeSweet: SweetItem;
  activeIndex: number;
  scrollProgress: number; // 0 to 1 continuous
  onSelectIndex: (index: number) => void;
  isLiked: boolean;
  likesCount: number;
  onToggleLike: () => void;
}

export const ShowcaseStage: React.FC<ShowcaseStageProps> = ({
  activeSweet,
  activeIndex,
  scrollProgress,
  onSelectIndex,
  isLiked,
  likesCount,
  onToggleLike,
}) => {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  // Continuous scroll parameters across 5 items (mapped past introThreshold = 0.08)
  const totalItems = SWEETS_DATA.length; // 5
  const introThreshold = 0.08;
  const sweetProgress = scrollProgress <= introThreshold ? 0 : Math.min(1, (scrollProgress - introThreshold) / (1 - introThreshold));
  const continuousIndex = sweetProgress * (totalItems - 1); // 0.0 to 4.0
  const distFromActive = continuousIndex - activeIndex;

  // Unified scroll-linked motion with smooth clamped tilt
  const scrollGlideY = Math.sin(distFromActive * Math.PI) * -14;
  const scrollTiltX = Math.max(-15, Math.min(15, distFromActive * -12));
  const scrollTiltY = Math.max(-20, Math.min(20, distFromActive * 16));
  const scrollScale = Math.max(0.85, 1 - Math.abs(distFromActive) * 0.08);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    setMouseTilt({
      x: -normY * 8,
      y: normX * 10,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMouseTilt({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const trigger360Glance = () => {
    if (prefersReducedMotion) return;
    setSpinAngle((prev) => prev + 360);
  };

  const prevSweet = activeIndex > 0 ? SWEETS_DATA[activeIndex - 1] : null;
  const nextSweet = activeIndex < totalItems - 1 ? SWEETS_DATA[activeIndex + 1] : null;

  return (
    <div 
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[580px] h-[220px] xs:h-[260px] sm:h-[320px] lg:h-[440px] mx-auto flex items-center justify-center perspective-1000 cursor-grab active:cursor-grabbing select-none"
    >
      
      {/* Dynamic Ambient Ground Glow Platform */}
      <div 
        className="absolute bottom-1 sm:bottom-4 w-[75%] h-8 sm:h-14 rounded-full blur-2xl transition-all duration-500 pointer-events-none opacity-80"
        style={{
          backgroundColor: activeSweet.accent.glowColor,
          transform: `scale(${scrollScale * (isHovered ? 1.15 : 1)}) translateY(${scrollGlideY * 0.4}px)`,
        }}
      />

      {/* Orbit Preview: Previous Item (Left, Bounded) */}
      {prevSweet && (
        <div 
          onClick={() => onSelectIndex(activeIndex - 1)}
          className="absolute -left-1 sm:-left-4 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl p-1.5 glass-panel-subtle flex flex-col items-center justify-center cursor-pointer opacity-30 hover:opacity-90 hover:scale-105 transition-all duration-300 z-10 hidden sm:flex group"
          title={`Previous: ${prevSweet.title}`}
        >
          <img 
            src={prevSweet.image} 
            alt={prevSweet.title}
            className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-md group-hover:-translate-y-0.5 transition-transform" 
          />
          <span className="text-[9px] font-medium text-slate-500 truncate max-w-full text-center px-1">
            {prevSweet.title}
          </span>
        </div>
      )}

      {/* Orbit Preview: Next Item (Right, Bounded) */}
      {nextSweet && (
        <div 
          onClick={() => onSelectIndex(activeIndex + 1)}
          className="absolute -right-1 sm:-right-4 top-1/2 -translate-y-1/2 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl p-1.5 glass-panel-subtle flex flex-col items-center justify-center cursor-pointer opacity-30 hover:opacity-90 hover:scale-105 transition-all duration-300 z-10 hidden sm:flex group"
          title={`Next: ${nextSweet.title}`}
        >
          <img 
            src={nextSweet.image} 
            alt={nextSweet.title}
            className="w-10 h-10 sm:w-14 sm:h-14 object-contain drop-shadow-md group-hover:-translate-y-0.5 transition-transform" 
          />
          <span className="text-[9px] font-medium text-slate-500 truncate max-w-full text-center px-1">
            {nextSweet.title}
          </span>
        </div>
      )}

      {/* MAIN HERO SWEET PODIUM — BIG, PROMINENT & IMMEDIATE */}
      <div 
        className="relative w-[210px] xs:w-[250px] sm:w-[320px] lg:w-[420px] h-[210px] xs:h-[250px] sm:h-[320px] lg:h-[420px] transform-style-3d transition-transform duration-200 ease-out flex items-center justify-center"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translateY(${scrollGlideY}px) scale(${scrollScale}) rotateX(${mouseTilt.x + scrollTiltX}deg) rotateY(${mouseTilt.y + scrollTiltY + spinAngle}deg) translateZ(15px)`,
        }}
      >
        
        {/* Soft Pedestal Ring Base */}
        <div 
          className="absolute inset-1 sm:inset-3 rounded-full border border-sky-200/50 pointer-events-none animate-spin"
          style={{ animationDuration: '45s' }}
        />

        <div className="absolute inset-2 sm:inset-5 rounded-full bg-gradient-to-tr from-white via-sky-50/60 to-white/40 shadow-inner backdrop-blur-md pointer-events-none" />

        {/* Hero Sweet Image */}
        <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4 z-20 group">
          <img
            key={activeSweet.id}
            src={activeSweet.image}
            alt={activeSweet.title}
            className="w-full h-full object-contain max-h-[175px] xs:max-h-[210px] sm:max-h-[280px] lg:max-h-[370px] drop-shadow-[0_16px_30px_rgba(14,116,144,0.18)] transition-all duration-300 ease-out transform group-hover:scale-105"
            style={{
              filter: `drop-shadow(0 14px 24px ${activeSweet.accent.glowColor})`,
            }}
          />

          {/* 3D Pop Badge Tag */}
          <div 
            className="absolute top-1 right-1 xs:top-2 xs:right-2 z-30 transform-style-3d"
            style={{ transform: prefersReducedMotion ? 'none' : 'translateZ(30px)' }}
          >
            <div className={`px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold shadow-md flex items-center gap-1 backdrop-blur-md border border-white/70 ${activeSweet.accent.badgeBg} ${activeSweet.accent.badgeText}`}>
              <Sparkles className="w-3 h-3 text-sky-600" />
              <span>{activeSweet.badge}</span>
            </div>
          </div>

          {/* Quick 360 Spin Inspection */}
          {!prefersReducedMotion && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                trigger360Glance();
              }}
              title="Spin sweet 360°"
              aria-label="Spin sweet"
              className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 z-30 p-1.5 sm:p-2 rounded-full bg-white/90 hover:bg-white text-slate-600 hover:text-sky-700 border border-slate-200/80 backdrop-blur-md shadow-md transition-all active:scale-95"
              style={{ transform: 'translateZ(25px)' }}
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Heart Like Overlay */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike();
            }}
            aria-label="Like sweet"
            className={`absolute bottom-1 left-1 sm:bottom-2 sm:left-2 z-30 p-1.5 sm:p-2 rounded-full backdrop-blur-md border transition-all duration-200 shadow-md ${
              isLiked 
                ? 'bg-sky-50 text-sky-700 border-sky-300 scale-105' 
                : 'bg-white/90 text-slate-500 hover:text-sky-600 border-slate-200/80 hover:bg-white'
            }`}
            style={{ transform: prefersReducedMotion ? 'none' : 'translateZ(25px)' }}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-sky-600 text-sky-600' : ''}`} />
          </button>
        </div>

      </div>

    </div>
  );
};
