import { IC3Question } from "./ic3Questions";

// ===================== OT1: LEVEL 3 (CUỘC SỐNG TRỰC TUYẾN & AN TOÀN SỐ) =====================

export const SPARK_LEVEL3: IC3Question[] = [
    // Dữ liệu câu hỏi Spark Level 3 — SPARK_LV3_OT1 (id: "spark-l3-ot1-01" -> "spark-l3-ot1-42", levelId: "spark-level-33", program: "spark", subsetId: "OT1")

  {
    id: "spark-l3-ot1-01",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 1,
    type: "yes_no",
    text: "Em hãy chọn Có nếu là tùy chọn để khắc phục sự cố cơ bản trong công nghệ và chọn Không nếu không phải.",
    statements: [
      { text: "Khởi động lại thiết bị", correct: "True" },
      { text: "Ngắt kết nối nguồn điện khỏi tòa nhà chính", correct: "False" },
      { text: "Làm mới hoặc tải lại (Refresh/Reload) trình duyệt web của em", correct: "True" },
      { text: "Kiểm tra xem tất cả dây cáp đã được kết nối đúng cách chưa", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-02",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 2,
    type: "yes_no",
    text: "Em hãy chọn Có nếu tùy chọn là thành phần của URL và chọn Không nếu không phải.",
    statements: [
      { text: "Giao thức (Protocol)", correct: "True" },
      { text: "Tên miền (Domain Name)", correct: "True" },
      { text: "Chuỗi truy vấn (Query String)", correct: "True" },
      { text: "Neo (Anchor)", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-03",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 3,
    type: "yes_no",
    text: "Em hãy cho biết, những bước nào liên quan đến việc lấy thông tin trực tuyến? Em hãy chọn Có nếu đây là bước bắt buộc và ngược lại chọn Không.",
    statements: [
      { text: "Nhập URL", correct: "True" },
      { text: "Khởi động lại thiết bị", correct: "False" },
      { text: "Thông tin từ máy chủ trả về và hiển thị trên trình duyệt", correct: "True" },
      { text: "URL phân giải thành địa chỉ IP", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-04",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Em hãy cho biết, USB Drive dùng để làm gì?",
    options: [
      { key: "A", text: "Lưu trữ và truyền dữ liệu" },
      { key: "B", text: "Gửi và nhận tin nhắn SMS" },
      { key: "C", text: "Chụp ảnh" },
      { key: "D", text: "Chơi game" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-05",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Em hãy hoàn thành phát biểu dưới đây bằng cách chọn câu trả lời đúng: ______________ là một bộ quy tắc được các máy tính sử dụng để giao tiếp nhau.",
    options: [
      { key: "A", text: "Giao thức (Protocol)" },
      { key: "B", text: "Mạng (Network)" },
      { key: "C", text: "Diễn đàn (Forum)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-06",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Em hãy cho biết, giao thức nào đảm bảo kết nối an toàn và được mã hóa giữa trình duyệt web và trang web?",
    options: [
      { key: "A", text: "SMTP" },
      { key: "B", text: "HTTPS" },
      { key: "C", text: "FTP" },
      { key: "D", text: "HTTP" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-07",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Em hãy cho biết, bước khắc phục sự cố cơ bản cần thử trên thiết bị âm thanh không hoạt động là gì?",
    options: [
      { key: "A", text: "Kiểm tra các điều khiển âm lượng" },
      { key: "B", text: "Thay thế thiết bị" },
      { key: "C", text: "Cài đặt một card âm thanh mới" },
      { key: "D", text: "Điều chỉnh độ sáng màn hình" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-08",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào dưới đây Không phải là một phần của URL?",
    options: [
      { key: "A", text: "Tên miền phụ (Subdomain)" },
      { key: "B", text: "Tên miền (Domain Name)" },
      { key: "C", text: "Địa chỉ IP (IP Address)" },
      { key: "D", text: "Giao thức (Protocol)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-09",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của địa chỉ IP là gì?",
    options: [
      { key: "A", text: "Gửi và nhận email" },
      { key: "B", text: "Chơi các tập tin âm nhạc" },
      { key: "C", text: "Xác định vị trí của một trang web" },
      { key: "D", text: "Điều khiển các thiết bị ngoại vi của máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-10",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Em tin tưởng tên miền nào nhất khi tìm kiếm thông tin cập nhật về du lịch nước ngoài?",
    options: [
      { key: "A", text: ".net" },
      { key: "B", text: ".gov" },
      { key: "C", text: ".xyz" },
      { key: "D", text: ".com" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-11",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Em không kết nối được với Internet ở nhà mình, không ai khác trong nhà gặp vấn đề này. Em nên làm gì trước tiên để khắc phục?",
    options: [
      { key: "A", text: "Di chuyển đến gần bộ định tuyến hơn" },
      { key: "B", text: "Thay pin cho thiết bị của em" },
      { key: "C", text: "Tắt hoặc vô hiệu hóa Bluetooth trên thiết bị của em" },
      { key: "D", text: "Khởi động lại (Reset) bộ chuyển đổi không dây (Wireless Adapter) trên thiết bị của em" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-12",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Em hãy cho biết, tuỳ chọn nào là đúng khi nói về khả năng tiếp cận công nghệ?",
    options: [
      { key: "A", text: "Quá trình lưu trữ dữ liệu trên đám mây" },
      { key: "B", text: "Khả năng kết nối với mạng" },
      { key: "C", text: "Sự dễ dàng sử dụng và sẵn có của công nghệ dành cho người khuyết tật" },
      { key: "D", text: "Cách dữ liệu được gửi qua Internet" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-13",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của địa chỉ IP (Internet Protocol) là gì?",
    options: [
      { key: "A", text: "Xác định các thiết bị hỗ trợ Internet trên mạng máy tính" },
      { key: "B", text: "Gửi và nhận email" },
      { key: "C", text: "Xác định vị trí địa chỉ vật lý của trang web" },
      { key: "D", text: "Xác định thông tin cá nhân của người dùng" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-14",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Em hãy cho biết, Internet là gì?",
    options: [
      { key: "A", text: "Một mạng lưới toàn cầu gồm các máy tính và thiết bị được kết nối" },
      { key: "B", text: "Một vị trí vật lý nơi dữ liệu được lưu trữ" },
      { key: "C", text: "Một thiết bị để thực hiện cuộc gọi điện thoại" },
      { key: "D", text: "Một trình duyệt web" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-15",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Em hãy cho biết, lợi ích của việc lưu trữ đám mây là gì?",
    options: [
      { key: "A", text: "Dữ liệu được tự động đồng bộ hóa trên tất cả thiết bị" },
      { key: "B", text: "Thông tin chỉ có thể được truy cập bởi một thiết bị tại một thời điểm" },
      { key: "C", text: "Bản in trên giấy (Physical Copies) của tài liệu được lưu trữ" },
      { key: "D", text: "Bất kì ai cũng có thể truy cập tập tin mà không cần xin phép" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-16",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 16,
    type: "matching",
    text: "Em cần mô tả các bước xảy ra khi dùng trình duyệt web của mình để truy cập www.companypro.net. Hoàn thành các câu dưới đây bằng cách chọn đúng tùy chọn tương ứng.",
    pairs: [
      { left: "Kết nối được thiết lập đến __________", right: "Máy chủ web (Web Server)" },
      { left: "__________ được gửi đến máy tính của người dùng", right: "Trang (Webpage)" },
      { left: "__________ hiển thị trang web", right: "Trình duyệt web (Web Browser)" }
    ]
  },
  {
    id: "spark-l3-ot1-17",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 17,
    type: "yes_no",
    text: "Em hãy chọn Có nếu tính năng của USB và chọn Không nếu không phải.",
    statements: [
      { text: "Có thể mang theo", correct: "True" },
      { text: "Không gian lưu trữ", correct: "True" },
      { text: "Truyền tải tập tin", correct: "True" },
      { text: "Kết nối không dây", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot1-18",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào dưới đây mô tả đúng về USB Drive?",
    options: [
      { key: "A", text: "Một không gian lưu trữ trên một ổ cứng" },
      { key: "B", text: "Một cơ sở dữ liệu lưu trữ các tập tin trực tuyến" },
      { key: "C", text: "Một thiết bị lưu trữ dạng cắm" },
      { key: "D", text: "Một thiết bị nhớ hoạt động trên đám mây" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-19",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 19,
    type: "yes_no",
    text: "Với mỗi phát biểu về công nghệ, em hãy chọn Có nếu phát biểu đó nói về một điều khả thi hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Các công nhân ở một khu mỏ có thể nhận được dữ liệu thời gian thực từ các công nhân ở một khu mỏ khác", correct: "True" },
      { text: "Một y tá làm việc từ xa có thể sử dụng dữ liệu y tế thời gian thực để chẩn đoán các vấn đề cho một bệnh nhân đang ở nhà", correct: "True" },
      { text: "Máy học (Machine Learning) có thể giúp các nhạc sĩ sáng tác thêm nhiều bài hát nổi tiếng", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-20",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Em hãy cho biết, thuật ngữ nào chỉ các bit dữ liệu nhỏ được thu thập bởi trang web mà em truy cập?",
    options: [
      { key: "A", text: "Cookies" },
      { key: "B", text: "Bảng tính" },
      { key: "C", text: "Tấn công xâm nhập (Hacking)" },
      { key: "D", text: "Dữ kiện" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-21",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Máy in của em ngừng in, em nên làm gì trước tiên để giải quyết vấn đề này?",
    options: [
      { key: "A", text: "Khởi động lại máy tính" },
      { key: "B", text: "Dọn sạch hàng chờ máy in" },
      { key: "C", text: "Thay đổi trình điều khiển máy in" },
      { key: "D", text: "Kiểm tra dây cáp hoặc kết nối của máy in" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-22",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Máy tính của em bị chậm. Em nên làm gì trước tiên?",
    options: [
      { key: "A", text: "Đóng các ứng dụng hoặc cửa sổ không sử dụng" },
      { key: "B", text: "Rút phích cắm máy tính" },
      { key: "C", text: "Cập nhật hệ điều hành" },
      { key: "D", text: "Nhấp chuột liên tục" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-23",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Em hãy cho biết, URL (Uniform Resource Locator) là gì?",
    options: [
      { key: "A", text: "Nhà phát hành của một trang web" },
      { key: "B", text: "Tên của một trang web" },
      { key: "C", text: "Địa chỉ của một trang web" },
      { key: "D", text: "Tác giả của một trang web" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-24",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Khi tìm một nhà hàng bán thức ăn nhanh trên mạng, hành động nào sẽ có thể giúp ẩn vị trí của em?",
    options: [
      { key: "A", text: "Bật duyệt web ở chế độ riêng tư" },
      { key: "B", text: "Tải phần mềm chặn quảng cáo" },
      { key: "C", text: "Xóa cookies của em" },
      { key: "D", text: "Xóa cache (bộ đệm ẩn) sau khi ngừng duyệt web" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-25",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Orson là tài xế xe buýt của một trường học. Anh ấy đang chở một đoàn học sinh đi thực tế tới một nơi chưa từng đến. Anh ấy có thể sử dụng loại công nghệ nào để giúp mình định hướng được vị trí cần đến?",
    options: [
      { key: "A", text: "Radio" },
      { key: "B", text: "GPS (Global Positioning System)" },
      { key: "C", text: "Máy phát MP3 (MP3 Player)" },
      { key: "D", text: "Quả địa cầu (Globe)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-26",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Em hãy cho biết, địa chỉ URL nào có định dạng đúng?",
    options: [
      { key: "A", text: "https://.companypro.net/test" },
      { key: "B", text: "https://www.companypro.net/test" },
      { key: "C", text: "http://www.companypro/test" },
      { key: "D", text: "https://www.companypro/net/test" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-27",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Em nên nhập www.companypro.net vào vị trí nào trên trình duyệt web để có thể truy cập trực tiếp đến trang web?",
    image: "/images/s-lv3-ot1-27.png",
    options: [
      { key: "A", text: "Vị trí A" },
      { key: "B", text: "Vị trí B" },
      { key: "C", text: "Vị trí C" },
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-28",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Em định quyên góp cho một tổ chức gây quỹ và muốn đảm bảo rằng mình đang ở đúng trang web. Tùy chọn nào sau đây là phần đuôi đúng cho trang web chính thức của một tổ chức phi lợi nhuận?",
    options: [
      { key: "A", text: ".net" },
      { key: "B", text: ".edu" },
      { key: "C", text: ".org" },
      { key: "D", text: ".com" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-29",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 29,
    type: "matching",
    text: "Em hãy di chuyển từng loại lưu trữ dữ liệu từ danh sách ở bên phải sang trường hợp sử dụng phù hợp ở bên trái.",
    pairs: [
      { left: "Ổ cứng (Hard Drive)", right: "Em chỉ muốn lưu trữ dữ liệu trên máy tính xách tay của mình" },
      { left: "Lưu trữ đám mây (Cloud Storage)", right: "Em muốn dữ liệu của mình được sao lưu và lưu trữ một cách an toàn bởi một công ty khác" },
      { left: "USB", right: "Em muốn sao chép hình ảnh giữa hai máy tính mà không cần kết nối mạng" }
    ]
  },
  {
    id: "spark-l3-ot1-30",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Em hãy cho biết, cài đặt thiết bị di động nào cho phép ứng dụng theo dõi vị trí của em?",
    options: [
      { key: "A", text: "Cài đặt Wi-Fi" },
      { key: "B", text: "Cài đặt vị trí" },
      { key: "C", text: "Cài đặt độ sáng màn hình" },
      { key: "D", text: "Cài đặt thông báo" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-31",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Em hãy cho biết, Catfishing là gì?",
    options: [
      { key: "A", text: "Một cách an toàn để kết bạn trực tuyến" },
      { key: "B", text: "Một môn thể thao liên quan đến câu cá" },
      { key: "C", text: "Một loại nghiên cứu được thực hiện trực tuyến" },
      { key: "D", text: "Giả vờ là người khác trên mạng để đánh lừa hoặc lừa đảo người khác" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-32",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tích cực là gì?",
    options: [
      { key: "A", text: "Sử dụng nền tảng trực tuyến để chia sẻ kiến thức và giúp đỡ người khác" },
      { key: "B", text: "Không báo cáo nội dung không phù hợp được tìm thấy trực tuyến" },
      { key: "C", text: "Tạo tài khoản giả để lừa gạt người khác" },
      { key: "D", text: "Chia sẻ thông tin cá nhân với người lạ trực tuyến" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-33",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tiêu cực là gì?",
    options: [
      { key: "A", text: "Khen ngợi tác phẩm nghệ thuật của một người bạn trực tuyến" },
      { key: "B", text: "Tham gia vào các dự án hợp tác trực tuyến" },
      { key: "C", text: "Khuyến khích bạn bè tôn trọng và tử tế trên mạng" },
      { key: "D", text: "Tải xuống tài liệu có bản quyền mà không được phép" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-34",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 34,
    type: "matching",
    text: "Em hãy di chuyển mỗi loại tin tặc (Hacker) từ danh sách ở bên phải sang ví dụ tương ứng ở bên trái.",
    pairs: [
      { left: "Tin tặc có đạo đức (Ethical Hacker)", right: "Kiểm tra hệ thống mạng của một công ty để xem có dễ để tìm mật khẩu hay không, rồi cho công ty đó biết cách khắc phục" },
      { left: "Tin tặc kiêm nhà hoạt động (Hacktivist)", right: "Tấn công một công ty để lôi kéo sự chú ý về một vấn đề nào đó, ví dụ như trả lương không công bằng cho nhân viên" },
      { left: "Tin tặc vô đạo đức (Unethical Hacker)", right: "Tấn công một hệ thống mạng để chặn không cho người dùng truy cập các tập tin của họ" }
    ]
  },
  {
    id: "spark-l3-ot1-35",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Em hãy cho biết, hacker mũ trắng là gì?",
    options: [
      { key: "A", text: "Ai đó nhắm vào những người xấu trực tuyến" },
      { key: "B", text: "Ai đó đội mũ trắng để che giấu danh tính" },
      { key: "C", text: "Một người sử dụng các kỹ năng và kiến thức máy tính cho mục đích tốt" },
      { key: "D", text: "Người mặc đồ trắng khi sử dụng máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-36",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 36,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Anonymity (Ẩn danh)", right: "Không xác định được danh tính hoặc che giấu thông tin cá nhân trực tuyến" },
      { left: "Hacker", right: "Người sử dụng các kỹ năng và kiến thức máy tính để thử nghiệm, khám phá và giải quyết các vấn đề về công nghệ" },
      { left: "Piracy (Vi phạm bản quyền)", right: "Sao chép, phân phối hoặc sử dụng nội dung kỹ thuật số mà không có sự cho phép của chủ sở hữu" },
      { left: "Ethical (Đạo đức)", right: "Hành động có trách nhiệm, tôn trọng và hợp pháp khi sử dụng các công cụ kỹ thuật số và trực tuyến" }
    ]
  },
  {
    id: "spark-l3-ot1-37",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Em nên làm gì khi thấy nội dung trực tuyến không phù hợp với lứa tuổi của mình?",
    options: [
      { key: "A", text: "Báo cáo việc này cho người lớn đáng tin cậy hoặc người điều hành trang web" },
      { key: "B", text: "Bỏ qua và tiếp tục duyệt web" },
      { key: "C", text: "Để lại một bình luận rằng nội dung làm em khó chịu" },
      { key: "D", text: "Chia sẻ với bạn bè của em" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-38",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Em có thể bảo vệ quyền riêng tư của mình khi đăng bài trực tuyến bằng cách nào?",
    options: [
      { key: "A", text: "Xóa bài viết của bạn vài ngày một lần để đảm bảo sự riêng tư" },
      { key: "B", text: "Làm cho tất cả các bài viết của bạn có thể xem được công khai" },
      { key: "C", text: "Sử dụng mật khẩu phức tạp cho tài khoản của bạn" },
      { key: "D", text: "Điều chỉnh cài đặt quyền riêng tư để giới hạn người có thể xem bài đăng của bạn" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-39",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Em hãy cho biết, làm cách nào có thể kiểm soát ai có thể xem, thích và nhận xét về bài đăng trực tuyến của em?",
    options: [
      { key: "A", text: "Cập nhật mật khẩu tài khoản của em" },
      { key: "B", text: "Thay đổi cài đặt thông báo" },
      { key: "C", text: "Sửa đổi cài đặt kiểu phông chữ" },
      { key: "D", text: "Điều chỉnh cài đặt quyền riêng tư" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-40",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Em hãy cho biết, ví dụ về nội dung kỹ thuật số có thể bị giới hạn độ tuổi là gì?",
    options: [
      { key: "A", text: "Nội dung giáo dục được đăng trên trang web của trường" },
      { key: "B", text: "Phim hoạt hình trẻ em" },
      { key: "C", text: "Trò chơi điện tử bạo lực" },
      { key: "D", text: "Công thức nấu ăn và hướng dẫn nấu ăn" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-41",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 41,
    type: "multiple_choice",
    text: "Em hãy cho biết, tầm quan trọng của cài đặt quyền riêng tư là gì?",
    options: [
      { key: "A", text: "Để bảo vệ thông tin cá nhân và kiểm soát những người nhìn thấy thông tin đó" },
      { key: "B", text: "Để chia sẻ thông tin cá nhân với công chúng" },
      { key: "C", text: "Để tăng khả năng hiển thị của bài viết hoặc tin nhắn trực tuyến" },
      { key: "D", text: "Để có được người theo dõi hoặc lượt thích" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-42",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 42,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Black Hat Hacker (Tin tặc mũ đen)", right: "Người sử dụng các kỹ năng hack một cách bất hợp pháp và có mục đích xấu" },
      { left: "Gray Hat Hacker (Tin tặc mũ xám)", right: "Ai đó sử dụng các kỹ năng hack để xác định các lỗ hổng bảo mật mà không có sự cho phép của chủ sở hữu, sau đó chia sẻ những phát hiện của họ - thường phải trả phí" },
      { left: "Hacking", right: "Hành động truy cập trái phép vào thông tin kỹ thuật số" },
      { left: "White Hat Hacker (Tin tặc mũ trắng)", right: "Người sử dụng các kỹ năng hack hợp pháp để xác định các lỗ hổng bảo mật trong công nghệ" }
    ]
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