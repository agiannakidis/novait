import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// единый хендлер чата
async function chatHandler(req, res) {
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: "message is required" });

    const lower = String(message).toLowerCase();
    let reply =
      lower.includes("цена") || lower.includes("стоим")
        ? "Мы считаем по ТЗ: поддержка от 400€/мес, разработка от 35€/ч. Напишите детали."
        : lower.includes("привет") || lower.includes("hello")
        ? "Привет! Я бот NovaIT. Чем помочь?"
        : lower.includes("контакт") || lower.includes("email")
        ? "Пишите на info@novait.store или через форму ниже."
        : "Опишите задачу: инфраструктура/стек/сроки — подскажу следующий шаг.";

    if (process.env.OPENAI_API_KEY) {
      try {
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: "Ты дружелюбный ассистент NovaIT. Отвечай кратко и по делу." },
              { role: "user", content: message }
            ]
          })
        });
        const data = await r.json();
        if (data?.choices?.[0]?.message?.content) reply = data.choices[0].message.content;
      } catch { /* fallback reply остаётся */ }
    }

    return res.json({ reply });
  } catch {
    return res.status(500).json({ error: "server_error" });
  }
}

// принимаем оба варианта путей — с /api и без /api
app.post(["/chat", "/api/chat"], chatHandler);
app.get (["/healthz", "/api/healthz"], (_req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log("Chat API on :3000"));
