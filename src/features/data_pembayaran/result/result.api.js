import api from "../../../shared/api/client";

export const getResult = () => {
  return api.get("/data-transaksi");
};
