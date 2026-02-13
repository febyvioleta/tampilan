import api from "../../../shared/api/client";

export const getResultPelanggan = async () => {
  const res = await api.get("/result-pelanggan");
  return res.data;
};
