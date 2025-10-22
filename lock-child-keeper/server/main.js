// main.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

// ✅ Cho phép web ở 127.0.0.1:5500 gọi đến Node server (port 3000)
app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500", "http://localhost:5173"],
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// ✅ Cho phép đọc dữ liệu JSON trong request body
app.use(express.json());

// ✅ Cho phép truy cập file HTML/CSS/JS trong cùng thư mục
app.use(express.static("."));

// ✅ Cấu hình OpenRouter API
const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const API_KEY = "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"; // ⚠️ Dán key OpenRouter của bạn tại đây

// ✅ Endpoint trung gian cho frontend
app.post("/analyze", async (req, res) => {
  try {
    // Log dữ liệu nhận được từ frontend
    console.log("📩 Dữ liệu nhận từ client:", req.body);

    // Gửi yêu cầu đến OpenRouter
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://127.0.0.1:5500", // ✅ bắt buộc với OpenRouter
      },
      body: JSON.stringify(req.body), // giữ nguyên cấu trúc JSON từ client
    });

    const data = await response.json();
    console.log("🔹 Phản hồi từ OpenRouter:", JSON.stringify(data, null, 2));

    // Gửi kết quả trả lại cho frontend
    res.json(data);
  } catch (e) {
    console.error("❌ Lỗi khi gọi OpenRouter:", e.message);
    res.status(500).json({ error: e.message });
  }
});

// ✅ Khởi động server Node.js
app.listen(3000, () => {
  console.log("✅ Server đang chạy tại http://localhost:3000");
});
