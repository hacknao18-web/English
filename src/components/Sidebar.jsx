import {
  BarChart3,
  BookOpen,
  Bot,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Headphones,
  Home,
  Layers,
  Languages,
  MessageCircle,
  Mic,
  PenLine,
  Settings,
  ShieldQuestion,
  Trophy,
  Users,
  Volume2
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { label: "Dashboard", path: "/", icon: Home },
  { label: "Người mới bắt đầu", path: "/beginner", icon: Compass },
  { label: "Lộ trình A1-C2", path: "/roadmap", icon: GraduationCap },
  { label: "Luyện nghe", path: "/listening", icon: Headphones },
  { label: "Luyện nói", path: "/speaking", icon: Mic },
  { label: "Luyện phát âm", path: "/pronunciation", icon: Volume2 },
  { label: "Shadowing", path: "/shadowing", icon: MessageCircle },
  { label: "Đọc hiểu", path: "/reading", icon: BookOpen },
  { label: "Hội thoại", path: "/dialogues", icon: MessageCircle },
  { label: "Ngữ pháp", path: "/grammar", icon: FileText },
  { label: "Luyện viết", path: "/writing", icon: PenLine },
  { label: "Luyện dịch", path: "/translation", icon: Languages },
  { label: "AI Tutor", path: "/ai-tutor", icon: Bot },
  { label: "Từ vựng theo chủ đề", path: "/vocabulary", icon: ClipboardCheck },
  { label: "Flashcard A2-B2", path: "/flashcards", icon: Layers },
  { label: "Luyện tập tổng hợp", path: "/practice", icon: ShieldQuestion },
  { label: "Bảng xếp hạng", path: "/leaderboard", icon: Trophy },
  { label: "Cộng đồng", path: "/community", icon: Users },
  { label: "Bài viết", path: "/articles", icon: BarChart3 },
  { label: "Cài đặt", path: "/settings", icon: Settings }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <button
        type="button"
        className={`fixed inset-0 z-30 bg-slate-950/40 lg:hidden ${open ? "block" : "hidden"}`}
        onClick={onClose}
        aria-label="Đóng menu"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <NavLink to="/" className="block" onClick={onClose}>
            <p className="text-xl font-black text-slate-950 dark:text-white">English Path</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">15 phút mỗi ngày</p>
          </NavLink>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-ocean text-white"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
