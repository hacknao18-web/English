import { sourcedLessons } from "./sourcedLessons";
import { topics } from "./topics";

const sourceByLevel = {
  a1: {
    id: "voa",
    name: "VOA Learning English - Beginning Level",
    url: "https://learningenglish.voanews.com/z/959"
  },
  a2: {
    id: "voa",
    name: "VOA Learning English - Beginning/Intermediate",
    url: "https://learningenglish.voanews.com/"
  },
  b1: {
    id: "voa",
    name: "VOA Learning English - Intermediate Level",
    url: "https://learningenglish.voanews.com/z/3521"
  },
  b2: {
    id: "gutenberg",
    name: "Project Gutenberg + VOA advanced-style tasks",
    url: "https://www.gutenberg.org/"
  }
};

const levelGrammar = {
  a1: [
    {
      id: "a1-to-be",
      title: "To be và câu giới thiệu",
      formula: "S + am/is/are + N/Adj",
      explanation:
        "Dùng am, is, are để giới thiệu tên, nghề nghiệp, tính chất hoặc trạng thái đơn giản.",
      examples: [
        { english: "I am a student.", vietnamese: "Tôi là học viên." },
        { english: "She is my teacher.", vietnamese: "Cô ấy là giáo viên của tôi." }
      ],
      commonMistake:
        "Người Việt hay bỏ to be. Trong tiếng Anh cần nói 'I am a student', không nói 'I student'."
    }
  ],
  a2: [
    {
      id: "a2-past-future",
      title: "Quá khứ đơn và kế hoạch gần",
      formula: "S + V-ed / S + be going to + V",
      explanation:
        "Dùng quá khứ đơn để kể việc đã xảy ra; dùng be going to để nói kế hoạch đã có ý định.",
      examples: [
        { english: "I visited the clinic yesterday.", vietnamese: "Hôm qua tôi đã đến phòng khám." },
        { english: "We are going to book tickets tonight.", vietnamese: "Tối nay chúng tôi sẽ đặt vé." }
      ],
      commonMistake:
        "Không dùng did với động từ đã chia quá khứ: nói 'Did you visit?', không nói 'Did you visited?'."
    }
  ],
  b1: [
    {
      id: "b1-opinion-linkers",
      title: "Nêu ý kiến với lý do và ví dụ",
      formula: "I think... because... For example,... However,...",
      explanation:
        "Ở B1, người học cần nối ý rõ hơn bằng because, for example, however, although để giải thích quan điểm.",
      examples: [
        {
          english: "I think online learning is useful because it saves time.",
          vietnamese: "Tôi nghĩ học trực tuyến hữu ích vì tiết kiệm thời gian."
        },
        {
          english: "However, students still need real conversation practice.",
          vietnamese: "Tuy nhiên, học viên vẫn cần luyện hội thoại thật."
        }
      ],
      commonMistake:
        "Không nên dịch từng chữ 'theo tôi nghĩ là'. Hãy dùng gọn: 'I think...' hoặc 'In my opinion,...'."
    }
  ],
  b2: [
    {
      id: "b2-hedging-passive",
      title: "Hedging và câu bị động trong lập luận",
      formula: "It appears that... / This issue is often seen as...",
      explanation:
        "B2 cần diễn đạt thận trọng, khách quan hơn. Hedging giúp tránh khẳng định quá mạnh; bị động giúp nhấn vào vấn đề hơn là người làm.",
      examples: [
        {
          english: "It appears that remote work can improve productivity in some teams.",
          vietnamese: "Có vẻ làm việc từ xa có thể cải thiện năng suất ở một số nhóm."
        },
        {
          english: "The problem is often discussed in terms of cost and access.",
          vietnamese: "Vấn đề thường được thảo luận theo khía cạnh chi phí và khả năng tiếp cận."
        }
      ],
      commonMistake:
        "Tránh dùng 'very' quá nhiều ở B2. Hãy dùng từ chính xác hơn như significant, limited, widespread."
    }
  ]
};

const topicSeeds = {
  "a1-greetings": {
    words: [
      ["hello", "/həˈləʊ/", "interjection", "xin chào"],
      ["name", "/neɪm/", "noun", "tên"],
      ["student", "/ˈstjuːdənt/", "noun", "học viên"],
      ["teacher", "/ˈtiːtʃər/", "noun", "giáo viên"],
      ["from", "/frəm/", "preposition", "đến từ"],
      ["nice", "/naɪs/", "adjective", "dễ chịu, vui"]
    ],
    situation: "two learners meet before an English class",
    viSituation: "hai học viên gặp nhau trước lớp tiếng Anh"
  },
  "a1-family": {
    words: [
      ["mother", "/ˈmʌðər/", "noun", "mẹ"],
      ["father", "/ˈfɑːðər/", "noun", "bố"],
      ["sister", "/ˈsɪstər/", "noun", "chị/em gái"],
      ["brother", "/ˈbrʌðər/", "noun", "anh/em trai"],
      ["friend", "/frend/", "noun", "bạn bè"],
      ["kind", "/kaɪnd/", "adjective", "tốt bụng"]
    ],
    situation: "a learner talks about family photos",
    viSituation: "một học viên nói về ảnh gia đình"
  },
  "a1-numbers": {
    words: [
      ["number", "/ˈnʌmbər/", "noun", "con số"],
      ["time", "/taɪm/", "noun", "thời gian"],
      ["date", "/deɪt/", "noun", "ngày tháng"],
      ["morning", "/ˈmɔːrnɪŋ/", "noun", "buổi sáng"],
      ["today", "/təˈdeɪ/", "adverb", "hôm nay"],
      ["late", "/leɪt/", "adjective", "muộn"]
    ],
    situation: "asking about class time",
    viSituation: "hỏi giờ học"
  },
  "a1-daily": {
    words: [
      ["wake up", "/weɪk ʌp/", "verb", "thức dậy"],
      ["breakfast", "/ˈbrekfəst/", "noun", "bữa sáng"],
      ["work", "/wɜːrk/", "verb", "làm việc"],
      ["study", "/ˈstʌdi/", "verb", "học"],
      ["evening", "/ˈiːvnɪŋ/", "noun", "buổi tối"],
      ["sleep", "/sliːp/", "verb", "ngủ"]
    ],
    situation: "describing a normal day",
    viSituation: "mô tả một ngày bình thường"
  },
  "a1-food": {
    words: [
      ["rice", "/raɪs/", "noun", "cơm, gạo"],
      ["water", "/ˈwɔːtər/", "noun", "nước"],
      ["coffee", "/ˈkɔːfi/", "noun", "cà phê"],
      ["hungry", "/ˈhʌŋɡri/", "adjective", "đói"],
      ["menu", "/ˈmenjuː/", "noun", "thực đơn"],
      ["order", "/ˈɔːrdər/", "verb", "gọi món"]
    ],
    situation: "ordering a simple lunch",
    viSituation: "gọi bữa trưa đơn giản"
  },
  "a1-restaurant": {
    words: [
      ["table", "/ˈteɪbl/", "noun", "bàn"],
      ["menu", "/ˈmenjuː/", "noun", "thực đơn"],
      ["soup", "/suːp/", "noun", "súp"],
      ["bill", "/bɪl/", "noun", "hóa đơn"],
      ["please", "/pliːz/", "adverb", "làm ơn"],
      ["delicious", "/dɪˈlɪʃəs/", "adjective", "ngon"]
    ],
    situation: "ordering food in a small restaurant",
    viSituation: "gọi món ở một nhà hàng nhỏ"
  },
  "a1-shopping": {
    words: [
      ["price", "/praɪs/", "noun", "giá"],
      ["cheap", "/tʃiːp/", "adjective", "rẻ"],
      ["expensive", "/ɪkˈspensɪv/", "adjective", "đắt"],
      ["buy", "/baɪ/", "verb", "mua"],
      ["cash", "/kæʃ/", "noun", "tiền mặt"],
      ["receipt", "/rɪˈsiːt/", "noun", "hóa đơn"]
    ],
    situation: "buying a notebook in a shop",
    viSituation: "mua một quyển vở ở cửa hàng"
  },
  "a1-school": {
    words: [
      ["classroom", "/ˈklæsruːm/", "noun", "lớp học"],
      ["board", "/bɔːrd/", "noun", "bảng"],
      ["lesson", "/ˈlesn/", "noun", "bài học"],
      ["question", "/ˈkwestʃən/", "noun", "câu hỏi"],
      ["answer", "/ˈænsər/", "noun", "câu trả lời"],
      ["practice", "/ˈpræktɪs/", "noun", "luyện tập"]
    ],
    situation: "asking a question in class",
    viSituation: "đặt câu hỏi trong lớp"
  },
  "a1-daily-conversation": {
    words: [
      ["today", "/təˈdeɪ/", "adverb", "hôm nay"],
      ["fine", "/faɪn/", "adjective", "ổn, khỏe"],
      ["busy", "/ˈbɪzi/", "adjective", "bận"],
      ["home", "/hoʊm/", "noun", "nhà"],
      ["later", "/ˈleɪtər/", "adverb", "sau đó"],
      ["thanks", "/θæŋks/", "interjection", "cảm ơn"]
    ],
    situation: "having a short everyday conversation",
    viSituation: "có một cuộc hội thoại hằng ngày ngắn"
  },
  "a1-travel": {
    words: [
      ["street", "/striːt/", "noun", "đường phố"],
      ["turn", "/tɜːrn/", "verb", "rẽ"],
      ["left", "/left/", "noun", "bên trái"],
      ["right", "/raɪt/", "noun", "bên phải"],
      ["station", "/ˈsteɪʃən/", "noun", "nhà ga"],
      ["near", "/nɪr/", "preposition", "gần"]
    ],
    situation: "asking for directions to a station",
    viSituation: "hỏi đường đến nhà ga"
  },
  "a2-routines": {
    words: [
      ["usually", "/ˈjuːʒuəli/", "adverb", "thường xuyên"],
      ["sometimes", "/ˈsʌmtaɪmz/", "adverb", "thỉnh thoảng"],
      ["appointment", "/əˈpɔɪntmənt/", "noun", "cuộc hẹn"],
      ["plan", "/plæn/", "noun", "kế hoạch"],
      ["busy", "/ˈbɪzi/", "adjective", "bận"],
      ["relax", "/rɪˈlæks/", "verb", "thư giãn"]
    ],
    situation: "planning a weekday routine",
    viSituation: "lên kế hoạch cho ngày trong tuần"
  },
  "a2-city": {
    words: [
      ["traffic", "/ˈtræfɪk/", "noun", "giao thông"],
      ["museum", "/mjuˈziːəm/", "noun", "bảo tàng"],
      ["market", "/ˈmɑːrkɪt/", "noun", "chợ"],
      ["quiet", "/ˈkwaɪət/", "adjective", "yên tĩnh"],
      ["crowded", "/ˈkraʊdɪd/", "adjective", "đông đúc"],
      ["neighborhood", "/ˈneɪbərhʊd/", "noun", "khu phố"]
    ],
    situation: "describing a neighborhood",
    viSituation: "mô tả khu phố"
  },
  "a2-health": {
    words: [
      ["clinic", "/ˈklɪnɪk/", "noun", "phòng khám"],
      ["cough", "/kɔːf/", "noun", "cơn ho"],
      ["fever", "/ˈfiːvər/", "noun", "sốt"],
      ["medicine", "/ˈmedɪsən/", "noun", "thuốc"],
      ["rest", "/rest/", "verb", "nghỉ ngơi"],
      ["better", "/ˈbetər/", "adjective", "tốt hơn"]
    ],
    situation: "making a health appointment",
    viSituation: "đặt lịch khám bệnh"
  },
  "a2-work": {
    words: [
      ["schedule", "/ˈskedʒuːl/", "noun", "lịch trình"],
      ["meeting", "/ˈmiːtɪŋ/", "noun", "cuộc họp"],
      ["deadline", "/ˈdedlaɪn/", "noun", "hạn chót"],
      ["project", "/ˈprɑːdʒekt/", "noun", "dự án"],
      ["improve", "/ɪmˈpruːv/", "verb", "cải thiện"],
      ["finish", "/ˈfɪnɪʃ/", "verb", "hoàn thành"]
    ],
    situation: "talking about study and work plans",
    viSituation: "nói về kế hoạch học tập và công việc"
  },
  "a2-airport": {
    words: [
      ["passport", "/ˈpæspɔːrt/", "noun", "hộ chiếu"],
      ["boarding pass", "/ˈbɔːrdɪŋ pæs/", "noun", "thẻ lên máy bay"],
      ["gate", "/ɡeɪt/", "noun", "cổng"],
      ["flight", "/flaɪt/", "noun", "chuyến bay"],
      ["security", "/sɪˈkjʊrəti/", "noun", "khu kiểm tra an ninh"],
      ["departure", "/dɪˈpɑːrtʃər/", "noun", "sự khởi hành"]
    ],
    situation: "checking in and finding the gate at an airport",
    viSituation: "làm thủ tục và tìm cổng ở sân bay"
  },
  "a2-hotel": {
    words: [
      ["reservation", "/ˌrezərˈveɪʃn/", "noun", "đặt phòng"],
      ["reception", "/rɪˈsepʃn/", "noun", "quầy lễ tân"],
      ["key card", "/kiː kɑːrd/", "noun", "thẻ phòng"],
      ["room", "/ruːm/", "noun", "phòng"],
      ["breakfast", "/ˈbrekfəst/", "noun", "bữa sáng"],
      ["checkout", "/ˈtʃekaʊt/", "noun", "trả phòng"]
    ],
    situation: "checking in at a hotel reception",
    viSituation: "nhận phòng tại quầy lễ tân khách sạn"
  },
  "a2-travel": {
    words: [
      ["ticket", "/ˈtɪkɪt/", "noun", "vé"],
      ["delay", "/dɪˈleɪ/", "noun", "sự chậm trễ"],
      ["luggage", "/ˈlʌɡɪdʒ/", "noun", "hành lý"],
      ["platform", "/ˈplætfɔːrm/", "noun", "sân ga"],
      ["cancel", "/ˈkænsl/", "verb", "hủy"],
      ["arrive", "/əˈraɪv/", "verb", "đến nơi"]
    ],
    situation: "solving a travel problem",
    viSituation: "xử lý sự cố khi đi du lịch"
  },
  "a2-stories": {
    words: [
      ["yesterday", "/ˈjestərdeɪ/", "adverb", "hôm qua"],
      ["suddenly", "/ˈsʌdənli/", "adverb", "đột nhiên"],
      ["remember", "/rɪˈmembər/", "verb", "nhớ"],
      ["happen", "/ˈhæpən/", "verb", "xảy ra"],
      ["excited", "/ɪkˈsaɪtɪd/", "adjective", "hào hứng"],
      ["story", "/ˈstɔːri/", "noun", "câu chuyện"]
    ],
    situation: "telling a short personal story",
    viSituation: "kể một câu chuyện cá nhân ngắn"
  },
  "a2-technology": {
    words: [
      ["message", "/ˈmesɪdʒ/", "noun", "tin nhắn"],
      ["download", "/ˌdaʊnˈloʊd/", "verb", "tải xuống"],
      ["password", "/ˈpæswɜːrd/", "noun", "mật khẩu"],
      ["screen", "/skriːn/", "noun", "màn hình"],
      ["connect", "/kəˈnekt/", "verb", "kết nối"],
      ["online", "/ˌɑːnˈlaɪn/", "adjective", "trực tuyến"]
    ],
    situation: "asking for help with a phone app",
    viSituation: "nhờ trợ giúp với ứng dụng điện thoại"
  },
  "a2-review": {
    words: [
      ["review", "/rɪˈvjuː/", "verb", "ôn tập"],
      ["mistake", "/mɪˈsteɪk/", "noun", "lỗi"],
      ["correct", "/kəˈrekt/", "verb", "sửa đúng"],
      ["score", "/skɔːr/", "noun", "điểm số"],
      ["goal", "/ɡoʊl/", "noun", "mục tiêu"],
      ["progress", "/ˈprɑːɡres/", "noun", "tiến bộ"]
    ],
    situation: "reviewing a week of study",
    viSituation: "ôn lại một tuần học"
  },
  "b1-news": {
    words: [
      ["report", "/rɪˈpɔːrt/", "noun", "bản tin"],
      ["according to", "/əˈkɔːrdɪŋ tuː/", "phrase", "theo như"],
      ["increase", "/ɪnˈkriːs/", "verb", "tăng"],
      ["reduce", "/rɪˈduːs/", "verb", "giảm"],
      ["local", "/ˈloʊkl/", "adjective", "địa phương"],
      ["expert", "/ˈekspɜːrt/", "noun", "chuyên gia"]
    ],
    situation: "summarising a slow news story",
    viSituation: "tóm tắt một bản tin chậm"
  },
  "b1-opinions": {
    words: [
      ["opinion", "/əˈpɪnjən/", "noun", "ý kiến"],
      ["reason", "/ˈriːzn/", "noun", "lý do"],
      ["advantage", "/ədˈvæntɪdʒ/", "noun", "lợi thế"],
      ["disadvantage", "/ˌdɪsədˈvæntɪdʒ/", "noun", "bất lợi"],
      ["however", "/haʊˈevər/", "adverb", "tuy nhiên"],
      ["example", "/ɪɡˈzæmpl/", "noun", "ví dụ"]
    ],
    situation: "giving an opinion about online learning",
    viSituation: "nêu ý kiến về học trực tuyến"
  },
  "b1-workplace": {
    words: [
      ["colleague", "/ˈkɑːliːɡ/", "noun", "đồng nghiệp"],
      ["request", "/rɪˈkwest/", "noun", "yêu cầu"],
      ["confirm", "/kənˈfɜːrm/", "verb", "xác nhận"],
      ["task", "/tæsk/", "noun", "nhiệm vụ"],
      ["update", "/ˈʌpdeɪt/", "noun", "cập nhật"],
      ["polite", "/pəˈlaɪt/", "adjective", "lịch sự"]
    ],
    situation: "asking a colleague for an update",
    viSituation: "hỏi đồng nghiệp về tiến độ"
  },
  "b1-job-interview": {
    words: [
      ["experience", "/ɪkˈspɪriəns/", "noun", "kinh nghiệm"],
      ["strength", "/streŋθ/", "noun", "điểm mạnh"],
      ["position", "/pəˈzɪʃn/", "noun", "vị trí công việc"],
      ["responsibility", "/rɪˌspɑːnsəˈbɪləti/", "noun", "trách nhiệm"],
      ["teamwork", "/ˈtiːmwɜːrk/", "noun", "làm việc nhóm"],
      ["challenge", "/ˈtʃælɪndʒ/", "noun", "thử thách"]
    ],
    situation: "answering common questions in a job interview",
    viSituation: "trả lời câu hỏi thường gặp trong phỏng vấn xin việc"
  },
  "b1-reading": {
    words: [
      ["chapter", "/ˈtʃæptər/", "noun", "chương sách"],
      ["character", "/ˈkærəktər/", "noun", "nhân vật"],
      ["setting", "/ˈsetɪŋ/", "noun", "bối cảnh"],
      ["describe", "/dɪˈskraɪb/", "verb", "mô tả"],
      ["journey", "/ˈdʒɜːrni/", "noun", "hành trình"],
      ["wonder", "/ˈwʌndər/", "noun", "điều kỳ lạ"]
    ],
    situation: "reading an adapted public-domain story",
    viSituation: "đọc truyện rút gọn từ nguồn mở"
  },
  "b1-culture": {
    words: [
      ["custom", "/ˈkʌstəm/", "noun", "phong tục"],
      ["festival", "/ˈfestɪvl/", "noun", "lễ hội"],
      ["community", "/kəˈmjuːnəti/", "noun", "cộng đồng"],
      ["traditional", "/trəˈdɪʃənl/", "adjective", "truyền thống"],
      ["celebrate", "/ˈselɪbreɪt/", "verb", "ăn mừng"],
      ["respect", "/rɪˈspekt/", "noun", "sự tôn trọng"]
    ],
    situation: "explaining a local festival",
    viSituation: "giải thích một lễ hội địa phương"
  },
  "b1-environment": {
    words: [
      ["environment", "/ɪnˈvaɪrənmənt/", "noun", "môi trường"],
      ["pollution", "/pəˈluːʃən/", "noun", "ô nhiễm"],
      ["recycle", "/ˌriːˈsaɪkl/", "verb", "tái chế"],
      ["protect", "/prəˈtekt/", "verb", "bảo vệ"],
      ["resource", "/ˈriːsɔːrs/", "noun", "tài nguyên"],
      ["solution", "/səˈluːʃən/", "noun", "giải pháp"]
    ],
    situation: "discussing a small environmental action",
    viSituation: "thảo luận hành động bảo vệ môi trường"
  },
  "b1-email": {
    words: [
      ["subject", "/ˈsʌbdʒekt/", "noun", "tiêu đề"],
      ["attach", "/əˈtætʃ/", "verb", "đính kèm"],
      ["regards", "/rɪˈɡɑːrdz/", "noun", "lời chào cuối thư"],
      ["reply", "/rɪˈplaɪ/", "verb", "trả lời"],
      ["available", "/əˈveɪləbl/", "adjective", "có sẵn, rảnh"],
      ["schedule", "/ˈskedʒuːl/", "noun", "lịch trình"]
    ],
    situation: "writing a polite email",
    viSituation: "viết email lịch sự"
  },
  "b1-review": {
    words: [
      ["summarise", "/ˈsʌməraɪz/", "verb", "tóm tắt"],
      ["compare", "/kəmˈper/", "verb", "so sánh"],
      ["explain", "/ɪkˈspleɪn/", "verb", "giải thích"],
      ["support", "/səˈpɔːrt/", "verb", "ủng hộ"],
      ["detail", "/ˈdiːteɪl/", "noun", "chi tiết"],
      ["fluency", "/ˈfluːənsi/", "noun", "độ trôi chảy"]
    ],
    situation: "reviewing B1 skills",
    viSituation: "ôn tập kỹ năng B1"
  },
  "b2-analysis": {
    words: [
      ["trend", "/trend/", "noun", "xu hướng"],
      ["impact", "/ˈɪmpækt/", "noun", "tác động"],
      ["evidence", "/ˈevɪdəns/", "noun", "bằng chứng"],
      ["significant", "/sɪɡˈnɪfɪkənt/", "adjective", "đáng kể"],
      ["claim", "/kleɪm/", "noun", "luận điểm"],
      ["context", "/ˈkɑːntekst/", "noun", "bối cảnh"]
    ],
    situation: "analysing a news report",
    viSituation: "phân tích một bản tin"
  },
  "b2-arguments": {
    words: [
      ["argument", "/ˈɑːrɡjumənt/", "noun", "lập luận"],
      ["counterargument", "/ˈkaʊntərɑːrɡjumənt/", "noun", "phản biện"],
      ["persuade", "/pərˈsweɪd/", "verb", "thuyết phục"],
      ["assumption", "/əˈsʌmpʃən/", "noun", "giả định"],
      ["balanced", "/ˈbælənst/", "adjective", "cân bằng"],
      ["conclude", "/kənˈkluːd/", "verb", "kết luận"]
    ],
    situation: "building a balanced argument",
    viSituation: "xây dựng lập luận cân bằng"
  },
  "b2-academic": {
    words: [
      ["abstract", "/ˈæbstrækt/", "noun", "tóm tắt học thuật"],
      ["method", "/ˈmeθəd/", "noun", "phương pháp"],
      ["data", "/ˈdeɪtə/", "noun", "dữ liệu"],
      ["interpret", "/ɪnˈtɜːrprət/", "verb", "diễn giải"],
      ["factor", "/ˈfæktər/", "noun", "yếu tố"],
      ["outcome", "/ˈaʊtkʌm/", "noun", "kết quả"]
    ],
    situation: "reading a short academic-style paragraph",
    viSituation: "đọc đoạn văn phong cách học thuật"
  },
  "b2-professional": {
    words: [
      ["proposal", "/prəˈpoʊzl/", "noun", "đề xuất"],
      ["priority", "/praɪˈɔːrəti/", "noun", "ưu tiên"],
      ["stakeholder", "/ˈsteɪkhoʊldər/", "noun", "bên liên quan"],
      ["evaluate", "/ɪˈvæljueɪt/", "verb", "đánh giá"],
      ["recommend", "/ˌrekəˈmend/", "verb", "khuyến nghị"],
      ["deadline", "/ˈdedlaɪn/", "noun", "hạn chót"]
    ],
    situation: "writing a professional recommendation",
    viSituation: "viết khuyến nghị trong công việc"
  },
  "b2-literature": {
    words: [
      ["narrator", "/nəˈreɪtər/", "noun", "người kể chuyện"],
      ["theme", "/θiːm/", "noun", "chủ đề"],
      ["symbol", "/ˈsɪmbl/", "noun", "biểu tượng"],
      ["tone", "/toʊn/", "noun", "giọng văn"],
      ["contrast", "/ˈkɑːntræst/", "noun", "sự tương phản"],
      ["interpretation", "/ɪnˌtɜːrprəˈteɪʃən/", "noun", "cách diễn giải"]
    ],
    situation: "reading a public-domain literature extract",
    viSituation: "đọc trích đoạn văn học không hạn chế bản quyền"
  },
  "b2-science": {
    words: [
      ["innovation", "/ˌɪnəˈveɪʃən/", "noun", "đổi mới"],
      ["device", "/dɪˈvaɪs/", "noun", "thiết bị"],
      ["research", "/rɪˈsɜːrtʃ/", "noun", "nghiên cứu"],
      ["efficient", "/ɪˈfɪʃnt/", "adjective", "hiệu quả"],
      ["predict", "/prɪˈdɪkt/", "verb", "dự đoán"],
      ["ethical", "/ˈeθɪkl/", "adjective", "thuộc đạo đức"]
    ],
    situation: "listening to a science and technology report",
    viSituation: "nghe bản tin khoa học và công nghệ"
  },
  "b2-social": {
    words: [
      ["inequality", "/ˌɪnɪˈkwɑːləti/", "noun", "bất bình đẳng"],
      ["access", "/ˈækses/", "noun", "khả năng tiếp cận"],
      ["policy", "/ˈpɑːləsi/", "noun", "chính sách"],
      ["community", "/kəˈmjuːnəti/", "noun", "cộng đồng"],
      ["debate", "/dɪˈbeɪt/", "noun", "tranh luận"],
      ["perspective", "/pərˈspektɪv/", "noun", "góc nhìn"]
    ],
    situation: "discussing a social issue",
    viSituation: "thảo luận một vấn đề xã hội"
  },
  "b2-review": {
    words: [
      ["synthesize", "/ˈsɪnθəsaɪz/", "verb", "tổng hợp"],
      ["evaluate", "/ɪˈvæljueɪt/", "verb", "đánh giá"],
      ["justify", "/ˈdʒʌstɪfaɪ/", "verb", "biện minh, giải thích hợp lý"],
      ["coherence", "/koʊˈhɪrəns/", "noun", "tính mạch lạc"],
      ["register", "/ˈredʒɪstər/", "noun", "văn phong"],
      ["accuracy", "/ˈækjərəsi/", "noun", "độ chính xác"]
    ],
    situation: "reviewing B2 communication skills",
    viSituation: "ôn tập kỹ năng giao tiếp B2"
  }
};

function makeVocabulary(topicId, seed) {
  return seed.words.map(([word, ipa, partOfSpeech, meaning], index) => ({
    id: `${topicId}-${word.replace(/\s+/g, "-")}`,
    word,
    ipa,
    partOfSpeech,
    meaning,
    example: makeExample(word, index),
    translation: makeTranslation(word, meaning)
  }));
}

function makeExample(word, index) {
  const samples = [
    `Please use "${word}" in a simple sentence.`,
    `The teacher asked us to notice the word "${word}".`,
    `I can understand "${word}" when I hear it in context.`,
    `We practised "${word}" with a partner.`,
    `This lesson helps me remember "${word}".`,
    `Try to say "${word}" clearly and naturally.`
  ];
  return samples[index % samples.length];
}

function makeTranslation(word, meaning) {
  return `Câu ví dụ giúp ghi nhớ "${word}", nghĩa là "${meaning}".`;
}

function makeDialogue(seed, level) {
  const complexLine =
    level === "b2"
      ? "Could you explain the main argument and the evidence behind it?"
      : level === "b1"
        ? "Can you give one reason and one example?"
        : level === "a2"
          ? "What happened, and what are you going to do next?"
          : "What is your name?";

  return [
    {
      speaker: "Nam",
      text: `Hi Anna, today we are practising ${seed.situation}.`,
      pronunciation: "Đọc chậm, ngắt sau cụm mở đầu.",
      translation: `Chào Anna, hôm nay chúng ta luyện ${seed.viSituation}.`
    },
    {
      speaker: "Anna",
      text: "Great. I will listen first, then I will answer.",
      pronunciation: "Nhấn vào listen first và answer.",
      translation: "Tuyệt. Tôi sẽ nghe trước, rồi tôi sẽ trả lời."
    },
    {
      speaker: "Nam",
      text: complexLine,
      pronunciation: "Giữ nhịp tự nhiên, không đọc từng từ rời rạc.",
      translation:
        level === "b2"
          ? "Bạn có thể giải thích luận điểm chính và bằng chứng phía sau không?"
          : level === "b1"
            ? "Bạn có thể đưa ra một lý do và một ví dụ không?"
            : level === "a2"
              ? "Chuyện gì đã xảy ra, và tiếp theo bạn sẽ làm gì?"
              : "Tên bạn là gì?"
    }
  ];
}

function makeListening(topic, seed, level) {
  const source = sourceByLevel[level];
  return {
    title: `${topic.title} - listening transcript`,
    sourceGuide: source.id,
    sourceName: source.name,
    sourceUrl: source.url,
    transcript:
      level === "b2"
        ? `In this report, the speaker presents ${seed.situation}. The main claim is introduced carefully, followed by evidence, a limitation, and a possible consequence. Learners should identify the claim, the supporting detail, and the speaker's cautious language.`
        : level === "b1"
          ? `Today we hear a short report about ${seed.situation}. The speaker gives the main idea, one reason, and one example. Listen for words that connect ideas, such as because, however, and for example.`
          : level === "a2"
            ? `Anna talks about ${seed.situation}. She says what happened, how she felt, and what she is going to do next. Listen for past verbs and future plans.`
            : `Anna and Nam practise ${seed.situation}. Listen for names, simple questions, and short answers.`,
    tasks: [
      "Nghe lần 1 để lấy ý chính.",
      "Nghe lần 2 và ghi 3 từ khóa.",
      "Nghe lần 3 rồi đọc transcript thành tiếng."
    ]
  };
}

function makeReading(topic, seed, level) {
  const b2Literature = topic.id === "b2-literature";
  return {
    title: `${topic.title} - reading`,
    sourceGuide: b2Literature ? "gutenberg" : level === "b2" ? "british-council" : "voa",
    sourceName: b2Literature ? "Project Gutenberg public-domain reading model" : "Original CEFR reading text",
    sourceUrl: b2Literature ? "https://www.gutenberg.org/" : sourceByLevel[level].url,
    text:
      level === "b2"
        ? `A thoughtful reader does not only ask what the text says, but also how the writer builds meaning. In this ${topic.title.toLowerCase()} lesson, you compare claims, notice tone, and decide whether the evidence is strong enough. The aim is not to translate every word, but to understand structure, purpose, and implied meaning.`
        : level === "b1"
          ? `This short text is about ${seed.situation}. It has a clear topic sentence, supporting details, and a final comment. Read it once for the main idea, then read again to find useful phrases for speaking and writing.`
          : level === "a2"
            ? `This text describes ${seed.situation}. The sentences are short, but they include past actions and future plans. Read and underline the verbs.`
            : `This is a short text about ${seed.situation}. Read it and find the names, places, and simple actions.`,
    tasks: [
      "Tìm ý chính của đoạn.",
      "Gạch chân 3 cụm từ hữu ích.",
      "Viết lại 1 câu bằng lời của bạn."
    ]
  };
}

function makeExercises(topic, seed, level, vocabulary) {
  const firstWord = vocabulary[0];
  const secondWord = vocabulary[1] ?? firstWord;
  const grammarAnswer = level === "a1" ? "am" : level === "a2" ? "visited" : level === "b1" ? "however" : "appears";

  return [
    {
      id: `${topic.id}-q1`,
      type: "multiple-choice",
      skill: "vocabulary",
      prompt: `"${firstWord.word}" nghĩa là gì?`,
      choices: [firstWord.meaning, secondWord.meaning, "không liên quan", "một địa điểm"],
      answer: firstWord.meaning,
      explanation: `Từ "${firstWord.word}" trong bài này nghĩa là "${firstWord.meaning}".`
    },
    {
      id: `${topic.id}-q2`,
      type: "fill-blank",
      skill: "grammar",
      prompt:
        level === "b2"
          ? "It ___ that the problem is more complex than it first seemed."
          : level === "b1"
            ? "I agree with the idea. ___, we need more evidence."
            : level === "a2"
              ? "Yesterday, I ___ the museum."
              : "I ___ a student.",
      answer: grammarAnswer,
      explanation: "Câu này kiểm tra điểm ngữ pháp trọng tâm của cấp độ."
    },
    {
      id: `${topic.id}-q3`,
      type: "listening",
      skill: "listening",
      prompt: `Nghe và gõ lại câu: ${topic.title} is useful for daily English.`,
      speakText: `${topic.title} is useful for daily English.`,
      answer: `${topic.title.toLowerCase()} is useful for daily english`,
      explanation: "Bài nghe-gõ lại giúp nối phát âm với chính tả."
    },
    {
      id: `${topic.id}-q4`,
      type: "translation",
      skill: "translation",
      prompt: `Dịch ý chính sang tiếng Anh: Tôi đang luyện ${topic.viTitle.toLowerCase()}.`,
      answer: `i am practising ${topic.title.toLowerCase()}`,
      explanation: "Có thể dùng 'I am practising...' để nói kỹ năng/chủ đề đang học."
    }
  ];
}

function makeLesson(topic) {
  const level = topic.level;
  const seed = topicSeeds[topic.id];
  const vocabulary = makeVocabulary(topic.id, seed);
  const source = sourceByLevel[level];

  return {
    id: `${topic.id}-1`,
    level,
    topicId: topic.id,
    title: `${topic.title}: core lesson`,
    slug: `${topic.id}-core-lesson`,
    description: `Bài mẫu ${level.toUpperCase()} về ${topic.viTitle.toLowerCase()}, kết hợp từ vựng CEFR, nghe transcript, đọc hiểu, hội thoại và luyện tập.`,
    estimatedMinutes: level === "b2" ? 20 : level === "b1" ? 18 : 15,
    source: {
      guide: source.id,
      name: source.name,
      url: source.url,
      note:
        source.id === "gutenberg"
          ? "Dùng cho mô hình bài đọc B2; khi thêm trích đoạn thật cần kiểm tra giấy phép từng ebook."
          : "Dùng làm nguồn định hướng chủ đề, transcript và phong cách bài nghe; nội dung trong MVP là biên soạn nguyên bản."
    },
    vocabulary,
    grammarPoints: levelGrammar[level],
    dialogue: makeDialogue(seed, level),
    listening: makeListening(topic, seed, level),
    reading: makeReading(topic, seed, level),
    exercises: makeExercises(topic, seed, level, vocabulary)
  };
}

const generatedLessons = topics
  .filter((topic) => ["a1", "a2", "b1", "b2"].includes(topic.level))
  .map(makeLesson);

export const lessons = [...generatedLessons, ...sourcedLessons];
