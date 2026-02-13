import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../features/auth/LoginPage";

// ===== DATA PEMBAYARAN =====
import UploadPage from "../features/data_pembayaran/upload/UploadPage";
import ResultPage from "../features/data_pembayaran/result/ResultPage";
import EditFailedPage from "../features/data_pembayaran/result/EditFailedPage";

// ===== DATA PELANGGAN =====
import UploadPelangganPage from "../features/data_pelanggan/upload/UploadPelangganPage";
import ResultPelangganPage from "../features/data_pelanggan/result/ResultPelangganPage";

import ProtectRoute from "../shared/components/ProtectRoute";

export default function Router() {
  return (
    <Routes>
      {/* ================= LOGIN ================= */}
      <Route path="/login" element={<LoginPage />} />

      {/* ================= DATA PEMBAYARAN ================= */}
      <Route
        path="/"
        element={
          <ProtectRoute>
            <UploadPage />
          </ProtectRoute>
        }
      />

      <Route
        path="/result"
        element={
          <ProtectRoute>
            <ResultPage />
          </ProtectRoute>
        }
      />

      <Route
        path="/edit-failed"
        element={
          <ProtectRoute>
            <EditFailedPage />
          </ProtectRoute>
        }
      />

      {/* ================= DATA PELANGGAN ================= */}
      <Route
        path="/pelanggan/upload"
        element={
          <ProtectRoute>
            <UploadPelangganPage />
          </ProtectRoute>
        }
      />

      <Route
        path="/pelanggan/result"
        element={
          <ProtectRoute>
            <ResultPelangganPage />
          </ProtectRoute>
        }
      />

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
