import { create } from "zustand";


export const useAuthStore = create((set) => ({

  // ===== INIT FROM LOCAL STORAGE =====

  token: localStorage.getItem("token") || null,

  user: (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })(),


  // ===== LOGIN =====

  login: (token, user) => {

    localStorage.setItem("token", token);

    localStorage.setItem("user", JSON.stringify(user));


    set({
      token,
      user,
    });
  },


  // ===== LOGOUT =====

  logout: () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");


    set({
      token: null,
      user: null,
    });
  },


  // ===== CHECK LOGIN =====

  isLoggedIn: () => {

    return !!localStorage.getItem("token");
  },

}));
