// src/store/themeStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set, get) => ({
      // State
      theme: 'light', // 'light' or 'dark'
      
      // Actions
      toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
      },
      
      setTheme: (theme) => {
        set({ theme });
      },
    }),
    {
      name: 'theme-storage', // localStorage key
    }
  )
);