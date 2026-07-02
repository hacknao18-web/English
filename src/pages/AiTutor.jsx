import { Bot, Send } from "lucide-react";
import { useState } from "react";

const suggestions = [
  "Giải thích ngữ pháp bài này",
  "Tạo 5 câu luyện tập với từ vựng vừa học",
  "Sửa câu tiếng Anh của tôi",
  "Luyện hội thoại theo chủ đề giới thiệu bản thân"
];

export default function AiTutor() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Chào bạn, mình là AI Tutor bản mock. Mình có thể mô phỏng cách giải thích, tạo bài tập và sửa câu."
    }
  ]);
  const [input, setInput] = useState("");

  function sendMessage(text = input) {
    if (!text.trim()) return;
    const reply = createTutorPlaceholderReply(text);
    setMessages((current) => [
      ...current,
      { role: "user", text },
      { role: "assistant", text: reply }
    ]);
    setInput("");
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <p className="text-sm font-semibold text-ocean">AI Tutor</p>
          <h1 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">Trợ lý học tiếng Anh</h1>
        </div>
        <div className="h-[56vh] space-y-3 overflow-y-auto p-5">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[85%] rounded-lg p-4 text-sm leading-6 ${
                message.role === "assistant"
                  ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  : "ml-auto bg-ocean text-white"
              }`}
            >
              {message.text}
            </div>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="flex gap-2 border-t border-slate-200 p-4 dark:border-slate-800"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
            placeholder="Nhập câu hỏi hoặc câu tiếng Anh cần sửa..."
          />
          <button
            type="submit"
            className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-ocean text-white hover:bg-blue-700"
            title="Gửi"
          >
            <Send size={18} />
          </button>
        </form>
      </section>

      <aside className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Bot className="text-ocean" size={20} />
          <h2 className="font-bold text-slate-950 dark:text-white">Gợi ý câu hỏi</h2>
        </div>
        <div className="mt-4 space-y-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => sendMessage(suggestion)}
              className="w-full rounded-md border border-slate-200 p-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <p className="mt-5 rounded-md bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          Chưa kết nối API thật. Hàm phản hồi hiện là placeholder để sau này gắn OpenAI API hoặc model local.
        </p>
      </aside>
    </div>
  );
}

export function createTutorPlaceholderReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("ngữ pháp")) {
    return "Bản mock: Với bài A1, hãy nhớ 'I am', 'you are', 'she/he is'. Tiếng Anh cần động từ to be, dù tiếng Việt thường bỏ phần này.";
  }
  if (lower.includes("sửa")) {
    return "Bản mock: Hãy gửi một câu cụ thể. Mình sẽ gợi ý cấu trúc đúng, giải thích lỗi và đưa một phiên bản tự nhiên hơn.";
  }
  if (lower.includes("hội thoại")) {
    return "Bản mock: Ta có thể luyện vai A/B. Ví dụ: A: Hello, my name is Linh. B: Nice to meet you, Linh. Where are you from?";
  }
  return "Bản mock: Mình đã nhận yêu cầu. Khi kết nối API thật, phản hồi sẽ được tạo theo bài học, cấp độ và lỗi thường gặp của bạn.";
}
