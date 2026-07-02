import { lessons, topics } from "../data";

export function getCompletedLessonCountForTopic(topicId, completedLessons) {
  return lessons.filter(
    (lesson) => lesson.topicId === topicId && completedLessons.includes(lesson.id)
  ).length;
}

export function getOverallProgress(completedLessons) {
  const totalLessons = lessons.length;
  const completedCount = completedLessons.length;
  const completedTopics = topics.filter((topic) => {
    const realLessons = lessons.filter((lesson) => lesson.topicId === topic.id);
    if (realLessons.length === 0) return false;
    return realLessons.every((lesson) => completedLessons.includes(lesson.id));
  }).length;

  return {
    totalLessons,
    completedLessons: completedCount,
    totalTopics: topics.length,
    completedTopics,
    percent: totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0
  };
}

export function isTopicLocked(topic, allTopics, completedLessons) {
  if (!topic.lockedUntilPreviousComplete) return false;
  const previousTopic = allTopics
    .filter((item) => item.level === topic.level && item.order < topic.order)
    .sort((a, b) => b.order - a.order)[0];

  if (!previousTopic) return false;
  const previousLessons = lessons.filter((lesson) => lesson.topicId === previousTopic.id);
  if (previousLessons.length === 0) return true;
  return !previousLessons.every((lesson) => completedLessons.includes(lesson.id));
}

export function getTopicStatus(topic, completedLessons) {
  const completed = getCompletedLessonCountForTopic(topic.id, completedLessons);
  const realLessonCount = lessons.filter((lesson) => lesson.topicId === topic.id).length;
  const lessonCount = realLessonCount || topic.lessonCount;
  if (completed >= lessonCount) return "completed";
  if (completed > 0) return "in-progress";
  return "not-started";
}
