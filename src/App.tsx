import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { Sparkles, MapPin, Phone, MessageCircle, ArrowUp } from 'lucide-react';

import { SWEETS_DATA, SweetItem, SHOP_INFO } from './data/sweetsData';
import { Navbar } from './components/Navbar';
import { IntroHero } from './components/IntroHero';
import { OrbitArcBackground } from './components/OrbitArcBackground';
import { ShowcaseStage } from './components/ShowcaseStage';
import { ItemCard } from './components/ItemCard';
import { NavigationControls } from './components/NavigationControls';
import { DeepDetailsSection } from './components/DeepDetailsSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Likes dictionary
  const [likesState, setLikesState] = useState<Record<string, { count: number; liked: boolean }>>(() => {
    const initial: Record<string, { count: number; liked: boolean }> = {};
    SWEETS_DATA.forEach((s) => {
      initial[s.id] = { count: 320 + s.index * 45, liked: false };
    });
    return initial;
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const showcaseViewportRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimeoutRef = useRef<number | null>(null);

  // Active Sweet
  const activeSweet = SWEETS_DATA[activeIndex] || SWEETS_DATA[0];

  // Navigate to an index strictly bounded without loop-back jumps
  const goToIndex = useCallback((index: number) => {
    const targetIdx = Math.max(0, Math.min(SWEETS_DATA.length - 1, index));
    setActiveIndex(targetIdx);

    if (!scrollContainerRef.current) return;

    const trigger = ScrollTrigger.getById('sweets-showcase-pin');
    if (trigger) {
      isProgrammaticScrollRef.current = true;
      if (programmaticTimeoutRef.current) {
        window.clearTimeout(programmaticTimeoutRef.current);
      }

      // Center the scroll position inside the target item's band (past the 0.08 intro threshold)
      const introThreshold = 0.08;
      const totalItems = SWEETS_DATA.length;
      const bandSize = (1 - introThreshold) / totalItems;
      const targetFraction = introThreshold + (targetIdx + 0.5) * bandSize;
      const targetScroll = trigger.start + targetFraction * (trigger.end - trigger.start);

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });

      programmaticTimeoutRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 500);
    }
  }, []);

  const handleNext = useCallback(() => {
    if (activeIndex < SWEETS_DATA.length - 1) {
      goToIndex(activeIndex + 1);
    }
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      goToIndex(activeIndex - 1);
    }
  }, [activeIndex, goToIndex]);

  // Smooth scroll down to the deep details section
  const scrollToDeepDetails = () => {
    const elem = document.getElementById('deep-details-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Like toggle handler
  const handleToggleLike = useCallback((sweetId: string) => {
    setLikesState((prev) => {
      const cur = prev[sweetId] || { count: 350, liked: false };
      const nextLiked = !cur.liked;
      const nextCount = nextLiked ? cur.count + 1 : cur.count - 1;

      if (nextLiked) {
        try {
          confetti({
            particleCount: 24,
            spread: 45,
            origin: { y: 0.55 },
            colors: ['#0284c7', '#38bdf8', '#60a5fa'],
          });
        } catch {
          // ignore
        }
      }

      return {
        ...prev,
        [sweetId]: { count: nextCount, liked: nextLiked },
      };
    });
  }, []);

  // GSAP ScrollTrigger Setup: Pinned Showcase with 5 Equal Bands (0 to 4 reliable scroll reach)
  useEffect(() => {
    const container = scrollContainerRef.current;
    const viewport = showcaseViewportRef.current;

    if (!container || !viewport) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'sweets-showcase-pin',
        trigger: container,
        start: 'top top',
        end: '+=380%', // Comfortable vertical scroll travel
        pin: viewport,
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);

          if (!isProgrammaticScrollRef.current) {
            const introThreshold = 0.08;
            if (self.progress <= introThreshold) {
              // During initial intro load, keep index 0 ready
              setActiveIndex(0);
            } else {
              // Map remaining range [0.08 .. 1.00] across all 5 sweets equally
              const activeProgress = (self.progress - introThreshold) / (1 - introThreshold);
              const totalItems = SWEETS_DATA.length; // 5
              const rawBand = Math.floor(activeProgress * totalItems);
              const calculatedIndex = Math.min(totalItems - 1, Math.max(0, rawBand));

              setActiveIndex((prevIdx) => {
                if (prevIdx !== calculatedIndex) {
                  return calculatedIndex;
                }
                return prevIdx;
              });
            }
          }
        },
      });

      // Refresh ScrollTrigger to ensure accurate layout metrics
      ScrollTrigger.refresh();
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToIndex(SWEETS_DATA.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, goToIndex]);

  // Touch swipe gesture support for mobile viewports
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartPos.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const deltaX = endX - touchStartPos.current.x;
    const deltaY = endY - touchStartPos.current.y;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext(); // swipe left -> next (bounded)
      } else {
        handlePrev(); // swipe right -> prev (bounded)
      }
    }
    touchStartPos.current = null;
  };

  const currentLikes = likesState[activeSweet.id] || { count: 350, liked: false };

  return (
    <div 
      className="relative min-h-screen bg-slate-50 text-slate-800 selection:bg-sky-200 selection:text-sky-900 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      
      {/* Top Glass Navbar */}
      <Navbar 
        activeSweet={activeSweet} 
        isSweetsVisible={scrollProgress > 0.07} 
      />

      {/* PINNED HERO SHOWCASE STAGE (Immediate Visual Entry with Platter Backdrop) */}
      <section 
        ref={scrollContainerRef}
        className="relative w-full"
        style={{ height: '420vh' }}
      >
        <div 
          ref={showcaseViewportRef}
          className="relative w-full h-[100dvh] overflow-hidden flex flex-col justify-between pt-14 sm:pt-16 pb-2 sm:pb-3"
        >
          {/* Dynamic Platter Backdrop + Morphing Orbit Arc + Selva Sweets Overlay Text */}
          <OrbitArcBackground
            activeSweet={activeSweet}
            activeIndex={activeIndex}
            scrollProgress={scrollProgress}
            onSelectIndex={goToIndex}
          />

          {/* INTRO HERO: Prominent Selva Sweets greeting on initial load; smoothly fades out on scroll */}
          <IntroHero
            onStartExploring={() => goToIndex(0)}
            scrollProgress={scrollProgress}
          />

          {/* Center Stage: BIG Featured Sweet + Compact 4-Line Story Card */}
          {/* Strictly hidden on initial load; reveals smoothly as user scrolls past 0.05 */}
          <div 
            className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 flex-1 flex flex-col justify-center my-auto overflow-y-auto lg:overflow-visible scrollbar-none py-1 transition-all duration-300"
            style={{
              opacity: Math.max(0, Math.min(1, (scrollProgress - 0.05) / 0.04)),
              transform: `translateY(${Math.max(0, (0.09 - scrollProgress) * 50)}px)`,
              pointerEvents: scrollProgress < 0.07 ? 'none' : 'auto',
            }}
          >
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-6 lg:gap-8 items-center">
              
              {/* Left Column: BIG Hero Sweet Visual with 3D Depth & Glide */}
              <div className="lg:col-span-6 flex items-center justify-center order-1">
                <ShowcaseStage
                  activeSweet={activeSweet}
                  activeIndex={activeIndex}
                  scrollProgress={scrollProgress}
                  onSelectIndex={goToIndex}
                  isLiked={currentLikes.liked}
                  likesCount={currentLikes.count}
                  onToggleLike={() => handleToggleLike(activeSweet.id)}
                />
              </div>

              {/* Right Column: 4-Line Story Card Synchronized in 3D */}
              <div className="lg:col-span-6 flex items-center justify-center order-2">
                <ItemCard
                  sweet={activeSweet}
                  scrollProgress={scrollProgress}
                  isLiked={currentLikes.liked}
                  likesCount={currentLikes.count}
                  onToggleLike={() => handleToggleLike(activeSweet.id)}
                  onScrollToDetails={scrollToDeepDetails}
                />
              </div>

            </div>

            {/* Bottom Anchored Controller Bar */}
            <div className="order-3 mt-1 sm:mt-2">
              <NavigationControls
                activeIndex={activeIndex}
                onSelectIndex={goToIndex}
                onPrev={handlePrev}
                onNext={handleNext}
                scrollProgress={scrollProgress}
              />
            </div>

          </div>

          {/* Bottom Progress Line */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200/50 z-30 transition-opacity duration-300"
            style={{
              opacity: scrollProgress > 0.06 ? 1 : 0
            }}
          >
            <div 
              className="h-full transition-all duration-300 ease-out"
              style={{
                width: `${Math.max(5, Math.min(100, ((scrollProgress - 0.08) / 0.92) * 100))}%`,
                background: `linear-gradient(90deg, ${activeSweet.accent.arcGradient[0]}, ${activeSweet.accent.arcGradient[1]})`
              }}
            />
          </div>

        </div>
      </section>

      {/* BOTTOM DEEP WEB-PAGE DETAIL PANEL (Overview, Ingredients, Kitchen Note Tabs) */}
      <DeepDetailsSection
        sweet={activeSweet}
        isLiked={currentLikes.liked}
        likesCount={currentLikes.count}
        onToggleLike={() => handleToggleLike(activeSweet.id)}
      />

      {/* Minimal Footer */}
      <footer className="relative z-20 bg-slate-100 border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            © {new Date().getFullYear()} <strong>{SHOP_INFO.name}</strong>, {SHOP_INFO.location}. Phone: <strong>{SHOP_INFO.phone}</strong>
          </div>
          <button
            onClick={() => goToIndex(0)}
            className="flex items-center gap-1 text-sky-700 hover:text-sky-900 font-semibold transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top Showcase</span>
          </button>
        </div>
      </footer>

    </div>
  );
}

export default App;
