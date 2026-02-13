import { create } from "zustand";

export const useUploadStore = create((set) => ({

  result: null,

  setResult: (data) =>
    set((state) => ({
      result:
        typeof data === "function"
          ? data(state.result)
          : data
    })),

  clearResult: () => set({ result: null }),

}));
