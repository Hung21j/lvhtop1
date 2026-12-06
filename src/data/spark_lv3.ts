import { IC3Question } from "./ic3Questions";

// ===================== OT1: LEVEL 3 (CUỘC SỐNG TRỰC TUYẾN & AN TOÀN SỐ) =====================

export const SPARK_LEVEL3: IC3Question[] = [
    {
    id: "spark-l3-ot1-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 1,
    order: 1,
    type: "multiple_choice",
    text: "Ứng dụng nào sau đây được gọi là trình duyệt web (Web Browser) dùng để mở và xem các trang web trên mạng?",
    options: [
      { key: "A", text: "Google Chrome" },
      { key: "B", text: "Microsoft Word" },
      { key: "C", text: "Paint" },
      { key: "D", text: "Windows Media Player" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Google Chrome",
    explanation: "Google Chrome, Microsoft Edge, Mozilla Firefox là các trình duyệt web cho phép truy cập Internet."
  },
  {
    id: "spark-l3-ot1-02",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 2,
    order: 2,
    type: "multiple_choice",
    text: "Khi một người lạ trên mạng nhắn tin hỏi tên thật, địa chỉ nhà hoặc số điện thoại của em, em nên làm gì?",
    options: [
      { key: "A", text: "Cung cấp ngay đầy đủ thông tin" },
      { key: "B", text: "Không chia sẻ và báo ngay cho cha mẹ hoặc thầy cô giáo biết" },
      { key: "C", text: "Gửi thêm ảnh chụp nhà và trường học" },
      { key: "D", text: "Hẹn gặp người lạ ở công viên" }
    ],
    correctKeys: ["B"],
    correctAnswerText: "B. Không chia sẻ và báo ngay cho cha mẹ hoặc thầy cô giáo biết",
    explanation: "Bảo vệ thông tin cá nhân là nguyên tắc quan trọng nhất đối với học sinh khi tham gia môi trường mạng Internet."
  },
  {
    id: "spark-l3-ot1-03",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 3,
    order: 3,
    type: "multiple_choice",
    text: "Mật khẩu (Password) như thế nào được coi là mật khẩu mạnh và an toàn?",
    options: [
      { key: "A", text: "123456" },
      { key: "B", text: "Ngày sinh nhật của em" },
      { key: "C", text: "Kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt, không dễ đoán" },
      { key: "D", text: "Tên của chú thú cưng" }
    ],
    correctKeys: ["C"],
    correctAnswerText: "C. Kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt, không dễ đoán",
    explanation: "Mật khẩu an toàn cần đủ dài và kết hợp chữ hoa, chữ thường, số cùng ký tự đặc biệt (ví dụ: Sao@Vang2025)."
  },
  {
    id: "spark-l3-ot1-04",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 4,
    order: 4,
    type: "matching",
    text: "Hãy ghép các nút điều hướng trên trình duyệt web với chức năng của chúng:",
    pairs: [
      { left: "Nút mũi tên quay lại (Back)", right: "Quay trở về trang web vừa xem trước đó" },
      { left: "Nút mũi tên tròn (Reload/Refresh)", right: "Tải lại trang web để cập nhật nội dung mới" },
      { left: "Nút hình ngôi nhà (Home)", right: "Đưa người dùng quay về trang chủ mặc định" },
      { left: "Nút dấu sao (Bookmark / Yêu thích)", right: "Lưu địa chỉ trang web vào danh sách yêu thích để mở lại nhanh" }
    ],
    explanation: "Các nút điều hướng của trình duyệt web giúp người dùng di chuyển thuận tiện giữa các trang tin."
  },
  {
    id: "spark-l3-ot1-05",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 5,
    order: 5,
    type: "yes_no",
    text: "Xác định các hành động sau về văn hóa ứng xử trên mạng là NÊN LÀM hay KHÔNG NÊN LÀM:",
    trueColumnLabel: "NÊN LÀM",
    falseColumnLabel: "KHÔNG NÊN LÀM",
    statements: [
      { text: "Nói lời lịch sự, thân thiện và tôn trọng người khác khi bình luận trên mạng.", correct: "True" },
      { text: "Dùng từ ngữ thô tục hoặc chế giễu bạn bè trong các nhóm chat lớp.", correct: "False" },
      { text: "Hỏi ý kiến bạn bè trước khi đăng ảnh có mặt bạn lên mạng xã hội.", correct: "True" },
      { text: "Tải về và mở các tệp tin lạ đính kèm trong thư rác từ người không quen biết.", correct: "False" }
    ],
    explanation: "Hành vi văn minh trên mạng và cẩn trọng với tệp tin lạ giúp bảo vệ thiết bị và xây dựng môi trường mạng tích cực."
  },
  {
    id: "spark-l3-ot1-06",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 6,
    order: 6,
    type: "multiple_choice",
    text: "Dịch vụ thư điện tử (Email) dùng để làm gì?",
    options: [
      { key: "A", text: "Gửi và nhận thư từ, tài liệu học tập qua mạng Internet" },
      { key: "B", text: "Nấu ăn tự động" },
      { key: "C", text: "Đo nhiệt độ phòng học" },
      { key: "D", text: "Bơm mực cho máy in" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Gửi và nhận thư từ, tài liệu học tập qua mạng Internet",
    explanation: "Email (thư điện tử) cho phép gửi và nhận thư, hình ảnh, bài tập nhanh chóng qua mạng."
  },

  // ===================== OT2 / OT3 / GM1: LEVEL 3 =====================
  {
    id: "spark-l3-ot2-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 1,
    order: 7,
    type: "multiple_choice",
    text: "Công cụ tìm kiếm trực tuyến phổ biến nhất trên Internet hiện nay là gì?",
    options: [
      { key: "A", text: "Google Search" },
      { key: "B", text: "Đồng hồ báo thức" },
      { key: "C", text: "Trình soạn thảo văn bản Word" },
      { key: "D", text: "Bàn phím số" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Google Search",
    explanation: "Google Search là máy tìm kiếm lớn nhất, giúp tra cứu tài liệu học tập, tranh ảnh và kiến thức bổ ích."
  },
  {
    id: "spark-l3-ot2-02",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 2,
    order: 8,
    type: "multiple_choice",
    text: "Để giữ gìn sức khỏe đôi mắt và thể lực khi dùng máy tính, sau mỗi 30 - 45 phút học tập, em nên:",
    options: [
      { key: "A", text: "Đứng dậy vận động nhẹ, nhìn ra xa vào cây xanh và chớp mắt thư giãn" },
      { key: "B", text: "Chơi tiếp trò chơi điện tử thêm 3 tiếng" },
      { key: "C", text: "Nhìn thật sát vào màn hình máy tính" },
      { key: "D", text: "Đọc truyện tranh trong phòng tối" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Đứng dậy vận động nhẹ, nhìn ra xa vào cây xanh và chớp mắt thư giãn",
    explanation: "Nghỉ ngơi và thư giãn mắt định kỳ giúp tránh mỏi mắt, cận thị và giữ gìn sức khỏe cột sống."
  },
  {
    id: "spark-l3-ot3-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 1,
    order: 9,
    type: "multiple_choice",
    text: "Biểu tượng ổ khóa màu xám hoặc xanh nằm ở bên cạnh địa chỉ trang web (https://) thể hiện điều gì?",
    options: [
      { key: "A", text: "Trang web được mã hóa bảo mật an toàn cho kết nối truyền tải dữ liệu" },
      { key: "B", text: "Trang web bị khóa không cho học sinh xem" },
      { key: "C", text: "Trang web đã bị virus tấn công" },
      { key: "D", text: "Máy tính sắp hết pin" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Trang web được mã hóa bảo mật an toàn cho kết nối truyền tải dữ liệu",
    explanation: "Giao thức HTTPS cùng biểu tượng ổ khóa chứng minh kết nối giữa máy tính và trang web được bảo mật mã hóa an toàn."
  },
  {
    id: "spark-l3-gm1-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "GM1",
    questionNumber: 1,
    order: 10,
    type: "multiple_choice",
    text: "Hiện tượng có người gửi tin nhắn đe dọa, chê bai xấu xí hoặc tẩy chay bạn bè trên không gian mạng được gọi là gì?",
    options: [
      { key: "A", text: "Bắt nạt qua mạng (Cyberbullying)" },
      { key: "B", text: "Học nhóm vui vẻ" },
      { key: "C", text: "Trò chơi trí tuệ" },
      { key: "D", text: "Kết nối cộng đồng văn minh" }
    ],
    correctKeys: ["A"],
    correctAnswerText: "A. Bắt nạt qua mạng (Cyberbullying)",
    explanation: "Bắt nạt qua mạng (Cyberbullying) là hành vi xấu cần được ngăn chặn. Em nên báo ngay cho người lớn khi thấy hiện tượng này."
  }
];