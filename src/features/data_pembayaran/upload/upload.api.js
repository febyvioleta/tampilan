import api from "../../../shared/api/client";

export const uploadTransaksi = (formData, onProgress) => {
  return api.post("/sync-transaksi", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (e) => {
      if (!e.total) return;

      const percent = Math.round((e.loaded * 100) / e.total);

      if (onProgress) onProgress(percent);
    },
  });
};
