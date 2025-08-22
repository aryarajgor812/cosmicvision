"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface AnimationContextType {
  hasHeroAnimationPlayed: boolean;
  setHeroAnimationPlayed: (played: boolean) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [hasHeroAnimationPlayed, setHeroAnimationPlayed] = useState(false);

  return (
    <AnimationContext.Provider value={{ hasHeroAnimationPlayed, setHeroAnimationPlayed }}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation() {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
}
