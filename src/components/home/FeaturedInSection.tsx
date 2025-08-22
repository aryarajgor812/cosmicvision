"use client";

import { useRef, useEffect, useCallback } from "react";

const features = [
  { name: "Vogue India" },
  { name: "Harper's Bazaar" },
  { name: "Brides Today" },
  { name: "GQ India" },
  { name: "Elle India" },
  { name: "Femina" },
  { name: "WeddingSutra" },
  { name: "The Knot" },
  { name: "Condé Nast Traveller" },
];

export default function FeaturedInSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const startAnimation = useCallback(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    let isAnimating = true;
    const scrollSpeed = 0.5;
    let lastTime = 0;
    const targetFPS = 60;
    const frameInterval = 1000 / targetFPS;

    const scroll = (currentTime: number = 0) => {
      if (!isAnimating) return;

      if (currentTime - lastTime < frameInterval) {
        animationFrameId = requestAnimationFrame(scroll);
        return;
      }

      lastTime = currentTime;
      scrollPosition += scrollSpeed;

      if (scrollContainer.firstChild && scrollPosition >= (scrollContainer.firstChild as HTMLElement).offsetWidth + 24) {
        scrollPosition = 0;
        const firstChild = scrollContainer.firstChild as HTMLElement;
        scrollContainer.appendChild(firstChild);
      }

      scrollContainer.style.transform = `translateX(-${scrollPosition}px)`;
      animationFrameId = requestAnimationFrame(scroll);
    };

    const handleMouseEnter = () => isAnimating = false;
    const handleMouseLeave = () => {
      isAnimating = true;
      animationFrameId = requestAnimationFrame(scroll);
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    scroll();

    return () => {
      isAnimating = false;
      cancelAnimationFrame(animationFrameId);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave',handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const cleanup = startAnimation();
    return cleanup;
  }, [startAnimation]);

  return (
    <section className="py-12 bg-brand-background border-t border-b border-brand-secondary/20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl font-cinzel text-brand-text mb-8">As Featured In</h2>
        <div className="overflow-hidden relative">
          <div
            ref={scrollContainerRef}
            className="flex items-center space-x-12 py-4"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex-shrink-0"
              >
                <span className="text-xl font-raleway text-brand-text/80">{feature.name}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-brand-background to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-brand-background to-transparent z-10" />
        </div>
      </div>
    </section>
  );
}
