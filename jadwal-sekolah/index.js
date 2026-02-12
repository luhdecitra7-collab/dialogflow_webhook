const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Data jadwal
const jadwal = {
  senin: [
    { waktu: "08:10 - 09:30", mapel: "agama hindu" },
    { waktu: "09:30 - 15:00", mapel: "dasar dasar akuntansi" }
  ],
  selasa: [
    { waktu: "08:00 - 09:00", mapel: "pjok" },
    { waktu: "08:00 - 09:00", mapel: "matematika" },
    { waktu: "09:00 - 10:00", mapel: "ipas" }
  ],
   rabu: [
    { waktu: "08:10 - 09:30", mapel: " sejarah" },
    { waktu: "09:30 - 15:00", mapel: "  dasar dasar akuntansi" },
    {  waktu: "08:10 - 09:30", mapel: " kka" },
  ],
   kamis: [
    { waktu: "08:10 - 09:30", mapel: " b.indonesia" },
    { waktu: "09:30 - 15:00", mapel: "  informatika" },
    { waktu: "08:10 - 09:30", mapel: " b.inggris" },
    { waktu: "08:10 - 09:30", mapel: " bk" },
  ],
   jumat: [
    { waktu: "08:10 - 09:30", mapel: " seni budaya" },
    { waktu: "09:30 - 15:00", mapel: "  pkn" },
    { waktu: "08:10 - 09:30", mapel: "  b.indonesia" },
    { waktu: "08:10 - 09:30", mapel: "  b.bali" },
    { waktu: "08:10 - 09:30", mapel: "  matematika" },
  ]
};

// Endpoint webhook untuk fulfillment
app.post("/webhook", (req, res) => {

  const hari = req.body.queryResult.parameters.hari?.toLowerCase();

  if (!hari || !jadwal[hari]) {
    return res.json({
      fulfillmentText: "Maaf, jadwal untuk hari tersebut tidak ditemukan."
    });
  }

  let responseText = `Jadwal hari ${hari}:\n`;

  jadwal[hari].forEach(item => {
    responseText += `${item.waktu} - ${item.mapel}\n`;
  });

  res.json({
    fulfillmentText: responseText
  });
});

app.get("/", (req, res) => {
  res.send("Webhook Jadwal Aktif");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
