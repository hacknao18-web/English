export const topics = [
  {
    id: "a1-greetings",
    level: "a1",
    title: "Greetings & Introductions",
    viTitle: "Chào hỏi và giới thiệu",
    lessonCount: 3,
    order: 1,
    lockedUntilPreviousComplete: false
  },
  {
    id: "a1-family",
    level: "a1",
    title: "Family & Friends",
    viTitle: "Gia đình và bạn bè",
    lessonCount: 3,
    order: 2,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-numbers",
    level: "a1",
    title: "Numbers, Time & Dates",
    viTitle: "Số đếm, thời gian và ngày tháng",
    lessonCount: 3,
    order: 3,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-daily",
    level: "a1",
    title: "Daily Activities",
    viTitle: "Hoạt động hằng ngày",
    lessonCount: 4,
    order: 4,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-food",
    level: "a1",
    title: "Food & Drinks",
    viTitle: "Ăn uống",
    lessonCount: 3,
    order: 5,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-shopping",
    level: "a1",
    title: "Shopping & Prices",
    viTitle: "Mua sắm và giá cả",
    lessonCount: 3,
    order: 6,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-school",
    level: "a1",
    title: "School & Classroom",
    viTitle: "Trường lớp",
    lessonCount: 3,
    order: 7,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-jobs",
    level: "a1",
    title: "Jobs & Workplace",
    viTitle: "Công việc",
    lessonCount: 3,
    order: 8,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-hobbies",
    level: "a1",
    title: "Hobbies & Free Time",
    viTitle: "Sở thích và thời gian rảnh",
    lessonCount: 3,
    order: 9,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-travel",
    level: "a1",
    title: "Travel & Directions",
    viTitle: "Du lịch và hỏi đường",
    lessonCount: 4,
    order: 10,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-health",
    level: "a1",
    title: "Health & Body",
    viTitle: "Sức khỏe và cơ thể",
    lessonCount: 3,
    order: 11,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-weather",
    level: "a1",
    title: "Weather & Nature",
    viTitle: "Thời tiết và thiên nhiên",
    lessonCount: 3,
    order: 12,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-technology",
    level: "a1",
    title: "Technology & Communication",
    viTitle: "Công nghệ và giao tiếp",
    lessonCount: 3,
    order: 13,
    lockedUntilPreviousComplete: true
  },
  {
    id: "a1-review",
    level: "a1",
    title: "Review",
    viTitle: "Ôn tập",
    lessonCount: 2,
    order: 14,
    lockedUntilPreviousComplete: true
  },
  ...["a2", "b1", "b2", "c1", "c2"].map((level, index) => ({
    id: `${level}-starter`,
    level,
    title: `${level.toUpperCase()} Core Path`,
    viTitle: `Lộ trình nền tảng ${level.toUpperCase()}`,
    lessonCount: 8 + index * 2,
    order: 1,
    lockedUntilPreviousComplete: false,
    placeholder: true
  })),
  {
    id: "toeic-foundation",
    level: "toeic",
    title: "TOEIC Foundation",
    viTitle: "Nền tảng TOEIC",
    lessonCount: 12,
    order: 1,
    lockedUntilPreviousComplete: false,
    placeholder: true
  },
  {
    id: "ielts-foundation",
    level: "ielts",
    title: "IELTS Foundation",
    viTitle: "Nền tảng IELTS",
    lessonCount: 12,
    order: 1,
    lockedUntilPreviousComplete: false,
    placeholder: true
  }
];
