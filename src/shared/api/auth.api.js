import client from "../../shared/api/client";

export const loginRequest = (payload) =>
  client.post("/login", payload);
