import { create } from "zustand";

interface darkMode {
  isDark: boolean;
  togleDarkMode: () => void;
}

const useDarkMode = create<darkMode>((set) => ({
  isDark: false,
  togleDarkMode: () => set((state) => ({ isDark: !state.isDark })),
}));

export default useDarkMode;
