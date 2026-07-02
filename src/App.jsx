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
import TopicLessons from "./pages/TopicLessons";
import VocabularyPage from "./pages/VocabularyPage";

const placeholders = [
  ["beginner", "Người mới bắt đầu", "Lộ trình nhập môn, kiểm tra đầu vào và hướng dẫn học 15 phút mỗi ngày."],
  ["listening", "Luyện nghe", "Bài nghe ngắn theo cấp độ, transcript song ngữ và bài nghe-gõ lại."],
  ["speaking", "Luyện nói", "Bài nói theo tình huống, ghi âm và phản hồi phát âm sẽ được bổ sung."],
  ["pronunciation", "Luyện phát âm", "IPA, trọng âm, nối âm và lỗi phát âm phổ biến của người Việt."],
  ["shadowing", "Shadowing", "Luyện nhại câu theo tốc độ chậm, tự nhiên và hội thoại thực tế."],
  ["reading", "Đọc hiểu", "Đoạn đọc ngắn theo chủ đề, từ mới và câu hỏi kiểm tra hiểu."],
  ["dialogues", "Hội thoại", "Kho hội thoại song ngữ theo tình huống đời sống và công việc."],
  ["grammar", "Ngữ pháp", "Hệ thống ngữ pháp theo CEFR, giải thích bằng tiếng Việt và ví dụ."],
  ["writing", "Luyện viết", "Bài viết câu, đoạn văn, email và phản hồi theo tiêu chí rõ ràng."],
  ["translation", "Luyện dịch", "Bài dịch Việt-Anh, Anh-Việt để luyện cấu trúc và diễn đạt tự nhiên."],
  ["community", "Cộng đồng", "Không gian trao đổi, thử thách học tập và nhóm cùng mục tiêu."],
  ["articles", "Bài viết", "Bài hướng dẫn phương pháp học, mẹo ghi nhớ và kinh nghiệm luyện thi."],
  ["settings", "Cài đặt", "Tùy chỉnh hồ sơ, mục tiêu học, thông báo và dữ liệu cá nhân."]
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
        <Route path="ai-tutor" element={<AiTutor />} />
        <Route path="leaderboard" element={<Leaderboard />} />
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
          element={<PlaceholderPage title="Không tìm thấy trang" description="Trang này chưa tồn tại trong MVP." />}
        />
      </Route>
    </Routes>
  );
}
