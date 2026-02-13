import { create } from "zustand";

export const useNotifyStore = create((set) => ({

  message: "",
  type: "",

  showSuccess: (msg) => {
    set({ message: msg, type: "success" });

    setTimeout(() => {
      set({ message: "", type: "" });
    }, 3000);
  },

  showError: (msg) => {
    set({ message: msg, type: "error" });

    setTimeout(() => {
      set({ message: "", type: "" });
    }, 3000);
  },

  clear: () => set({ message: "", type: "" }),

}));
