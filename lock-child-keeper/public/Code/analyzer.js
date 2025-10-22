// analyzer.js
const API_URL = "http://localhost:3000/analyze";

document.getElementById("analyzeBtn").addEventListener("click", async () => {
  const message = document.getElementById("userMessage").value.trim();
  if (!message) return alert("Vui lòng nhập nội dung cần phân tích!");
  const resultEl = document.getElementById("result");
  resultEl.textContent = "⏳ Đang phân tích bằng AI...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "Bạn là AURA, một trí tuệ nhân tạo có nhiệm vụ phân tích mức độ an toàn của các tình huống được người dùng nhập vào. Mục tiêu của bạn là xác định xem tình huống đó có An toàn hay Nguy hiểm, kèm theo tỉ lệ phần trăm (%). Trả lời đúng định dạng:\nAn toàn/Nguy hiểm: [số%]\nLí do: [ngắn gọn].",
          },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();
    console.log("🔹 Dữ liệu trả về:", data);
    const reply =
      data.choices?.[0]?.message?.content ||
      (data.error ? `❌ Lỗi: ${data.error.message}` : "Không nhận được phản hồi từ AI.");
    resultEl.textContent = reply;
  } catch (err) {
    resultEl.textContent = "⚠️ Lỗi khi gọi server: " + err.message;
  }
});
