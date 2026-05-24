import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      coins: 0,
      activeTheme: 'gothic', // 'gothic', 'modern-jp', 'post-apocalyptic'
      unlockedThemes: ['gothic'],

      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      unlockTheme: (themeId) => set((state) => ({
        unlockedThemes: state.unlockedThemes.includes(themeId) 
          ? state.unlockedThemes 
          : [...state.unlockedThemes, themeId]
      })),

      setActiveTheme: (themeId) => set(() => ({ activeTheme: themeId })),
    }),
    {
      name: 'sprout-storage', // unique name for localStorage key
    }
  )
);
