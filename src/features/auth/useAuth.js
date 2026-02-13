import { useState } from "react";
import { loginRequest } from "./auth.api";
import { useAuthStore } from "../../shared/store/authStore";

export default function useAuth() {
  const [loading, setLoading] = useState(false);

  const loginStore = useAuthStore();

  const login = async (data) => {
    setLoading(true);

    try {
      const res = await loginRequest(data);

      // 👇 SIMPAN TOKEN
      loginStore.login(res.data.token, res.data.user);

    } finally {
      setLoading(false);
    }
  };

  return { login, loading };
}
