import { Mail, UserPlus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateState } from "../utils/storage";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("minhanh@example.com");
  const [password, setPassword] = useState("123456");
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    updateState((state) => ({
      ...state,
      user: {
        name: email.split("@")[0] || "Người học",
        email,
        provider: "mock"
      }
    }));
    navigate("/");
  }

  return (
    <div className="mx-auto max-w-md">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Tài khoản học tập</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
          {mode === "login" ? "Đăng nhập" : "Đăng ký"}
        </h1>
        <button
          type="button"
          onClick={() => alert("Đăng nhập Google là placeholder trong MVP.")}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Mail size={18} /> Đăng nhập với Google
        </button>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="password">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
              required
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ocean px-4 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <UserPlus size={18} /> {mode === "login" ? "Đăng nhập giả lập" : "Tạo tài khoản giả lập"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="mt-4 w-full text-sm font-semibold text-ocean hover:underline"
        >
          {mode === "login" ? "Chưa có tài khoản? Đăng ký" : "Đã có tài khoản? Đăng nhập"}
        </button>
      </section>
    </div>
  );
}
