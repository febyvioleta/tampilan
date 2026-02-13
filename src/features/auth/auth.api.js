import api from "../../shared/api/client";

export const loginRequest = (payload) => {
  return api.post("/login", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};
