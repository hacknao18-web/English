import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import PlaceholderPage from "./components/PlaceholderPage";
import AiTutor from "./pages/AiTutor";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import FlashcardsPage from "./pages/FlashcardsPage";
import Leaderboard from "./pages/Leaderboard";
import LessonDetail from "./pages/LessonDetail";
import PracticePage from "./pages/PracticePage";
import QuizPage from "./pages/QuizPage";
import Roadmap from "./pages/Roadmap";
import ShadowingLessonPage from "./pages/ShadowingLessonPage";
import ShadowingPage from "./pages/ShadowingPage";
import TopicLessons from "./pages/TopicLessons";
import VocabularyPage from "./pages/VocabularyPage";

const placeholders = [
  ["beginner", "Nguoi moi bat dau", "Lo trinh nhap mon, kiem tra dau vao va huong dan hoc 15 phut moi ngay."],
  ["listening", "Luyen nghe", "Bai nghe ngan theo cap do, transcript song ngu va bai nghe-go lai."],
  ["speaking", "Luyen noi", "Bai noi theo tinh huong, ghi am va phan hoi phat am se duoc bo sung."],
  ["pronunciation", "Luyen phat am", "IPA, trong am, noi am va loi phat am pho bien cua nguoi Viet."],
  ["reading", "Doc hieu", "Doan doc ngan theo chu de, tu moi va cau hoi kiem tra hieu."],
  ["dialogues", "Hoi thoai", "Kho hoi thoai song ngu theo tinh huong doi song va cong viec."],
  ["grammar", "Ngu phap", "He thong ngu phap theo CEFR, giai thich bang tieng Viet va vi du."],
  ["writing", "Luyen viet", "Bai viet cau, doan van, email va phan hoi theo tieu chi ro rang."],
  ["translation", "Luyen dich", "Bai dich Viet-Anh, Anh-Viet de luyen cau truc va dien dat tu nhien."],
  ["community", "Cong dong", "Khong gian trao doi, thu thach hoc tap va nhom cung muc tieu."],
  ["articles", "Bai viet", "Bai huong dan phuong phap hoc, meo ghi nho va kinh nghiem luyen thi."],
  ["settings", "Cai dat", "Tuy chinh ho so, muc tieu hoc, thong bao va du lieu ca nhan."]
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="roadmap" element={<Roadmap />} />
        <Route path="topics/:topicId" element={<TopicLessons />} />
        <Route path="lessons/:lessonId" element={<LessonDetail />} />
        <Route path="lessons/:lessonId/flashcards" element={<FlashcardsPage />} />
        <Route path="lessons/:lessonId/quiz" element={<QuizPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="shadowing" element={<ShadowingPage />} />
        <Route path="shadowing/:lessonId" element={<ShadowingLessonPage />} />
        <Route path="ai-tutor" element={<AiTutor />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="flashcards" element={<FlashcardsPage />} />
        <Route path="vocabulary" element={<VocabularyPage />} />
        <Route path="auth" element={<AuthPage />} />
        {placeholders.map(([path, title, description]) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={title} description={description} />}
          />
        ))}
        <Route
          path="*"
          element={<PlaceholderPage title="Khong tim thay trang" description="Trang nay chua ton tai trong MVP." />}
        />
      </Route>
    </Routes>
  );
}
