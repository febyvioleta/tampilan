import { useUploadStore } from "../../../shared/store/uploadStore";
import "./result.css";

export default function ResultPelangganPage() {
  const result = useUploadStore((s) => s.result);

  if (!result) {
    return <h3>Belum ada data pelanggan di-upload</h3>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Hasil Upload Data Pelanggan</h2>

      <p>Berhasil: {result?.Berhasil}</p>
      <p>Gagal: {result?.Gagal}</p>

      <h3>Detail Berhasil</h3>
      <pre>{JSON.stringify(result["Detail Berhasil"], null, 2)}</pre>

      <h3>Detail Gagal</h3>
      <pre>{JSON.stringify(result["Detail Gagal"], null, 2)}</pre>
    </div>
  );
}
