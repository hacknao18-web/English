import {
  BookOpenText,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Headphones,
  Layers,
  ListChecks,
  PlayCircle,
  Volume2
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import DialogueBox from "../components/DialogueBox";
import GrammarBlock from "../components/GrammarBlock";
import PlaceholderPage from "../components/PlaceholderPage";
import VocabularyCard from "../components/VocabularyCard";
import { lessons, topics } from "../data";
import { useLearningState } from "../hooks/useLearningState";
import { markLessonComplete } from "../utils/storage";
import { speak } from "../utils/speech";

export default function LessonDetail() {
  const { lessonId } = useParams();
  const state = useLearningState();
  const lesson = lessons.find((item) => item.id === lessonId);

  if (!lesson) {
    return <PlaceholderPage title="Không tìm thấy bài học" description="Bài học này chưa có trong dữ liệu mẫu." />;
  }

  const topic = topics.find((item) => item.id === lesson.topicId);
  const completed = state.completedLessons.includes(lesson.id);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-ocean">{lesson.level} - {topic?.viTitle}</p>
            <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{lesson.title}</h1>
            <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">{lesson.description}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {lesson.estimatedMinutes} phút
          </span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <Metric icon={GraduationCap} label="Cấp độ" value={lesson.level.toUpperCase()} />
          <Metric icon={Layers} label="Từ vựng" value={lesson.vocabulary.length} />
          <Metric icon={ListChecks} label="Ngữ pháp" value={lesson.grammarPoints.length} />
          <Metric icon={PlayCircle} label="Hội thoại" value={lesson.dialogue.length} />
        </div>
        {lesson.source ? (
          <a
            href={lesson.source.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ExternalLink size={16} />
            Nguồn định hướng: {lesson.source.name}
          </a>
        ) : null}
        {lesson.source?.note ? (
          <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
            {lesson.source.note}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-2">
          <a href="#vocabulary" className="rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white">
            Bắt đầu học
          </a>
          <Link
            to={`/lessons/${lesson.id}/flashcards`}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Flashcard
          </Link>
          <Link
            to={`/lessons/${lesson.id}/quiz`}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Quiz
          </Link>
          <button
            type="button"
            onClick={() => markLessonComplete(lesson.id, 20)}
            className="inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <CheckCircle2 size={16} /> {completed ? "Đã hoàn thành" : "Đánh dấu hoàn thành"}
          </button>
        </div>
      </section>

      <Section title="A. Từ vựng" id="vocabulary">
        <div className="grid gap-3">
          {lesson.vocabulary.length ? (
            lesson.vocabulary.map((item, index) => (
              <VocabularyCard key={item.id} item={item} index={index} />
            ))
          ) : (
            <Empty text="Từ vựng đang được bổ sung." />
          )}
        </div>
      </Section>

      <Section title="B. Ngữ pháp">
        <div className="grid gap-4">
          {lesson.grammarPoints.length ? (
            lesson.grammarPoints.map((item) => <GrammarBlock key={item.id} item={item} />)
          ) : (
            <Empty text="Ngữ pháp đang được bổ sung." />
          )}
        </div>
      </Section>

      <Section title="C. Hội thoại">
        {lesson.dialogue.length ? <DialogueBox lines={lesson.dialogue} /> : <Empty text="Hội thoại đang được bổ sung." />}
      </Section>

      <Section title="D. Nghe transcript">
        {lesson.listening ? (
          <SkillTextBlock
            icon={Headphones}
            title={lesson.listening.title}
            sourceName={lesson.listening.sourceName}
            sourceUrl={lesson.listening.sourceUrl}
            text={lesson.listening.transcript}
            tasks={lesson.listening.tasks}
            actionLabel="Nghe transcript"
          />
        ) : (
          <Empty text="Bài nghe đang được bổ sung." />
        )}
      </Section>

      <Section title="E. Đọc hiểu">
        {lesson.reading ? (
          <SkillTextBlock
            icon={BookOpenText}
            title={lesson.reading.title}
            sourceName={lesson.reading.sourceName}
            sourceUrl={lesson.reading.sourceUrl}
            text={lesson.reading.text}
            tasks={lesson.reading.tasks}
            actionLabel="Nghe đoạn đọc"
          />
        ) : (
          <Empty text="Bài đọc đang được bổ sung." />
        )}
      </Section>

      <Section title="F. Bài luyện tập">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-slate-600 dark:text-slate-300">
            Bài này có {lesson.exercises.length} câu luyện tập gồm trắc nghiệm, điền từ, nghe và dịch.
          </p>
          <Link
            to={`/lessons/${lesson.id}/quiz`}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ListChecks size={16} /> Làm quiz
          </Link>
        </div>
      </Section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
      <Icon className="text-ocean" size={18} />
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-xl font-bold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}

function Section({ title, id, children }) {
  return (
    <section id={id} className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{title}</h2>
      {children}
    </section>
  );
}

function Empty({ text }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-slate-500 dark:border-slate-700">
      {text}
    </div>
  );
}

function SkillTextBlock({ icon: Icon, title, sourceName, sourceUrl, text, tasks, actionLabel }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Icon className="text-ocean" size={20} />
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
          </div>
          {sourceName ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-ocean hover:underline"
            >
              {sourceName} <ExternalLink size={14} />
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => speak(text)}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-ocean px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Volume2 size={16} /> {actionLabel}
        </button>
      </div>
      <p className="mt-4 leading-7 text-slate-700 dark:text-slate-200">{text}</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {tasks.map((task) => (
          <div key={task} className="rounded-md bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">
            {task}
          </div>
        ))}
      </div>
    </article>
  );
}
