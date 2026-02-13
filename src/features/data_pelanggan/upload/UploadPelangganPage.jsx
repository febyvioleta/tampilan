import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadPelanggan } from "./upload.api";
import { useUploadStore } from "../../../shared/store/uploadStore";
import "./upload.css";

export default function UploadPelangganPage() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const setResult = useUploadStore((s) => s.setResult);

  const handleUpload = async () => {
    if (!file) return alert("Pilih file dulu");

    try {
      const res = await uploadPelanggan(file);
      setResult(res);
      navigate("/pelanggan/result");
    } catch (err) {
      alert("Upload gagal");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Data Pelanggan</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <br /><br />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
