import { create } from "zustand";

interface Count {
  count: number;
  increaseCounter: () => void;
  decreaseCounter: () => void;
}

const useCounter = create<Count>((set) => ({
  count: 0,
  increaseCounter: () =>
    set((state) => {
      if (state.count >= 10) return state;
      return { count: state.count + 1 };
    }),
  decreaseCounter: () =>
    set((state) => {
      if (state.count <= 0) return state;
      return { count: state.count - 1 };
    }),
}));

export default useCounter;
