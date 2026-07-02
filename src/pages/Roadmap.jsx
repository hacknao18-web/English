import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LevelTabs from "../components/LevelTabs";
import ProgressCard from "../components/ProgressCard";
import TopicCard from "../components/TopicCard";
import { levels, lessons, sourceGuides, topics } from "../data";
import { useLearningState } from "../hooks/useLearningState";
import {
  getCompletedLessonCountForTopic,
  getOverallProgress,
  getTopicStatus,
  isTopicLocked
} from "../utils/progress";

export default function Roadmap() {
  const state = useLearningState();
  const [activeLevel, setActiveLevel] = useState(state.currentLevel);
  const navigate = useNavigate();
  const level = levels.find((item) => item.id === activeLevel) ?? levels[0];
  const visibleTopics = topics
    .filter((topic) => topic.level === activeLevel)
    .sort((a, b) => a.order - b.order);
  const overall = getOverallProgress(state.completedLessons);
  const levelLessonCount = visibleTopics.reduce((sum, topic) => sum + topic.lessonCount, 0);
  const levelCompleted = lessons.filter(
    (lesson) => lesson.level === activeLevel && state.completedLessons.includes(lesson.id)
  ).length;
  const levelPercent = levelLessonCount ? Math.round((levelCompleted / levelLessonCount) * 100) : 0;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-ocean">Lộ trình học tiếng Anh A1-C2</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">
          Từ cơ bản đến nâng cao
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">
          Từ vựng có phát âm, ngữ pháp tiếng Việt, hội thoại thực tế - mỗi ngày 15 phút.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <ProgressCard title="Tiến độ tổng thể" value={overall.percent} detail="%" tone="green" />
          <ProgressCard
            title="Bài đã hoàn thành"
            value={`${overall.completedLessons}/${overall.totalLessons}`}
            detail="bài"
            tone="blue"
          />
          <ProgressCard
            title="Chủ đề đã hoàn thành"
            value={`${overall.completedTopics}/${overall.totalTopics}`}
            detail="chủ đề"
            tone="amber"
          />
        </div>
      </section>

      <LevelTabs activeLevel={activeLevel} onChange={setActiveLevel} />

      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">Nguồn tham khảo nội dung</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Khung bài học dùng các nguồn mở/đáng tin cậy để định hướng cấp độ, kỹ năng và chủ đề; nội dung MVP được biên soạn lại để tránh sao chép tài liệu có bản quyền.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {sourceGuides.map((source) => (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-slate-200 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <p className="font-bold text-slate-950 dark:text-white">{source.name}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{source.useFor}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
              {level.label} - {level.viName}
            </h2>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{level.description}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {levelPercent}% cấp độ
          </span>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleTopics.map((topic) => {
          const actualLessonCount = lessons.filter((lesson) => lesson.topicId === topic.id).length;
          const topicWithCount = {
            ...topic,
            lessonCount: actualLessonCount || topic.lessonCount
          };
          const completed = getCompletedLessonCountForTopic(topic.id, state.completedLessons);
          const locked = isTopicLocked(topicWithCount, visibleTopics, state.completedLessons);
          return (
            <TopicCard
              key={topic.id}
              topic={topicWithCount}
              completed={completed}
              locked={locked}
              status={getTopicStatus(topicWithCount, state.completedLessons)}
              onOpen={() => navigate(topic.placeholder ? `/roadmap` : `/topics/${topic.id}`)}
            />
          );
        })}
      </div>
    </div>
  );
}
