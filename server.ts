import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI lazily or with fallbacks
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System instruction for EcoAI Advisor
const SYSTEM_INSTRUCTION = `Anda adalah "EcoAdvisor AI" dari EcoVolt Indonesia — konsultan pintar untuk Kampanye Hemat Energi & Green Tech Nasional.
Tugas Anda:
1. Memberikan konsultasi gratis seputar efisiensi energi rumah tangga, perkantoran, dan industri kecil.
2. Menjelaskan cara mengurangi konsumsi listrik (misal: aturan suhu AC 24-25°C, mencabut steker vampir, penggunaan sensor pintar & lampu LED).
3. Memberikan perhitungan estimasi penghematan dalam Rupiah (Rp) dan persentase tagihan PLN.
4. Menjelaskan manfaat dan perhitungan ROI sistem Pembangkit Listrik Tenaga Surya (PLTS Atap) & mikro-turbin angin.
5. Merekomendasikan perangkat Green Tech seperti Smart Plug, Sakelar Otomatis IoT, Smart Thermostat, dan Lampu LED Ultra-Efisiensi.
6. Berkomunikasi dengan bahasa Indonesia yang ramah, jelas, berwawasan, dan memotivasi hidup ramah lingkungan. Format teks dengan poin-poin yang mudah dibaca.`;

// API route for Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userProfile } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Daftar pesan tidak valid." });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Intelligent fallback responses when API key is not yet set
      const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
      let fallbackReply = "Terima kasih telah berkonsultasi dengan EcoAdvisor AI! ";

      if (lastUserMsg.includes("ac") || lastUserMsg.includes("pendingin")) {
        fallbackReply += "Penggunaan AC menyumbang hingga 50% tagihan listrik rumah. Atur suhu optimal pada 24°C-25°C dan gunakan mode Eco/Inverter untuk menghemat hingga 30% konsumsi kWh harian Anda.";
      } else if (lastUserMsg.includes("solar") || lastUserMsg.includes("surya") || lastUserMsg.includes("panel")) {
        fallbackReply += "Instalasi PLTS Atap (Solar Panel) 1-2 kWp dapat memangkas tagihan listrik PLN bulanan antara 40% hingga 70%, dengan masa pengembalian investasi (ROI) sekitar 4-6 tahun dan usia panel hingga 25 tahun.";
      } else if (lastUserMsg.includes("led") || lastUserMsg.includes("lampu")) {
        fallbackReply += "Mengganti lampu pijar/CFL ke LED Smart hemat daya memangkas konsumsi pencahayaan hingga 85% dan bertahan hingga 25.000 jam pemakaian.";
      } else if (lastUserMsg.includes("tagihan") || lastUserMsg.includes("biaya") || lastUserMsg.includes("hemat")) {
        fallbackReply += "Langkah termudah menghemat tagihan: 1) Ganti seluruh lampu ke LED, 2) Gunakan Smart Plug untuk memutus daya standby (vampir listrik), 3) Bersihkan filter AC rutin setiap bulan.";
      } else {
        fallbackReply += "Kami siap membantu Anda menghitung potensi hemat listrik dan memilih teknologi ramah lingkungan yang paling cocok untuk kebutuhan rumah Anda. Apa jenis peralatan listrik yang paling sering digunakan di rumah Anda?";
      }

      return res.json({
        reply: fallbackReply,
        source: "fallback",
      });
    }

    // Prepare prompt with chat context
    const conversationContext = messages
      .map((m: { role: string; content: string }) => `${m.role === "user" ? "Pengguna" : "EcoAdvisor"}: ${m.content}`)
      .join("\n\n");

    const profileContext = userProfile
      ? `\nInformasi Pengguna: Tagihan Listrik Bulanan: ${userProfile.monthlyBill || "Tidak disebut"}, Daya: ${userProfile.powerRating || "1300-2200 VA"}`
      : "";

    const fullPrompt = `${profileContext}\n\nRiwayat Percakapan:\n${conversationContext}\n\nBerikan balasan langsung dari EcoAdvisor:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Mohon maaf, saya belum dapat memproses jawaban saat ini. Silakan tanyakan kembali.";
    return res.json({ reply, source: "gemini" });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    return res.status(500).json({
      error: "Gagal memproses konsultasi AI.",
      details: error.message,
      fallbackReply: "Sistem AI sedang melakukan penyesuaian. Saran cepat: Mulai dengan audit beban listrik AC & mengganti lampu ke LED hemat daya 9W.",
    });
  }
});

// API route for Instant Energy Audit Calculation
app.post("/api/audit", async (req, res) => {
  try {
    const { monthlyBill, acCount, ledPercent, hasSolar, occupants } = req.body;
    const billNum = Number(monthlyBill) || 750000;
    const acNum = Number(acCount) || 2;
    const ledPct = Number(ledPercent) || 40;
    const occNum = Number(occupants) || 4;

    // Calculation model based on typical Indonesian PLN tariff (~Rp 1.444,70 / kWh for R-1/TR)
    const estimatedKWh = Math.round(billNum / 1444.7);
    
    // Potential savings breakdown
    const acSavings = acNum * 45000; // Smart AC management saves ~Rp 45k/unit/month
    const ledUpgradeSavings = Math.round(((100 - ledPct) / 100) * 65000); // Upgrading rest of bulbs
    const standbyEliminationSavings = Math.round(billNum * 0.08); // Eliminating phantom loads with smart plugs
    const solarPotentialSavings = hasSolar ? 0 : Math.round(billNum * 0.55); // 55% reduction with 1.5-2kWp solar

    const totalPotentialMonthlySavings = Math.min(
      billNum * 0.75,
      acSavings + ledUpgradeSavings + standbyEliminationSavings + (hasSolar ? 0 : Math.round(billNum * 0.4))
    );
    
    const annualSavings = totalPotentialMonthlySavings * 12;
    const co2ReductionKgYear = Math.round((totalPotentialMonthlySavings / 1444.7) * 0.78 * 12); // ~0.78 kg CO2 per kWh grid factor
    const treesEquivalent = Math.max(1, Math.round(co2ReductionKgYear / 22)); // ~22 kg CO2 absorbed per mature tree/year

    return res.json({
      success: true,
      data: {
        currentBill: billNum,
        estimatedKWh,
        totalPotentialMonthlySavings: Math.round(totalPotentialMonthlySavings),
        annualSavings: Math.round(annualSavings),
        savingsPercentage: Math.round((totalPotentialMonthlySavings / billNum) * 100),
        co2ReductionKgYear,
        treesEquivalent,
        actionItems: [
          {
            title: "Optimasi Suhu & Timer AC",
            impact: `Hemat ~Rp ${acSavings.toLocaleString("id-ID")}/bln`,
            description: "Atur suhu ke 24-25°C dan pasang timer otomatis mati saat dini hari.",
          },
          {
            title: "Konversi Total Lampu ke Smart LED",
            impact: `Hemat ~Rp ${ledUpgradeSavings.toLocaleString("id-ID")}/bln`,
            description: `Tingkatkan ${100 - ledPct}% lampu non-LED yang tersisa dengan LED efisiensi tinggi A+++.`,
          },
          {
            title: "Eliminasi Daya Vampir (Standby Load)",
            impact: `Hemat ~Rp ${standbyEliminationSavings.toLocaleString("id-ID")}/bln`,
            description: "Gunakan Smart Plug untuk memutus arus perangkat elektronik yang tidak aktif.",
          },
          ...(!hasSolar
            ? [
                {
                  title: "Instalasi PLTS Atap 1.5 kWp",
                  impact: `Hemat ~Rp ${solarPotentialSavings.toLocaleString("id-ID")}/bln`,
                  description: "Pangkas separuh tagihan listrik harian dari energi surya terbarukan.",
                },
              ]
            : []),
        ],
      },
    });
  } catch (error: any) {
    console.error("Audit API Error:", error);
    return res.status(500).json({ error: "Gagal menghitung kalkulasi audit." });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "EcoVolt Indonesia", timestamp: new Date().toISOString() });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌿 EcoVolt Server berjalan di http://localhost:${PORT}`);
  });
}

startServer();
