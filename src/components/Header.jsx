import { LogIn, Menu, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header({ onMenu, darkMode, onToggleDark, user }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-200 lg:hidden"
            aria-label="Mở menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Học tiếng Anh cho người Việt</p>
            <h1 className="text-lg font-bold text-slate-950 dark:text-white sm:text-xl">
              Lộ trình học tiếng Anh A1-C2
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
            title={darkMode ? "Chế độ sáng" : "Chế độ tối"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            <LogIn size={16} />
            <span className="hidden sm:inline">{user ? user.name : "Đăng nhập"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
