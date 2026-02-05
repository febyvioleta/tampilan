const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// ✅ API UNTUK TERIMA DATA EXCEL
app.post("/api/upload-excel", (req, res) => {
  const data = req.body;

  console.log("Data masuk dari React:");
  console.log(data);

  res.json({
    success: true,
    message: "Data Excel berhasil diterima API",
    totalData: data.length,
  });
});

// jalankan server
app.listen(3000, () => {
  console.log("✅ API jalan di http://localhost:3000");
});
