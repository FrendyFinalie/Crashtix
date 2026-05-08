// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());

// // TEST ROUTE
// app.get("/", (req, res) => {
//   res.send("Server AI jalan 🚀");
// });

// // ROUTE AI
// app.post("/ai", async (req, res) => {
//   console.log("MASUK ROUTE /ai");
//   console.log("REQUEST MASUK:", req.body);
//   try {
//     const { message, type } = req.body;

//     if (!message) {
//       return res.json({ result: "Input tidak boleh kosong!" });
//     }

//     const promptTemplates = {
//       ringkas: `Ringkas materi berikut:\n${message}`,
//       simple: `Jelaskan dengan bahasa sederhana:\n${message}`,
//       detail: `Jelaskan secara detail:\n${message}`,
//       contoh: `Berikan contoh soal dari:\n${message}`,
//       pembahasan: `Jelaskan pembahasan soal:\n${message}`,
//       latihan: `Buat soal latihan:\n${message}`,
//       quiz: `Buat quiz dari:\n${message}`,
//       mindmap: `Buat mindmap teks:\n${message}`,
//       poin: `Ambil poin penting:\n${message}`,
//       tanya: `Jawab pertanyaan:\n${message}`,
//       parafrase: `Parafrase kalimat:\n${message}`,
//       grammar: `Perbaiki grammar:\n${message}`,
//       translate: `Terjemahkan ke Inggris:\n${message}`,
//       essay: `Buat essay:\n${message}`,
//       kesimpulan: `Buat kesimpulan:\n${message}`,
//       pembuka: `Buat pembuka presentasi:\n${message}`,
//       penutup: `Buat penutup presentasi:\n${message}`,
//       todo: `Buat to-do list dari:\n${message}`,
//       rencana: `Buat rencana belajar:\n${message}`,
//       jadwal: `Buat jadwal belajar:\n${message}`,
//       tips: `Berikan tips belajar efektif`,
//       motivasi: `Berikan motivasi belajar`,
//       singkat: `Ringkas dalam 1 kalimat:\n${message}`,
//     };

//     const prompt = promptTemplates[type] || message;

//     // ===============================
//     // 🔥 BAGIAN API GEMINI (INI YANG PENTING)
//     // ===============================
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [{ text: prompt }],
//             },
//           ],
//         }),
//       },
//     );

//     const textResponse = await response.text();
//     console.log("RAW RESPONSE:", textResponse);

//     let data;
//     try {
//       data = JSON.parse(textResponse);
//     } catch (e) {
//       console.log("JSON ERROR:", e.message);
//       return res.json({ result: "Response bukan JSON 😢" });
//     }

//     // DEBUG
//     console.log("DATA GEMINI:", data);

//     // Menangkap pesan error asli dari Gemini jika ada masalah (misal: API Key salah, Limit habis)
//     if (data.error) {
//       return res.json({ result: `Error API Gemini: ${data.error.message}` });
//     }

//     const result =
//       data.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "Error mengambil hasil AI. (Mungkin diblokir oleh filter keamanan)";

//     res.json({ result });
//   } catch (error) {
//     console.log("ERROR:", error);
//     res.json({ result: "Error dari AI 😢" });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server jalan di http://localhost:${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server AI jalan 🚀");
});

// ROUTE AI
app.post("/ai", async (req, res) => {
  console.log("MASUK ROUTE /ai");
  console.log("REQUEST:", req.body);

  try {
    const { message, type } = req.body;

    if (!message) {
      return res.json({ result: "Input tidak boleh kosong!" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({ result: "API KEY tidak ditemukan di .env 😢" });
    }

    const promptTemplates = {
      ringkas: `Ringkas materi berikut:\n${message}`,
      simple: `Jelaskan dengan bahasa sederhana:\n${message}`,
      detail: `Jelaskan secara detail:\n${message}`,
      contoh: `Berikan contoh soal dari:\n${message}`,
      pembahasan: `Jelaskan pembahasan soal:\n${message}`,
      latihan: `Buat soal latihan:\n${message}`,
      quiz: `Buat quiz dari:\n${message}`,
      mindmap: `Buat mindmap teks:\n${message}`,
      poin: `Ambil poin penting:\n${message}`,
      tanya: `Jawab pertanyaan:\n${message}`,
      parafrase: `Parafrase kalimat:\n${message}`,
      grammar: `Perbaiki grammar:\n${message}`,
      translate: `Terjemahkan ke Inggris:\n${message}`,
      essay: `Buat essay:\n${message}`,
      kesimpulan: `Buat kesimpulan:\n${message}`,
      pembuka: `Buat pembuka presentasi:\n${message}`,
      penutup: `Buat penutup presentasi:\n${message}`,
      todo: `Buat to-do list dari:\n${message}`,
      rencana: `Buat rencana belajar:\n${message}`,
      jadwal: `Buat jadwal belajar:\n${message}`,
      tips: `Berikan tips belajar efektif`,
      motivasi: `Berikan motivasi belajar`,
      singkat: `Ringkas dalam 1 kalimat:\n${message}`,
    };

    const prompt = promptTemplates[type] || message;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      },
    );

    const data = await response.json();

    console.log("DATA GEMINI:", data);

    if (data.error) {
      return res.json({
        result: `❌ Error Gemini: ${data.error.message}`,
      });
    }

    const result =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "⚠️ Tidak ada hasil dari AI";

    res.json({ result });
  } catch (error) {
    console.log("ERROR:", error.message);
    res.json({ result: "Error server 😢" });
  }
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
