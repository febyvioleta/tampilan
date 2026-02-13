import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { uploadTransaksi } from "./upload.api";

import { useUploadStore } from "../../../shared/store/uploadStore";
import { useNotifyStore } from "../../../shared/store/notifyStore";

export default function useUpload() {
  const [sending, setSending] = useState(false);

  const [progress, setProgress] = useState(0);

  const navigate = useNavigate();

  const setResult = useUploadStore((s) => s.setResult);

  const notify = useNotifyStore();

  const kirimExcel = async (file) => {
    if (!file) {
      notify.showError("❌ File belum dipilih");
      return;
    }

    setSending(true);

    setProgress(0);

    try {
      const formData = new FormData();

      formData.append("file", file);

      const res = await uploadTransaksi(formData, (p) => {
        // Batasi max 95% saat upload
        if (p < 95) {
          setProgress(p);
        }
      });

      // simpan hasil backend
      setResult(res.data);

      // proses server selesai
      setProgress(100);

      notify.showSuccess("✅ Upload berhasil");

      // pindah ke result
      setTimeout(() => {
        navigate("/result");
      }, 600);
    } catch (err) {
      console.error(err);

      const msg = err.response?.data?.error || "❌ Upload gagal";

      notify.showError(msg);
    } finally {
      setSending(false);
    }
  };

  return {
    kirimExcel,
    sending,
    progress,
  };
}
