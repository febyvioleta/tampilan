import api from "../../../shared/api/client";

export const uploadPelanggan = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/upload-pelanggan", formData);
  return res.data;
};
