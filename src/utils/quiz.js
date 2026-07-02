import { normalizeAnswer } from "./storage";

export function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function makeTenQuestionSet(questions) {
  const expanded = [...questions];
  while (expanded.length < 10 && questions.length > 0) {
    expanded.push(...questions.map((question) => ({ ...question, id: `${question.id}-${expanded.length}` })));
  }
  return shuffle(expanded).slice(0, 10);
}

export function gradeQuestion(question, value) {
  return normalizeAnswer(value) === normalizeAnswer(question.answer);
}

export function summarizeWeakSkills(results) {
  const misses = results.reduce((acc, result) => {
    if (!result.correct) acc[result.skill] = (acc[result.skill] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(misses)
    .sort((a, b) => b[1] - a[1])
    .map(([skill]) => skill);
}
