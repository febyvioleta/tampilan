import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";


export default function ProtectRoute({ children }) {

  const token = useAuthStore((s) => s.token);

  // 🔐 CEK TOKEN DARI LOCALSTORAGE JUGA
  const isLoggedIn = !!token || !!localStorage.getItem("token");


  // ❌ BELUM LOGIN
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }


  // ✅ SUDAH LOGIN
  return children;
}
