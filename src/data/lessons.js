import { dialogues } from "./dialogues";
import { grammar } from "./grammar";
import { practiceQuestions } from "./practiceQuestions";
import { vocabulary } from "./vocabulary";

export const lessons = [
  {
    id: "a1-greetings-1",
    level: "a1",
    topicId: "a1-greetings",
    title: "Hello! My name is...",
    slug: "hello-my-name-is",
    description:
      "Học cách chào hỏi, giới thiệu tên, hỏi quê quán và nói nghề nghiệp cơ bản.",
    estimatedMinutes: 15,
    vocabulary: vocabulary["a1-greetings-1"],
    grammarPoints: grammar["a1-greetings-1"],
    dialogue: dialogues["a1-greetings-1"],
    exercises: practiceQuestions["a1-greetings-1"]
  },
  {
    id: "a1-greetings-2",
    level: "a1",
    topicId: "a1-greetings",
    title: "How are you?",
    slug: "how-are-you",
    description: "Hỏi thăm sức khỏe, trả lời ngắn và kết thúc cuộc trò chuyện lịch sự.",
    estimatedMinutes: 12,
    vocabulary: [],
    grammarPoints: [],
    dialogue: [],
    exercises: []
  },
  {
    id: "a1-greetings-3",
    level: "a1",
    topicId: "a1-greetings",
    title: "This is my friend",
    slug: "this-is-my-friend",
    description: "Giới thiệu người khác và dùng đại từ chỉ định this/that ở mức cơ bản.",
    estimatedMinutes: 14,
    vocabulary: [],
    grammarPoints: [],
    dialogue: [],
    exercises: []
  }
];
