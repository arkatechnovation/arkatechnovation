'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface ChristmasContextValue {
  festiveEnabled: boolean;
  toggleFestive: () => void;
}

const ChristmasContext = createContext<ChristmasContextValue>({
  festiveEnabled: true,
  toggleFestive: () => {},
});

const STORAGE_KEY = 'arka-christmas-theme-2026';

export function ChristmasThemeProvider({ children }: { children: React.ReactNode }) {
  const [festiveEnabled, setFestiveEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        setFestiveEnabled(saved === 'true');
        return;
      }
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setFestiveEnabled(false);
      }
    } catch {
      // Ignore storage/matchMedia errors in restricted environments
    }
  }, []);

  const toggleFestive = () => {
    setFestiveEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <ChristmasContext.Provider value={{ festiveEnabled, toggleFestive }}>
      {children}
    </ChristmasContext.Provider>
  );
}

export function useChristmasTheme() {
  return useContext(ChristmasContext);
}
