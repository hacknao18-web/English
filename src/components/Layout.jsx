import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { loadState, useLearningStateSync } from "../utils/storage";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [learningState, setLearningState] = useState(loadState);

  useEffect(() => useLearningStateSync(setLearningState), []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="app-shell min-h-screen text-slate-900 dark:text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        <div className="min-w-0 flex-1">
          <Header
            onMenu={() => setMenuOpen(true)}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((value) => !value)}
            user={learningState.user}
          />
          <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
