export default function KirimButton() {
  const kirimData = async () => {
    try {
      const response = await fetch("http://103.178.12.199:6000/sync-transaksi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama: "Feby",
          jumlah: 10000,
        }),
      });

      const result = await response.json();
      alert("Data berhasil dikirim!");
      console.log(result);
    } catch (error) {
      alert("Gagal kirim data");
      console.error(error);
    }
  };

  return (
    <button
      onClick={kirimData}
      className="bg-green-500 text-white px-6 py-2 rounded-lg"
    >
      Kirim Data
    </button>
  );
}
