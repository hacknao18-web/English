const cefrTopics = {
  a1: [
    ["a1-greetings", "Greetings & Introductions", "Chào hỏi và giới thiệu", "speaking"],
    ["a1-family", "Family & Friends", "Gia đình và bạn bè", "speaking"],
    ["a1-numbers", "Numbers, Time & Dates", "Số đếm, thời gian và ngày tháng", "vocabulary"],
    ["a1-daily", "Daily Activities", "Hoạt động hằng ngày", "listening"],
    ["a1-food", "Food & Drinks", "Ăn uống", "speaking"],
    ["a1-restaurant", "Ordering Food", "Gọi món ở nhà hàng", "dialogue"],
    ["a1-shopping", "Shopping & Prices", "Mua sắm và giá cả", "dialogue"],
    ["a1-school", "School & Classroom", "Trường lớp", "vocabulary"],
    ["a1-daily-conversation", "Daily Conversation", "Hội thoại hằng ngày", "speaking"],
    ["a1-travel", "Travel & Directions", "Du lịch và hỏi đường", "dialogue"]
  ],
  a2: [
    ["a2-routines", "Routines & Habits", "Thói quen và nếp sinh hoạt", "listening"],
    ["a2-city", "City Life", "Đời sống thành phố", "reading"],
    ["a2-health", "Health Appointments", "Khám bệnh và sức khỏe", "dialogue"],
    ["a2-work", "Work & Study Plans", "Kế hoạch học tập và công việc", "writing"],
    ["a2-airport", "Airport English", "Tiếng Anh sân bay", "dialogue"],
    ["a2-hotel", "Hotel Check-in", "Nhận phòng khách sạn", "dialogue"],
    ["a2-travel", "Travel Problems", "Tình huống khi đi du lịch", "listening"],
    ["a2-stories", "Short Personal Stories", "Kể chuyện cá nhân ngắn", "speaking"],
    ["a2-technology", "Everyday Technology", "Công nghệ hằng ngày", "vocabulary"],
    ["a2-review", "A2 Review", "Ôn tập A2", "practice"]
  ],
  b1: [
    ["b1-news", "Slow News & Current Events", "Tin tức chậm và sự kiện thực tế", "listening"],
    ["b1-opinions", "Giving Opinions", "Nêu ý kiến và lý do", "speaking"],
    ["b1-workplace", "Workplace Communication", "Giao tiếp nơi làm việc", "dialogue"],
    ["b1-job-interview", "Job Interview", "Phỏng vấn xin việc", "speaking"],
    ["b1-reading", "Adapted Stories", "Đọc truyện rút gọn", "reading"],
    ["b1-culture", "Culture & Customs", "Văn hóa và phong tục", "listening"],
    ["b1-environment", "Environment & Nature", "Môi trường và thiên nhiên", "reading"],
    ["b1-email", "Emails & Messages", "Email và tin nhắn", "writing"],
    ["b1-review", "B1 Review", "Ôn tập B1", "practice"]
  ],
  b2: [
    ["b2-analysis", "News Analysis", "Phân tích tin tức", "listening"],
    ["b2-arguments", "Arguments & Debate", "Lập luận và tranh luận", "speaking"],
    ["b2-academic", "Academic Reading", "Đọc học thuật cơ bản", "reading"],
    ["b2-professional", "Professional English", "Tiếng Anh nghề nghiệp", "writing"],
    ["b2-literature", "Classic Literature Extracts", "Trích đoạn văn học kinh điển", "reading"],
    ["b2-science", "Science & Technology", "Khoa học và công nghệ", "listening"],
    ["b2-social", "Social Issues", "Vấn đề xã hội", "discussion"],
    ["b2-review", "B2 Review", "Ôn tập B2", "practice"]
  ],
  c1: [
    ["c1-advanced-discourse", "Advanced Discourse", "Diễn ngôn nâng cao", "placeholder"],
    ["c1-research-writing", "Research & Formal Writing", "Viết học thuật và nghiên cứu", "placeholder"],
    ["c1-literature", "Literature & Style", "Văn học và văn phong", "placeholder"]
  ],
  c2: [
    ["c2-nuance", "Nuance & Precision", "Sắc thái và độ chính xác", "placeholder"],
    ["c2-synthesis", "Synthesis & Critique", "Tổng hợp và phản biện", "placeholder"],
    ["c2-public-speaking", "Public Speaking Mastery", "Thuyết trình thành thạo", "placeholder"]
  ]
};

export const topics = [
  ...Object.entries(cefrTopics).flatMap(([level, items]) =>
    items.map(([id, title, viTitle, skillFocus], index) => ({
      id,
      level,
      title,
      viTitle,
      skillFocus,
      lessonCount: level === "c1" || level === "c2" ? 4 : 1,
      order: index + 1,
      lockedUntilPreviousComplete: index > 0 && level !== "c1" && level !== "c2",
      placeholder: level === "c1" || level === "c2"
    }))
  ),
  {
    id: "toeic-foundation",
    level: "toeic",
    title: "TOEIC Foundation",
    viTitle: "Nền tảng TOEIC",
    skillFocus: "exam",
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
    skillFocus: "exam",
    lessonCount: 12,
    order: 1,
    lockedUntilPreviousComplete: false,
    placeholder: true
  }
];
