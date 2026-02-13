import { useState } from "react";
import useUpload from "./useUpload";
import "./upload.css";

import { useAuthStore } from "../../../shared/store/authStore";
import { useNavigate } from "react-router-dom";

export default function UploadPage() {
  // ===== HOOK =====
  const { kirimExcel, sending, progress } = useUpload();

  const logout = useAuthStore((s) => s.logout);
  const nav = useNavigate();

  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // ===== LOGOUT =====
  const handleLogout = () => {
    logout();
    nav("/login");
  };

  // ===== FILE =====
  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  // ===== UI =====
  return (
    <div className="page">
      <div className="card">
        {/* LOGOUT */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

        <h1 className="title">Upload Excel</h1>

        {/* OVERLAY + PROGRESS */}
        {sending && (
          <div className="overlay">
            <div className="spinner"></div>

            <p>
              {progress < 100
                ? "Mengupload file..."
                : "Memproses data di server..."}
            </p>

            <div className="progress-box">
              <div
                className="progress-bar"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <p>{progress}%</p>
          </div>
        )}

        {/* DROP ZONE */}
        <label
          className={`drop ${isDragOver ? "active" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />

          <p>
            {file ? (
              <>
                📄 <b>{file.name}</b>
              </>
            ) : (
              "Drag & Drop file Excel ke sini"
            )}
          </p>

          <span className="browse">Browse Files</span>
        </label>

        {/* BUTTON */}
        <button
          className="submit-btn"
          onClick={() => kirimExcel(file)}
          disabled={sending || !file}
        >
          {sending ? "Mengirim..." : "Kirim Excel"}
        </button>
      </div>
    </div>
  );
}
