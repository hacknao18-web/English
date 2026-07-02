const STORAGE_KEY = "englishPathState";

const defaultState = {
  user: null,
  completedLessons: [],
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  currentLevel: "a1",
  flashcardStatus: {},
  quizHistory: [],
  practiceHistory: [],
  shadowingProgress: {},
  shadowingHistory: [],
  recentLessons: []
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
}

export function saveState(nextState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...defaultState, ...nextState }));
}

export function updateState(updater) {
  const current = loadState();
  const next = typeof updater === "function" ? updater(current) : updater;
  saveState(next);
  window.dispatchEvent(new CustomEvent("learning-state-change", { detail: next }));
  return next;
}

export function useLearningStateSync(setter) {
  const handler = (event) => setter(event.detail ?? loadState());
  window.addEventListener("learning-state-change", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("learning-state-change", handler);
    window.removeEventListener("storage", handler);
  };
}

export function normalizeAnswer(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[?.!,]/g, "")
    .replace(/\s+/g, " ");
}

export function markLessonComplete(lessonId, xp = 20) {
  return updateState((state) => {
    const alreadyDone = state.completedLessons.includes(lessonId);
    return touchStudyDay({
      ...state,
      completedLessons: alreadyDone
        ? state.completedLessons
        : [...state.completedLessons, lessonId],
      xp: alreadyDone ? state.xp : state.xp + xp,
      recentLessons: [lessonId, ...state.recentLessons.filter((id) => id !== lessonId)].slice(0, 5)
    });
  });
}

export function addQuizResult(result) {
  return updateState((state) =>
    touchStudyDay({
      ...state,
      xp: state.xp + result.xpEarned,
      quizHistory: [{ ...result, date: new Date().toISOString() }, ...state.quizHistory].slice(0, 20)
    })
  );
}

export function addPracticeResult(result) {
  return updateState((state) =>
    touchStudyDay({
      ...state,
      xp: state.xp + result.xpEarned,
      practiceHistory: [
        { ...result, date: new Date().toISOString() },
        ...state.practiceHistory
      ].slice(0, 20)
    })
  );
}

export function saveFlashcardStatus(cardId, status) {
  return updateState((state) =>
    touchStudyDay({
      ...state,
      flashcardStatus: {
        ...state.flashcardStatus,
        [cardId]: { status, updatedAt: new Date().toISOString() }
      },
      xp: state.xp + (status === "known" ? 2 : 1)
    })
  );
}

export function saveShadowingAttempt({ lessonId, sentenceId, score, transcript, sentenceCount }) {
  return updateState((state) => {
    const currentLesson = state.shadowingProgress[lessonId] ?? {
      completedSentenceIds: [],
      sentenceScores: {},
      averageScore: 0,
      xpEarned: 0,
      updatedAt: null
    };
    const previousBest = currentLesson.sentenceScores[sentenceId] ?? 0;
    const nextBest = Math.max(previousBest, score);
    const completedSentenceIds =
      nextBest >= 70 && !currentLesson.completedSentenceIds.includes(sentenceId)
        ? [...currentLesson.completedSentenceIds, sentenceId]
        : currentLesson.completedSentenceIds;
    const sentenceScores = {
      ...currentLesson.sentenceScores,
      [sentenceId]: nextBest
    };
    const scores = Object.values(sentenceScores);
    const averageScore = scores.length
      ? Math.round(scores.reduce((sum, item) => sum + item, 0) / scores.length)
      : 0;
    const completed = completedSentenceIds.length >= sentenceCount;
    const xpBonus = score >= 70 && previousBest < 70 ? 5 : 1;

    return touchStudyDay({
      ...state,
      xp: state.xp + xpBonus,
      shadowingProgress: {
        ...state.shadowingProgress,
        [lessonId]: {
          ...currentLesson,
          completedSentenceIds,
          sentenceScores,
          averageScore,
          xpEarned: currentLesson.xpEarned + xpBonus,
          completed,
          updatedAt: new Date().toISOString()
        }
      },
      shadowingHistory: [
        {
          lessonId,
          sentenceId,
          score,
          transcript,
          date: new Date().toISOString()
        },
        ...state.shadowingHistory
      ].slice(0, 30)
    });
  });
}

function touchStudyDay(state) {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastStudyDate === today) return state;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  return {
    ...state,
    streak: state.lastStudyDate === yesterdayKey ? state.streak + 1 : 1,
    lastStudyDate: today
  };
}
