const learners = [
  { rank: 1, name: "Lan Anh", xp: 2480, streak: 18, level: "B1" },
  { rank: 2, name: "Minh Anh", xp: 2210, streak: 12, level: "A2" },
  { rank: 3, name: "Quang Huy", xp: 1990, streak: 9, level: "A2" },
  { rank: 4, name: "Thu Trang", xp: 1760, streak: 7, level: "A1" },
  { rank: 5, name: "Gia Bảo", xp: 1510, streak: 6, level: "A1" }
];

export default function Leaderboard() {
  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Bảng xếp hạng</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Xếp hạng tuần</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Dữ liệu mock theo XP, streak và cấp độ hiện tại.
        </p>
      </section>
      <section className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-[38rem]">
          <div className="grid grid-cols-[4rem_1fr_7rem_7rem_6rem] gap-3 border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-500 dark:border-slate-800">
            <span>Hạng</span>
            <span>Học viên</span>
            <span>XP</span>
            <span>Streak</span>
            <span>Cấp độ</span>
          </div>
          {learners.map((learner) => (
            <div
              key={learner.rank}
              className="grid grid-cols-[4rem_1fr_7rem_7rem_6rem] gap-3 border-b border-slate-100 px-4 py-4 text-sm last:border-0 dark:border-slate-800"
            >
              <span className="font-black text-ocean">#{learner.rank}</span>
              <span className="font-semibold text-slate-950 dark:text-white">{learner.name}</span>
              <span>{learner.xp}</span>
              <span>{learner.streak} ngày</span>
              <span>{learner.level}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
