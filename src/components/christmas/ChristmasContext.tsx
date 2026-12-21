'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const ChristmasContext = createContext({ festiveEnabled: true });

export function ChristmasThemeProvider({ children }: { children: React.ReactNode }) {
  const [festiveEnabled, setFestiveEnabled] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setFestiveEnabled(!motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  return (
    <ChristmasContext.Provider value={{ festiveEnabled }}>
      {children}
    </ChristmasContext.Provider>
  );
}

export function useChristmasTheme() {
  return useContext(ChristmasContext);
}
