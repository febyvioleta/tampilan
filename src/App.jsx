import { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [sending, setSending] = useState(false);

  /* ================= HANDLE FILE ================= */
  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  /* ================= KIRIM FILE ================= */
  const kirimExcel = async () => {
    if (!file) {
      alert("❗ Pilih file Excel dulu");
      return;
    }

    setSending(true);

    try {
      const formData = new FormData();
      formData.append("file", file); // ⬅️ kirim FILE asli

      const res = await fetch("http://103.178.12.199:6000/sync-transaksi", {
        method: "POST",
        body: formData, // ⬅️ multipart/form-data
      });

      if (!res.ok) throw new Error("Upload gagal");

      alert("✅ Excel berhasil dikirim ke server");
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("❌ Gagal kirim Excel");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Upload Excel</h1>
        {sending && (
  <div className="overlay">
    <div className="spinner"></div>
    <p>Memproses data, mohon tunggu...</p>
  </div>
)}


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

        <button
          className="submit-btn"
          onClick={kirimExcel}
          disabled={sending || !file}
        >
          {sending ? "Mengirim..." : "Kirim Excel"}
        </button>
      </div>
    </div>
  );
}
