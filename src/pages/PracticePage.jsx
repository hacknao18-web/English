import PracticeSession from "../components/PracticeSession";

export default function PracticePage() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Luyện tập tổng hợp</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">10 câu mỗi buổi</h1>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
          Trộn nghe và gõ lại, dịch câu, chọn từ đúng, điền từ. Hệ thống lưu lịch sử và gợi ý kỹ năng còn yếu.
        </p>
      </section>
      <PracticeSession />
    </div>
  );
}
