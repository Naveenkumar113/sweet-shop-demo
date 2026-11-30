import React, { useMemo } from 'react';
import { SweetItem, SWEETS_DATA, SHOP_INFO } from '../data/sweetsData';

interface OrbitArcBackgroundProps {
  activeSweet: SweetItem;
  activeIndex: number;
  scrollProgress: number; // 0 to 1 continuous
  onSelectIndex: (index: number) => void;
}

export const OrbitArcBackground: React.FC<OrbitArcBackgroundProps> = ({
  activeSweet,
  activeIndex,
  scrollProgress,
  onSelectIndex,
}) => {
  // Arc calculation: continuous rotation smoothly driven by scroll
  const arcSweepAngle = useMemo(() => {
    const totalItems = SWEETS_DATA.length;
    const introThreshold = 0.08;
    const sweetProgress = scrollProgress <= introThreshold ? 0 : Math.min(1, (scrollProgress - introThreshold) / (1 - introThreshold));
    const itemFraction = activeIndex / (totalItems - 1);
    const combinedFraction = sweetProgress > 0 ? (sweetProgress * 0.7 + itemFraction * 0.3) : itemFraction;
    return (combinedFraction - 0.5) * 64;
  }, [scrollProgress, activeIndex]);

  // Dynamic photo backdrop opacity: rich & visible on hero load (0.68), softening to 0.24 as individual sweets take stage
  const introRatio = Math.min(1, Math.max(0, scrollProgress / 0.08));
  const photoOpacity = 0.68 - introRatio * 0.44;
  const overlayWashOpacity = 0.55 + introRatio * 0.38;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      
      {/* 1. IMMEDIATE PLATTER PHOTO BACKDROP: Indian-desi-charcuterie-board-Piping-Pot-Curry_2.jpg */}
      <div className="absolute inset-0 z-0">
        <img
          src={SHOP_INFO.platterImage}
          alt={`${SHOP_INFO.name} Festive Sweet & Savoury Platter`}
          className="w-full h-full object-cover object-center scale-105 transition-all duration-500 ease-out"
          style={{
            opacity: photoOpacity,
            transform: `scale(${1.02 + scrollProgress * 0.05}) translateY(${scrollProgress * -20}px)`
          }}
        />
        {/* Soft light-blue & white surface gradient wash */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-white/70 via-sky-50/50 to-white/80 transition-opacity duration-500 pointer-events-none"
          style={{ opacity: overlayWashOpacity }}
        />
        {/* Subtle radial center highlight to keep foreground typography crisp */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72)_0%,rgba(240,249,255,0.45)_55%,rgba(248,250,252,0.85)_100%)] pointer-events-none" />
      </div>

      {/* 2. OVERLAY "SK SWEETS" BRAND WATERMARK & CONTACT LAYER (Reveals softly as user scrolls into sweets) */}
      <div 
        className="absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 text-center pointer-events-none z-1 w-full max-w-4xl px-4 transition-opacity duration-300"
        style={{
          opacity: Math.max(0, Math.min(0.35, (scrollProgress - 0.05) * 4))
        }}
      >
        <span className="block text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif-brand tracking-widest text-slate-800 uppercase">
          {SHOP_INFO.name}
        </span>
        <span className="block text-[10px] sm:text-xs font-semibold tracking-wider text-sky-800 uppercase mt-0.5">
          {SHOP_INFO.location} • Call / WhatsApp: {SHOP_INFO.phone}
        </span>
      </div>

      {/* Soft dynamic ambient glow tied to active sweet */}
      <div 
        className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[700px] sm:w-[950px] h-[380px] sm:h-[520px] rounded-full blur-[100px] sm:blur-[130px] transition-all duration-500 opacity-60 z-1"
        style={{
          background: `radial-gradient(circle, ${activeSweet.accent.glowColor} 0%, rgba(224, 242, 254, 0.55) 55%, rgba(248, 250, 252, 0) 75%)`
        }}
      />

      {/* Central Orbit Ring Arc Band (Reveals on scroll into sweets) */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] xs:w-[660px] xs:h-[660px] sm:w-[840px] sm:h-[840px] lg:w-[1000px] lg:h-[1000px] rounded-full pointer-events-none flex items-center justify-center z-1 transition-opacity duration-300"
        style={{
          opacity: Math.max(0, Math.min(1, (scrollProgress - 0.04) * 12))
        }}
      >
        
        <svg 
          viewBox="0 0 1000 1000" 
          className="w-full h-full transition-transform duration-500 ease-out"
          style={{
            transform: `rotate(${arcSweepAngle}deg)`,
          }}
        >
          <defs>
            <linearGradient id="orbitArcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={activeSweet.accent.arcGradient[0]} stopOpacity="0.85" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor={activeSweet.accent.arcGradient[1]} stopOpacity="0.95" />
            </linearGradient>

            <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Guiding subtle circle */}
          <circle 
            cx="500" 
            cy="500" 
            r="420" 
            fill="none" 
            stroke="#e0f2fe" 
            strokeWidth="1.2" 
            strokeDasharray="4 6" 
            opacity="0.8" 
          />

          {/* Primary Morphing Arc Track */}
          <path
            d="M 120 500 A 380 380 0 1 1 880 500"
            fill="none"
            stroke="url(#orbitArcGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#arcGlow)"
            className="transition-all duration-500"
          />

          {/* 5 Orbit Checkpoint Nodes on the arc */}
          {SWEETS_DATA.map((item, idx) => {
            const totalItems = SWEETS_DATA.length;
            const startAngleDeg = 195;
            const endAngleDeg = 345;
            const stepDeg = (endAngleDeg - startAngleDeg) / (totalItems - 1);
            const currentDeg = startAngleDeg + idx * stepDeg;
            const rad = (currentDeg * Math.PI) / 180;
            const radius = 380;
            const cx = 500 + radius * Math.cos(rad);
            const cy = 500 + radius * Math.sin(rad);

            const isCurrent = idx === activeIndex;

            return (
              <g 
                key={item.id} 
                className="pointer-events-auto cursor-pointer transition-transform duration-300"
                onClick={() => onSelectIndex(idx)}
              >
                {isCurrent && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="18"
                    fill="none"
                    stroke={item.accent.primary}
                    strokeWidth="2"
                    opacity="0.75"
                    className="animate-ping"
                  />
                )}

                <circle
                  cx={cx}
                  cy={cy}
                  r={isCurrent ? "12" : "6.5"}
                  fill="#ffffff"
                  stroke={isCurrent ? item.accent.primary : "#94a3b8"}
                  strokeWidth={isCurrent ? "3" : "1.8"}
                  className="transition-all duration-300"
                />

                {isCurrent && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="5"
                    fill={item.accent.primary}
                    className="transition-all duration-300"
                  />
                )}
              </g>
            );
          })}
        </svg>

      </div>

    </div>
  );
};
