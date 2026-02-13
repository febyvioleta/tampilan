import { useState } from "react";
import useAuth from "./useAuth";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function LoginPage() {

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const { login, loading } = useAuth();

  const navigate = useNavigate();


  // ================= HANDLE SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // ✅ VALIDASI
    if (!form.username || !form.password) {
      setError("Username dan password wajib diisi");
      return;
    }

    try {

      await login(form);

      // ✅ LOGIN BERHASIL → KE DASHBOARD
      navigate("/", { replace: true });

    } catch (err) {

      setError(
        err?.response?.data?.message ||
        "Username atau password salah"
      );

    }
  };


  // ================= UI =================

  return (
    <div className="login-page">

      <div className="login-card">

        <h1 className="login-title">
          Login
        </h1>


        {/* FORM */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <input
            placeholder="Username"
            value={form.username}
            autoFocus
            onChange={(e) =>
              setForm({
                ...form,
                username: e.target.value
              })
            }
          />


          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />


          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >

            {loading ? "Loading..." : "Login"}

          </button>


          {/* ERROR */}
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

        </form>

      </div>

    </div>
  );
}
