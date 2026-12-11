import { IC3Question } from "./ic3Questions";

export const GS6_LEVEL3: IC3Question[] = [

// Dữ liệu câu hỏi Level 3 — LV3_GM2 (id: "lv3-gm2-01" -> "lv3-gm2-40", language: "vi", levelId: "level-3", subsetId: "GM2")

  {
    id: "lv3-gm2-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 1,
    type: "matching",
    text: "Bạn có một lượng lớn dữ liệu thô để chia sẻ với khách hàng. Bạn quyết định tạo một bản trình bày trực quan. Hoàn thành các câu bằng cách chọn tùy chọn đúng từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Hiển thị một so sánh xếp hạng dữ liệu", right: "Bar chart" },
      { left: "Tóm tắt các phép đo chính xác", right: "Table" },
      { left: "Hiển thị các thay đổi hoặc xu hướng trong dữ liệu theo thời gian", right: "Line chart" },
      { left: "Hiển thị mối quan hệ của các phần dữ liệu với một tổng thể", right: "Pie chart" }
    ]
  },
  {
    id: "lv3-gm2-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 2,
    type: "matching",
    text: "Khi chọn cách tốt nhất để phân phối thông tin, bạn nên xem xét đối tượng và hình thức truyền thông có sẵn. Hoàn thành các câu bằng cách chọn tùy chọn đúng từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Chia sẻ lý thuyết dưới dạng podcast", right: "Audio" },
      { left: "Gửi phiếu giảm giá đợt giảm giá dịp lễ cho khách hàng thân thiết", right: "Email" },
      { left: "Quảng bá album Giáng sinh và tiếp cận nhiều người đăng ký mới bằng cách giới thiệu một vài bài hát", right: "Social Media" },
      { left: "Phân phát hướng dẫn bài tập thể dục kéo dài khoảng 30 phút cho khách hàng", right: "Video" }
    ]
  },
  {
    id: "lv3-gm2-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 3,
    type: "yes_no",
    text: "Xác định xem các thiết bị kỹ thuật số có đáp ứng các yêu cầu hay không. Chọn Đúng (Yes) nếu thiết bị đáp ứng các yêu cầu hoặc Sai (No) nếu không đáp ứng.",
    statements: [
      { text: "Điện thoại thông minh có khả năng kiểm tra email, gửi tin nhắn và nhận cuộc gọi thoại mà không cần Wi-Fi.", correct: "True" },
      { text: "Một máy tính bảng là đủ để hợp nhất và chỉnh sửa các video lớn trên trang web của khách hàng của bạn.", correct: "False" },
      { text: "Máy tính xách tay có thể di động để sử dụng trong lớp học, hỗ trợ truy cập vào đám mây và chạy hầu hết các ứng dụng văn phòng.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm2-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 4,
    type: "yes_no",
    text: "Một trách nhiệm của việc trở thành một công dân kỹ thuật số tốt là báo cáo hành vi nguy hiểm, bất hợp pháp hoặc có hại. Chọn Đúng (Yes) nếu hành vi nguy hiểm, bất hợp pháp hoặc có hại hoặc Sai (No) nếu không.",
    statements: [
      { text: "Sau khi lướt qua một vài trang web chơi game, một trang bật lên trên màn hình máy tính của bạn yêu cầu thanh toán để giải phóng máy tính của bạn.", correct: "True" },
      { text: "Yêu cầu bạn phải tạo một tài khoản để truy cập các chương trình giảm giá đặc biệt trên trang web sản phẩm. Tài khoản muốn tên, địa chỉ, điện thoại và ngày sinh của bạn.", correct: "False" },
      { text: "Tạo nhiều hồ sơ trên một trang mạng xã hội - một hồ sơ cho mục đích cá nhân của bạn và một hồ sơ cho mục đích kinh doanh.", correct: "False" },
      { text: "Bạn nhận được một email thông báo rằng tài khoản ngân hàng của bạn đã bị xâm phạm và hướng dẫn bạn nhấp vào một liên kết trong email để đăng nhập và chứng minh đó là tài khoản của bạn.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm2-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 5,
    type: "yes_no",
    text: "Bạn đang cố gắng thiết kế một yêu cầu tìm kiếm hiệu quả. Bạn nhận ra rằng trước tiên bạn phải bắt đầu với công cụ tìm kiếm chính xác. Chọn Đúng (Yes) nếu công cụ tìm kiếm sẽ trả về kết quả mong muốn hoặc Sai (No) nếu trả về kết quả không mong muốn.",
    statements: [
      { text: "Shazam có thể xác định tên của một bài hát.", correct: "True" },
      { text: "TinEye có thể báo cáo lần xuất hiện đầu tiên của một hình ảnh trực tuyến.", correct: "True" },
      { text: "Google xác minh các bài đăng tin tức giả mạo hoặc gây hiểu lầm.", correct: "False" },
      { text: "Shodan cho phép bạn tìm kiếm SmartTV, nhà máy điện, tủ lạnh bất kỳ loại thiết bị IoT nào được kết nối với Internet.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm2-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 6,
    type: "yes_no",
    text: "Để truyền đạt kết quả của các tập dữ liệu, sẽ hữu ích khi hiển thị chúng một cách trực quan. Xác định dạng trực quan thích hợp để thể hiện tập dữ liệu được mô tả. Chọn Đúng (Yes) nếu dạng trực quan phù hợp hoặc Sai (No) nếu không.",
    statements: [
      { text: "Một Bảng sẽ là tốt nhất để minh họa các mối quan hệ đơn giản giữa một phần và toàn bộ trong một tập dữ liệu nhỏ.", correct: "False" },
      { text: "Để hiển thị các xu hướng thay đổi theo thời gian, bạn nên sử dụng Biểu đồ đường.", correct: "True" },
      { text: "Hiển thị khối lượng bán của các sản phẩm khác nhau có thể được biểu diễn bằng Biểu đồ cột.", correct: "True" },
      { text: "Hiển thị thứ hạng so sánh của dữ liệu, có thể được biểu diễn bằng Biểu đồ thanh.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm2-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 7,
    type: "yes_no",
    text: "Một nhóm sinh viên đại học đang tạo nội dung cho một trang web. Người hướng dẫn của họ đã khuyên họ, điều quan trọng là họ phải tuân theo các tiêu chuẩn trợ năng để sử dụng phông chữ. Chọn Đúng (Yes) nếu hành động được nêu tuân theo các tiêu chuẩn trợ năng hoặc Sai (No) nếu không được tuân thủ.",
    statements: [
      { text: "Nên sử dụng phông chữ Serif vì chúng dễ đọc nhất trên mạng.", correct: "False" },
      { text: "Kích thước phông chữ nội dung văn bản phải từ 15-25px.", correct: "True" },
      { text: "Độ dài tối ưu của một dòng văn bản là 45-90 ký tự. Chiều rộng lý tưởng là 66 ký tự.", correct: "True" },
      { text: "Khoảng trắng giữa tiêu đề và nội dung văn bản phải nằm trong khoảng 15-30px.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm2-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 8,
    type: "yes_no",
    text: "Bạn đang chuẩn bị chạy thử nghiệm trên nguyên mẫu của một trang web mới. Mục tiêu nghiên cứu tốt để thử nghiệm với nguyên mẫu là gì? Đối với mỗi câu trả lời, hãy chọn Đúng (Yes) nếu đó là một mục tiêu/câu hỏi nghiên cứu tốt để thử nghiệm hoặc Sai (No) nếu không phải.",
    statements: [
      { text: "Tôi muốn kiểm tra điều hướng thông qua trang web của mình.", correct: "True" },
      { text: "Tôi muốn thử nghiệm nguyên mẫu (prototype) của mình.", correct: "False" },
      { text: "Tôi muốn kiểm tra xem người dùng có thể tìm thấy các sản phẩm cụ thể hay không.", correct: "True" },
      { text: "Tôi muốn kiểm tra xem người dùng nguyên mẫu thích phiên bản nào hơn.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm2-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 9,
    type: "yes_no",
    text: "Giáo viên khoa học của bạn đã sắp xếp một chuyến đi thực tế kỹ thuật số để thăm một bể cá. Hướng dẫn viên tại thủy cung sẽ tổ chức một cuộc thảo luận trực tiếp với lớp học của bạn bằng cách sử dụng Zoom, Microsoft Teams hoặc một phần mềm hội nghị truyền hình tương tự. Bạn nên sử dụng những chiến lược nào để làm rõ những điểm mơ hồ trong hình thức giao tiếp này? Đối với mỗi câu trả lời, hãy chọn Đúng (Yes) nếu nó sẽ giúp làm rõ những điều không rõ ràng trong hình thức giao tiếp này hoặc Sai (No) nếu không giúp làm rõ.",
    statements: [
      { text: "Bật webcam của bạn và tập trung vào màn hình của bạn để người nói, bạn cùng lớp và giáo viên của bạn có thể thấy rằng bạn đang chú ý.", correct: "True" },
      { text: "Sử dụng biểu tượng \"Raise Hand\" khi bạn cần đặt câu hỏi.", correct: "True" },
      { text: "Bật tiếng micrô của bạn khi bạn được gọi để thảo luận.", correct: "True" },
      { text: "Sử dụng tính năng trò chuyện riêng tư để thăm hỏi các sinh viên khác trong khi diễn giả đang trình bày.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm2-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 10,
    type: "yes_no",
    text: "Thông lệ phổ biến tại hầu hết các hội nghị là không đặt câu hỏi cho các diễn giả chính trong khi thuyết trình trước một khán giả có quy mô khán phòng lớn. Những diễn giả này phải dựa vào các phương pháp khác để điều chỉnh và tùy chỉnh thông điệp của họ dựa trên phản hồi của khán giả. Đối với mỗi phương pháp, hãy chọn Đúng (Yes) nếu nó sẽ giúp điều chỉnh thông điệp của người nói và Sai (No) nếu không.",
    statements: [
      { text: "Quan sát khán giả để biết ngôn ngữ cơ thể tích cực và tiêu cực.", correct: "True" },
      { text: "Phân phối bản đánh giá sau bài thuyết trình cho khán giả và gửi các ghi chú làm rõ qua email cho họ vài ngày sau đó.", correct: "True" },
      { text: "Đo lường doanh số bán sản phẩm sau mỗi lần thuyết trình.", correct: "False" },
      { text: "Quan sát xem có bao nhiêu khán giả ở lại sau đó.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm2-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 11,
    type: "yes_no",
    text: "Bạn là sinh viên mới tốt nghiệp tại một trường đại học. Một trong những trách nhiệm của bạn là dạy kèm cho sinh viên đăng ký các khóa học Giao tiếp Kinh doanh năm đầu tiên. Kỳ thi giữa kỳ đang đến gần và bạn đang ôn tập các chủ đề với một nhóm 30 sinh viên. Bạn nhận thấy hầu hết các sinh viên đều nhầm lẫn về thông tin bạn đang trình bày. Bạn nhận ra rằng bạn phải tham gia với họ theo những cách để mở rộng sự hiểu biết và học hỏi lẫn nhau. Đối với mỗi lần tương tác, hãy chọn Đúng (Yes) nếu nó sẽ mở rộng sự hiểu biết và học hỏi lẫn nhau hoặc Sai (No) nếu không.",
    statements: [
      { text: "Phân tích các câu hỏi bài tập của học sinh.", correct: "True" },
      { text: "Xác định khu vực nhầm lẫn và giải thích nó theo cách khác.", correct: "True" },
      { text: "Hỏi học sinh nếu họ có bất kỳ câu hỏi nào.", correct: "True" },
      { text: "Xem lại tất cả các chủ đề một lần nữa.", correct: "False" },
      { text: "Cung cấp tài liệu phát các thuật ngữ và định nghĩa kinh doanh cơ bản.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm2-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 12,
    type: "yes_no",
    text: "Người sử dụng lao động mới của bạn đã chỉ định bạn vào một nhóm dự án. Bạn muốn tạo ấn tượng tốt bằng cách đóng góp xây dựng cho nhóm. Đối với mỗi tuyên bố, hãy chọn Đúng (Yes) nếu đó là đóng góp mang tính xây dựng hoặc Sai (No) nếu không phải là đóng góp xây dựng.",
    statements: [
      { text: "Yêu cầu nhóm xác minh sự hiểu biết của bạn về mục tiêu dự án và các bước để đạt được mục tiêu đó.", correct: "True" },
      { text: "Hỏi nhà tuyển dụng của bạn xem họ muốn bạn đóng góp như thế nào vào thành công của nhóm.", correct: "True" },
      { text: "Lập tức lên tiếng và ngắt lời bất kỳ thành viên nào trong nhóm trình bày ý tưởng mà bạn không đồng ý.", correct: "False" },
      { text: "Giải thích với nhóm rằng công việc, quyết định và nỗ lực của bạn sẽ không ảnh hưởng đến nhóm.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm2-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Trình duyệt bạn sử dụng là Chrome. Bạn muốn thêm một tiện ích mở rộng sẽ tự động hiển thị các trang web tiếng Tây Ban Nha bằng tiếng Anh. Tiện ích mở rộng nào sẽ cho phép trình duyệt Chrome hiển thị các trang web tiếng Tây Ban Nha bằng tiếng Anh?",
    options: [
      { key: "A", text: "Read-a-Loud" },
      { key: "B", text: "Dark Reader" },
      { key: "C", text: "Google Translate" },
      { key: "D", text: "Screencastify" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm2-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Bạn đang đi du lịch và điện thoại thông minh của bạn đã không nhận được tin nhắn văn bản trong vài giờ qua, nhưng một người bạn vừa gọi và nói với bạn rằng cô ấy đã gửi một số tin nhắn. Bây giờ điện thoại của bạn không thực hiện cuộc gọi đi. Bước khắc phục sự cố đầu tiên bạn nên thực hiện với điện thoại thông minh của mình là gì?",
    options: [
      { key: "A", text: "Tắt và bật lại điện thoại của bạn" },
      { key: "B", text: "Thực hiện khôi phục cài đặt gốc (factory reset)" },
      { key: "C", text: "Nếu bạn có thẻ SIM, hãy thay thế nó" },
      { key: "D", text: "Gọi hỗ trợ kỹ thuật" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm2-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Những loại công việc sáng tạo nào Creative Commons không cấp phép?",
    options: [
      { key: "A", text: "Artwork" },
      { key: "B", text: "Software" },
      { key: "C", text: "Movies" },
      { key: "D", text: "Music" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm2-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Điện thoại thông minh của bạn đã cài đặt Firefox, Google Chrome và nhãn hiệu trình duyệt của nhà sản xuất điện thoại của bạn. Hiện tại, tất cả các trang web đều mở trong trình duyệt của nhà sản xuất. Bạn muốn thay đổi cài đặt điện thoại để các trang web tự động mở trong FireFox. Trên điện thoại thông minh Android hoặc iPhone, bạn có thể thay đổi cài đặt kiểm soát trình duyệt mở tự động ở đâu?",
    options: [
      { key: "A", text: "Quản lý công việc (Task Manager)" },
      { key: "B", text: "Trong cửa hàng ứng dụng trên điện thoại của bạn" },
      { key: "C", text: "Thiết lập Email" },
      { key: "D", text: "Trong cài đặt phần trình duyệt" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm2-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Một trong những hành động quan trọng nhất mà bạn có thể thực hiện để bảo vệ quyền riêng tư của mình sau khi duyệt Internet là gì?",
    options: [
      { key: "A", text: "Xóa cookie trình duyệt của bạn" },
      { key: "B", text: "Sử dụng các trình duyệt khác nhau" },
      { key: "C", text: "Sử dụng cùng một thông tin đăng nhập và mật khẩu cho nhiều trang web" },
      { key: "D", text: "Hãy đăng nhập vào trang web cuối cùng bạn truy cập" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm2-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Cách tốt nhất để lưu trữ quyền riêng tư trực tuyến tại nơi làm việc của bạn là gì?",
    options: [
      { key: "A", text: "Xóa tất cả cookie sau khi thực hiện mua sắm cá nhân trên máy tính làm việc của bạn" },
      { key: "B", text: "Đảm bảo rằng không ai nhìn thấy khi bạn lướt Internet" },
      { key: "C", text: "Gửi email cá nhân bằng tài khoản công việc của bạn" },
      { key: "D", text: "Không sử dụng thiết bị làm việc để làm bất cứ việc gì cá nhân" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm2-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Hai hành động nào có nhiều khả năng làm cho ai đó nhận thức được những tiến bộ công nghệ? (Chọn 2)",
    options: [
      { key: "A", text: "Xem phim được sản xuất bằng công nghệ" },
      { key: "B", text: "Tham gia một số nhóm công nghệ trên mạng xã hội và đọc các bài đăng của họ" },
      { key: "C", text: "Sử dụng thiết bị máy tính hàng ngày" },
      { key: "D", text: "Đăng ký một nguồn cấp tin tức công nghệ" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-gm2-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Bạn đang tìm kiếm một trang web cơ sở dữ liệu việc làm cho các vị trí \"quản lý dự án\" làm việc với SQL. Nhưng, bạn không nói được tiếng Tây Ban Nha. Đầu tiên bạn chỉ nhập từ khóa \"người quản lý dự án\" sau đó nhận được quá nhiều kết quả không liên quan đến SQL hoặc các kỹ năng tiếng Tây Ban Nha bắt buộc. Bạn quyết định thu hẹp kết quả của mình bằng cách sử dụng tìm kiếm Boolean. Toán tử tìm kiếm Boolean nào sẽ phù hợp để trả về các vị trí quản lý dự án liên quan đến SQL, chứ không phải các kỹ năng ngôn ngữ Tây Ban Nha?",
    options: [
      { key: "A", text: "\"Project Manager\" AND NOT SQL AND Spanish" },
      { key: "B", text: "\"Project Manager\" AND SQL AND Spanish" },
      { key: "C", text: "\"Project Manager\" AND NOT (SQL OR Spanish)" },
      { key: "D", text: "\"Project Manager\" AND SQL AND NOT Spanish" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm2-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Bộ phần mềm nào trong số những bộ phần mềm này sẽ tốt nhất để chụp và chỉnh sửa nội dung video, âm thanh và hình ảnh?",
    options: [
      { key: "A", text: "Adobe Creative Suite" },
      { key: "B", text: "Microsoft Office" },
      { key: "C", text: "Apple iWorks" },
      { key: "D", text: "Google Docs" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm2-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Bạn cần tạo một loạt các sơ đồ tổ chức. Phần mềm kinh doanh nào sẽ giúp bạn nhanh chóng đưa ra các sơ đồ phân cấp?",
    options: [
      { key: "A", text: "Adobe Illustrator" },
      { key: "B", text: "Intuit QuickBooks" },
      { key: "C", text: "Microsoft PowerPoint" },
      { key: "D", text: "Microsoft Excel" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm2-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Hai công cụ phần mềm nào sẽ tốt nhất để tạo sơ đồ? (Chọn hai)",
    options: [
      { key: "A", text: "SmartDraw" },
      { key: "B", text: "Intuit QuickBooks" },
      { key: "C", text: "Adobe Illustrator" },
      { key: "D", text: "Microsoft Visio" },
      { key: "E", text: "Affinity Designer" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-gm2-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Hai trường hợp nào sẽ tạo ra một phiên bản đám mây mới trong Google Docs? (Chọn 2)",
    options: [
      { key: "A", text: "Thêm nhận xét (comment) vào Google Doc" },
      { key: "B", text: "Tải lên một tập tin mới" },
      { key: "C", text: "Sao chép một thư mục" },
      { key: "D", text: "Xem nội dung của một thư mục" },
      { key: "E", text: "Tải xuống tập tin" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-gm2-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Kích thước tập tin nào yêu cầu nhiều dung lượng lưu trữ hơn?",
    options: [
      { key: "A", text: "128 megabytes (MB)" },
      { key: "B", text: "4 petabytes (PB)" },
      { key: "C", text: "32 gigabytes (GB)" },
      { key: "D", text: "8 terabytes (TB)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm2-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Độ tương phản màu ảnh hưởng đến người khiếm thị như thế nào?",
    options: [
      { key: "A", text: "Cung cấp nhiều màu sắc giúp người khiếm thị tập trung dễ dàng hơn" },
      { key: "B", text: "Độ tương phản màu không ảnh hưởng đến người khiếm thị" },
      { key: "C", text: "Tăng độ tương phản giữa một đối tượng và nền của nó làm cho đối tượng dễ nhìn thấy hơn" },
      { key: "D", text: "Tăng độ tương phản giữa một đối tượng và nền của nó làm cho đối tượng ít nhìn thấy hơn" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm2-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Ba hành động nào có thể cải thiện khả năng đọc? (Chọn ba)",
    options: [
      { key: "A", text: "Sử dụng nhiều màu chữ khác nhau" },
      { key: "B", text: "Giữ độ dài dòng ngắn, khoảng 66 ký tự" },
      { key: "C", text: "Sử dụng kích thước phông chữ từ 15-25px" },
      { key: "D", text: "Pha trộn nhiều phông chữ màu đỏ và xanh lá cây" },
      { key: "E", text: "Thêm hoặc xóa khoảng cách giữa các dòng" },
      { key: "F", text: "Sử dụng các sắc thái nhẹ của văn bản" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-gm2-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Hai phần tử trang web nào thích hợp có thể yêu cầu sử dụng thuộc tính văn bản thay thế (alt text)? (Chọn hai)",
    options: [
      { key: "A", text: "URL dài (Lengthy URL)" },
      { key: "B", text: "Chú thích (Caption)" },
      { key: "C", text: "Chỉ mục (Index)" },
      { key: "D", text: "Hình ảnh (Image)" },
      { key: "E", text: "Mục lục (Table of Contents)" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-gm2-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Ba kim loại quý nào được tái chế từ rác thải điện tử? (Chọn ba)",
    options: [
      { key: "A", text: "Titanium" },
      { key: "B", text: "Vàng (Gold)" },
      { key: "C", text: "Đồng (Copper)" },
      { key: "D", text: "Bạc (Silver)" },
      { key: "E", text: "Sắt (Iron)" },
      { key: "F", text: "Thiếc (Tin)" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-gm2-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Hai kỹ năng nào đang bị mất đi trong xã hội vì phụ thuộc vào công nghệ? (Chọn hai)",
    options: [
      { key: "A", text: "Khéo léo (Dexterity)" },
      { key: "B", text: "Điều hướng bản đồ (Map navigation)" },
      { key: "C", text: "Tổ chức (Organization)" },
      { key: "D", text: "Nhận thức sâu sắc (Depth perception)" },
      { key: "E", text: "Tính nhẩm (Mental arithmetic)" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm2-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Bạn nên thực hiện hai thao tác nào trước khi bán máy tính xách tay của mình cho người khác? (Chọn hai)",
    options: [
      { key: "A", text: "Cập nhật BIOS (Flash the BIOS)" },
      { key: "B", text: "Định dạng ổ cứng của bạn" },
      { key: "C", text: "Tháo RAM" },
      { key: "D", text: "Xóa tất cả các thiết bị lưu trữ" },
      { key: "E", text: "Hủy cấp quyền bất kỳ phần mềm nào" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-gm2-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Hai mục nào được ghép nối để tạo xác thực đa yếu tố? (Chọn hai)",
    options: [
      { key: "A", text: "Một cái gì đó bạn biết" },
      { key: "B", text: "Một cái gì đó bạn có" },
      { key: "C", text: "Một cái gì đó bạn tưởng tượng" },
      { key: "D", text: "Một cái gì đó bạn thấy" },
      { key: "E", text: "Thứ gì đó bạn ngửi thấy" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-gm2-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Khi bạn đến nơi làm việc, trưởng nhóm của bạn ngay lập tức gọi bạn vào văn phòng của cô ấy. Cô ấy có vẻ bực bội và nói như sau: \"Bạn thường đến muộn vào buổi sáng và tôi phải trả lời các cuộc gọi của bạn cho đến khi bạn đến, điều đó có nghĩa là tôi không hoàn thành công việc của mình!\" Bạn muốn đảm bảo rằng bạn hiểu lý do tại sao trưởng nhóm của bạn lại thất vọng để bạn có thể giải quyết vấn đề. Bạn nên trả lời như thế nào để làm rõ thông điệp của cô ấy?",
    options: [
      { key: "A", text: "Đôi khi tôi gặp khó khăn khi thức dậy sau khi chơi game trên máy tính cả đêm" },
      { key: "B", text: "Vì vậy, bạn bực bội khi tôi đến muộn vì bạn phải trả lời các cuộc gọi của tôi?" },
      { key: "C", text: "Tôi thực sự có thể liên quan đến những gì bạn đang nói. Tôi cũng ghét khi bạn đến muộn" },
      { key: "D", text: "Bạn có thực sự có nhiều việc phải làm không?" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm2-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Trường cao đẳng cộng đồng mà bạn theo học đã dán tờ thông tin sau đây ở một số địa điểm xung quanh khuôn viên trường. Bạn đọc nó và muốn phản hồi một cách thích hợp. \"CHÚ Ý TẤT CẢ CÁC BẠN HỌC SINH: Bắt đầu từ ngày 15 tháng 10, hồ bơi sẽ đóng cửa để tân trang lại. Nó dự kiến sẽ đóng cửa cho đến ngày 1 tháng 6. Tất cả các hoạt động bơi lội do trường đại học tài trợ đều bị đình chỉ cho đến khi việc cải tạo hoàn tất. Các quan chức thành phố đã đề nghị cung cấp miễn phí trung tâm giải trí của thành phố cho những sinh viên xuất trình thẻ sinh viên của mình. Chúng tôi xin lỗi vì sự bất tiện này.\" Hai câu nào xác định các vấn đề được truyền đạt trong thông điệp này?",
    options: [
      { key: "A", text: "Trường đại học đang thay thế hồ bơi bằng một trung tâm giải trí. Hồ bơi trong khuôn viên trường sẽ đóng cửa vào ngày 15 tháng 10." },
      { key: "B", text: "Thành phố đã đóng cửa bể bơi đại học." },
      { key: "C", text: "Học sinh bơi miễn phí tại trung tâm giải trí của thành phố cả năm. Họ chỉ cần xuất trình thẻ sinh viên của họ." },
      { key: "D", text: "Hồ bơi sẽ đóng cửa từ ngày 15 tháng 10 đến ngày 1 tháng 6 để tu sửa." },
      { key: "E", text: "Tất cả các hoạt động bơi lội do trường đại học tài trợ tạm thời bị đình chỉ, nhưng học sinh có thể bơi miễn phí tại trung tâm giải trí của thành phố." }
    ],
    correctKeys: ["D", "E"]
  },
  {
    id: "lv3-gm2-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Người giám sát của bạn đã thăng chức cho bạn làm người quản lý ban đêm tại một cửa hàng bán lẻ nhỏ. Anh ấy cung cấp cho bạn một danh sách các trách nhiệm mà chỉ bạn mới phải thực hiện. • Đóng máy tính tiền, đếm tiền và khóa trong két. • Kiểm kê bất kỳ thùng hàng nào đến ngày hôm đó. • Đặt báo thức. • Khóa cửa hàng. Câu trả lời nào phù hợp nhất để cung cấp cho người giám sát của bạn để đảm bảo rằng bạn xác định và hiểu các hướng dẫn của họ?",
    options: [
      { key: "A", text: "Tôi sẽ thực hiện những công việc này theo trình tự nào?" },
      { key: "B", text: "Điều gì sẽ xảy ra nếu không có lô hàng để kiểm kê?" },
      { key: "C", text: "Nhiệm vụ nào là quan trọng nhất?" },
      { key: "D", text: "Điều gì sẽ xảy ra nếu tôi không có thời gian để làm tất cả những công việc này?" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm2-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 36,
    type: "matching",
    text: "Bạn làm việc trong một trung tâm cuộc gọi hỗ trợ hội nghị truyền hình. Bạn vừa nhận được một cuộc điện thoại từ một khách hàng đau khổ thông báo rằng cô ấy không thể kết nối với chương trình phát sóng trực tiếp của công ty cô ấy. Đặt các bước giải quyết theo đúng thứ tự.",
    pairs: [
      { left: "Chào hỏi khách hàng bằng một giọng điệu thân thiện và yêu cầu cô ấy mô tả vấn đề", right: "Bước 1" },
      { left: "Đặt các câu hỏi thích hợp để xác minh xem khách hàng có phần cứng và phần mềm tối thiểu cần thiết cho hội nghị truyền hình hay không", right: "Bước 2" },
      { left: "Nếu khách hàng không có phần cứng và phần mềm tối thiểu, hãy nhẹ nhàng thông báo cho họ biết rằng họ sẽ không thể tham gia hội nghị truyền hình và khuyến khích họ nói chuyện với người giám sát của công ty", right: "Bước 3" },
      { left: "Nếu khách hàng có đủ phần cứng và phần mềm, hãy đặt lại kết nối của họ và hướng dẫn họ khởi động lại và đăng nhập lại", right: "Bước 4" },
      { left: "Đảm bảo với khách hàng rằng bạn sẽ giúp họ", right: "Bước 5" },
      { left: "Ghi lại cuộc gọi điện thoại. Bao gồm các vấn đề đã được xác định, các giải pháp khả thi và các hành động được thực hiện. Đánh dấu vấn đề là đã giải quyết hoặc báo cáo vấn đề cho thành viên nhóm thích hợp để theo dõi", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-gm2-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 37,
    type: "matching",
    text: "Bạn muốn tạo một ứng dụng trò chơi trên điện thoại di động. Thứ tự các bước để tạo một ứng dụng trò chơi là gì? Đặt các hành động theo đúng thứ tự.",
    pairs: [
      { left: "Biến ý tưởng trò chơi của bạn thành một câu chuyện bằng cách trả lời các câu hỏi về nhân vật của bạn", right: "Bước 1" },
      { left: "Lên kế hoạch để trò chơi gây thu hút", right: "Bước 2" },
      { left: "Thiết kế tác phẩm nghệ thuật tuyệt đẹp", right: "Bước 3" },
      { left: "Tích hợp chiến lược kiếm tiền", right: "Bước 4" },
      { left: "Chọn nền tảng mã hóa (coding)", right: "Bước 5" },
      { left: "Chọn các nhà phát triển thích hợp", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-gm2-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 38,
    type: "matching",
    text: "Bạn đang nghiên cứu về bảo hộ sở hữu trí tuệ. Cụ thể, bạn đang làm việc để hiểu ý nghĩa của \"vi phạm\" hoặc \"chiếm đoạt\". Khớp từng loại sở hữu trí tuệ với mô tả vi phạm của nó.",
    pairs: [
      { left: "Bản quyền (Copyright)", right: "Sao chép, phân phối, trưng bày hoặc biểu diễn một tác phẩm, hoặc tạo ra các tác phẩm phái sinh mà không được phép của chủ bản quyền" },
      { left: "Bằng sáng chế (Patent)", right: "Sử dụng hoặc bán một sáng chế mà không được phép của chủ thể quyền sở hữu trí tuệ" },
      { left: "Bí mật thương mại (Trade Secrets)", right: "Trộm cắp hoặc chiếm đoạt cho các mục đích kinh tế hoặc để làm lợi cho các thế lực nước ngoài là một tội ác liên bang" },
      { left: "Thương hiệu (Trademark)", right: "Sử dụng biểu trưng hoặc tên tương tự với biểu trưng được một bên khác sử dụng" }
    ]
  },
  {
    id: "lv3-gm2-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 39,
    type: "matching",
    text: "Bạn cần một bức ảnh để sử dụng trong một bài thuyết trình trong lớp học. Giáo viên của bạn đã hướng dẫn bạn tìm một bức ảnh có giấy phép Creative Commons thích hợp và thực hiện các nguyên tắc sở hữu trí tuệ để sử dụng lại tác phẩm của tác giả. Các loại giấy phép Creative Commons là gì? Khớp từng loại Creative Commons với mô tả của nó.",
    pairs: [
      { left: "CC BY-NC", right: "Chỉ cho phép sử dụng tác phẩm phi thương mại" },
      { left: "CC-BY", right: "Ghi công phải được trao cho người sáng tạo" },
      { left: "CC BY-SA", right: "Các bản điều chỉnh phải được chia sẻ theo cùng một điều khoản" },
      { left: "CC BY-ND", right: "Không cho phép các dẫn xuất hoặc chuyển thể của tác phẩm" }
    ]
  },
  {
    id: "lv3-gm2-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM2",
    questionNumber: 40,
    type: "matching",
    text: "Trước khi phân phối bản ghi âm bạn đã tạo, bạn muốn xác định dạng tập tin âm thanh nào sẽ mang lại chất lượng tốt nhất cho kích thước tập tin nhỏ nhất. Khớp từng định dạng âm thanh với mô tả của nó.",
    pairs: [
      { left: "MP4", right: "Có khả năng lưu giữ âm thanh, video và các phương tiện khác bằng cách chứa dữ liệu chứ không phải mã" },
      { left: "WMA", right: "Là một giải pháp thay thế dựa trên Windows cho loại tệp MP3 phổ biến và thông dụng hơn" },
      { left: "MP3", right: "Sử dụng tính năng nén giúp tiết kiệm không gian quý giá trong khi vẫn duy trì chất lượng gần như hoàn hảo của nguồn âm thanh gốc" },
      { left: "WAV", right: "Thường được sử dụng trên hệ thống Windows" }
    ]
  },

  // Dữ liệu câu hỏi Level 3 — GM1 - Vietnam

  {
    id: "lv3-gm1-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 1,
    type: "matching",
    text: "Phù hợp với yêu cầu cụ thể với thiết bị kỹ thuật số thích hợp nhất. Để trả lời, hãy chuyển từng nhu cầu từ danh sách ở bên trái sang thiết bị kỹ thuật số ở bên phải.",
    pairs: [
      { left: "Máy tính để bàn (Desktop Computer)", right: "Có khả năng tổng hợp và chỉnh sửa các video lớn cho trang web của khách hàng." },
      { left: "Tablet", right: "Di động để sử dụng trong lớp học, hỗ trợ ghi chú, truy cập vào đám mây và chạy hầu hết các ứng dụng văn phòng." },
      { left: "Smartphone", right: "Có khả năng kiểm tra email, gửi tin nhắn và nhận cuộc gọi thoại mà không cần Wi-Fi." }
    ]
  },
  {
    id: "lv3-gm1-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Lớp học lịch sử của bạn đang tham gia một chuyến đi thực tế đến một viện bảo tàng. Một số bạn cùng lớp của bạn không thể tham dự. Giáo viên của bạn đã yêu cầu một tình nguyện viên phát trên web về chuyến đi thực tế. Ứng dụng phần mềm nào sẽ thích hợp để tạo webcast?",
    options: [
      { key: "A", text: "Google Chrome" },
      { key: "B", text: "Microsoft PowerPoint" },
      { key: "C", text: "Zoom" },
      { key: "D", text: "Adobe InDesign" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 3,
    type: "matching",
    text: "Bạn làm việc trong phòng máy của trường học với tư cách là trợ lý cho quản trị viên mạng. Bạn đến phòng thí nghiệm sớm hơn mọi người và nhận thấy rằng bạn không thể truy cập Internet. Bạn bắt đầu khắc phục sự cố. Đặt các bước khắc phục sự cố theo đúng thứ tự.",
    pairs: [
      { left: "Kiểm tra phần cứng", right: "Bước 1" },
      { left: "Sử dụng lệnh ipconfig", right: "Bước 2" },
      { left: "Sử dụng ping hoặc tracert", right: "Bước 3" },
      { left: "Thực hiện kiểm tra DNS", right: "Bước 4" },
      { left: "Liên hệ với ISP của bạn", right: "Bước 5" },
      { left: "Kiểm tra bảo vệ chống vi-rút và phần mềm độc hại", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-gm1-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Bạn đang gặp sự cố với máy tính xách tay Windows của mình. Trước khi liên hệ với bộ phận hỗ trợ, bạn phải thu thập thông tin về thiết bị của mình, bộ xử lý, dung lượng RAM và phiên bản hệ điều hành. Trên máy tính Windows, bạn có thể tìm thấy thiết bị và thông tin hệ thống ở đâu?",
    options: [
      { key: "A", text: "Desktop > System Info" },
      { key: "B", text: "File > Info" },
      { key: "C", text: "Settings > About" },
      { key: "D", text: "Settings > System Info" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Hai loại giấy phép kỹ thuật số nào thường cho phép sử dụng miễn phí? (Chọn hai)",
    options: [
      { key: "A", text: "Per-seat" },
      { key: "B", text: "Creative Commons" },
      { key: "C", text: "Per-user" },
      { key: "D", text: "Site" },
      { key: "E", text: "Public Domain" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Hai lý do cho việc tạo phiên bản phần mềm là gì? (Chọn hai)",
    options: [
      { key: "A", text: "Cho phép các thiết bị máy tính sử dụng ít bộ nhớ hơn." },
      { key: "B", text: "Cho phép lập trình viên theo dõi các thay đổi." },
      { key: "C", text: "Cho phép các nhà bán lẻ tính thêm tiền." },
      { key: "D", text: "Cho phép khách hàng nhận ra các phiên bản cập nhật." },
      { key: "E", text: "Cho phép các nhà xuất bản phần mềm theo dõi doanh số bán hàng hiệu quả hơn." }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-gm1-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Máy tính xách tay Windows 10 của bạn đã được cài đặt một số ứng dụng giao tiếp kỹ thuật số (Communication App) như Mozilla Firefox và Zoom Meetings. Bạn muốn các ứng dụng sử dụng âm lượng tối đa khi phát âm thanh. Bạn có thể định cấu hình âm lượng âm thanh mặc định được sử dụng cho các ứng dụng ở đâu?",
    options: [
      { key: "A", text: "Advanced Sound Options" },
      { key: "B", text: "System > Sound > Device Properties" },
      { key: "C", text: "Apps" },
      { key: "D", text: "Video Playback" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm1-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Microsoft Office được biết đến với việc giúp bạn dễ dàng sử dụng các tính năng phổ biến trên các ứng dụng tương tự như Word, Excel và PowerPoint. Giao diện người dùng nào giúp bạn dễ dàng sử dụng các tính năng chung trên các ứng dụng Microsoft Office tương tự?",
    options: [
      { key: "A", text: "the Ribbon" },
      { key: "B", text: "Options Menu" },
      { key: "C", text: "Task Bar" },
      { key: "D", text: "Panels" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-gm1-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Ba hành động nào có thể xâm phạm quyền riêng tư trực tuyến của bạn? (Chọn ba)",
    options: [
      { key: "A", text: "Tải tập tin" },
      { key: "B", text: "Mở tập tin đính kèm email" },
      { key: "C", text: "Luôn đăng nhập vào các trang web (mà không đăng xuất)." },
      { key: "D", text: "Cho phép và giữ cookie của trình duyệt" },
      { key: "E", text: "Đăng trong một diễn đàn" },
      { key: "F", text: "Sử dụng cùng một thông tin đăng nhập và mật khẩu cho nhiều tài khoản" }
    ],
    correctKeys: ["C", "D", "F"]
  },
  {
    id: "lv3-gm1-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Ba tình huống nào sẽ làm tổn hại đến quyền riêng tư của bạn bằng cách cho phép email của bạn có sẵn cho nhà tuyển dụng hoặc ban quản lý trường học? (Chọn 3)",
    options: [
      { key: "A", text: "Gửi email từ máy tính làm việc bằng tài khoản làm việc." },
      { key: "B", text: "Gửi email từ máy tính làm việc bằng tài khoản cá nhân." },
      { key: "C", text: "Gửi email từ điện thoại thông minh bằng tài khoản làm việc." },
      { key: "D", text: "Gửi email từ máy tính của trường bằng tài khoản cá nhân." },
      { key: "E", text: "Gửi email từ máy tính ở cơ quan bằng tài khoản của trường." }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-gm1-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 11,
    type: "yes_no",
    text: "Bạn thân của bạn cảm thấy bạn nên trao đổi mật khẩu với các tài khoản trực tuyến của trường. Người hướng dẫn của bạn đã hướng dẫn lớp học của bạn rằng việc cho phép người khác biết mật khẩu của bạn có những rủi ro liên quan đến nó. Chọn Đúng nếu biết mật khẩu là một rủi ro có thể chấp nhận được hoặc Sai nếu không.",
    statements: [
      { text: "Mẹ của bạn đang ở trong bệnh viện và yêu cầu bạn thanh toán hóa đơn điện tử. Mẹ bạn cung cấp cho bạn thông tin đăng nhập và mật khẩu của mẹ bạn để bạn thanh toán với công ty điện lực.", correct: "True" },
      { text: "Bạn của bạn có thông tin đăng nhập và mật khẩu vào tài khoản Facebook của bạn.", correct: "False" },
      { text: "Bạn của bạn có thông tin đăng nhập và mật khẩu vào tài khoản PayPal của bạn.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Hai loại khiếu nại pháp lý nào liên quan đến việc công bố trái phép thông tin cá nhân và riêng tư? (Chọn hai)",
    options: [
      { key: "A", text: "Thói quen duyệt web do Cookie thu thập" },
      { key: "B", text: "Chia sẻ địa chỉ IP" },
      { key: "C", text: "Đăng các đánh giá về hiệu quả hoạt động của nhà thầu" },
      { key: "D", text: "Sử dụng tên hoặc chân dung của người khác" },
      { key: "E", text: "Công bố thông tin cá nhân" }
    ],
    correctKeys: ["D", "E"]
  },
  {
    id: "lv3-gm1-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 13,
    type: "yes_no",
    text: "Bạn vừa tốt nghiệp chuyên ngành Công nghệ thông tin và được thuê làm thành viên của Phòng CNTT trong một tập đoàn lớn. Làm thế nào bạn có thể cập nhật kiến thức kỹ thuật số của mình? Chọn Đúng nếu hành động sẽ giúp cập nhật kiến thức kỹ thuật số của bạn hoặc Sai nếu không.",
    statements: [
      { text: "Tình nguyện ngồi vào ban cố vấn của một tổ chức phi lợi nhuận.", correct: "False" },
      { text: "Đọc nguồn cấp tin tức công nghệ hàng tuần liên quan đến lĩnh vực của bạn.", correct: "True" },
      { text: "Nói chuyện với các đồng nghiệp có kinh nghiệm về các công nghệ mới.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 14,
    type: "matching",
    text: "Bạn muốn trở thành một công dân kỹ thuật số tốt bằng cách báo cáo hành vi nguy hiểm, bất hợp pháp hoặc có hại một cách có trách nhiệm. Đối sánh từng loại hoạt động trực tuyến bất hợp pháp với một ví dụ về hành vi của nó.",
    pairs: [
      { left: "Gian lận trên Internet (Internet Fraud)", right: "Người bán ô tô trực tuyến tuyên bố họ đang trong quân đội, nhưng sẽ giao xe cho bạn sau khi bạn thanh toán." },
      { left: "Lừa đảo (Phishing)", right: "Bạn nhận được một email thông báo rằng tài khoản ngân hàng của bạn đã bị xâm phạm và hướng dẫn bạn nhấp vào một liên kết trong email để đăng nhập và chứng minh đó là tài khoản của bạn." },
      { left: "Giả mạo (Spoofing)", right: "Bạn nhận được một yêu cầu kết bạn trùng lặp trên Facebook từ một người đã là bạn của bạn." }
    ]
  },
  {
    id: "lv3-gm1-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 15,
    type: "matching",
    text: "Bạn phải tìm kiếm nguồn của nhiều loại thông tin. Kết hợp từng loại tìm kiếm với công cụ tìm kiếm để sử dụng. Để trả lời, hãy di chuyển công cụ tìm kiếm từ danh sách ở bên trái sang loại tìm kiếm ở bên phải.",
    pairs: [
      { left: "Shazam", right: "Xác định nhạc, phim, quảng cáo và chương trình truyền hình, dựa trên một mẫu ngắn được phát và sử dụng micrô trên thiết bị." },
      { left: "TinEye", right: "Báo cáo lần xuất hiện đầu tiên và lần xuất hiện tiếp theo của một hình ảnh trực tuyến." },
      { left: "Google", right: "Liệt kê các vị trí trang web phù hợp với từ khóa." }
    ]
  },
  {
    id: "lv3-gm1-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 16,
    type: "yes_no",
    text: "Bạn đang tiến hành nghiên cứu trực tuyến bằng cách sử dụng tìm kiếm Boolean. Chọn Đúng nếu tìm kiếm Boolean sẽ đạt được kết quả mong muốn hoặc Sai nếu không đạt được kết quả mong muốn.",
    statements: [
      { text: "Để thu hẹp kết quả, hãy kết hợp các cụm từ tìm kiếm bằng toán tử AND.", correct: "True" },
      { text: "Để mở rộng kết quả, hãy loại trừ các từ sử dụng toán tử NOT.", correct: "False" },
      { text: "Để mở rộng kết quả tìm kiếm, hãy kết hợp các cụm từ tìm kiếm thay thế bằng toán tử OR.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 17,
    type: "yes_no",
    text: "Bạn được giao một nhiệm vụ để xác nhận quan điểm của kết quả tìm kiếm và tạo tác thuật số. Đối với mỗi tuyên bố về quan điểm xác thực, hãy sắp xếp nó theo Đúng hoặc Sai.",
    statements: [
      { text: "Một khuynh hướng cánh tả ủng hộ bình đẳng xã hội. Chủ nghĩa tự do và các ý tưởng cách mạng.", correct: "True" },
      { text: "Khuynh hướng cánh hữu ủng hộ doanh nghiệp tự do, quyền sở hữu tư nhân và các ý tưởng bảo thủ về mặt xã hội.", correct: "True" },
      { text: "Những câu chuyện được đăng tải bởi một mạng lưới truyền thông lớn luôn thể hiện cả hai mặt và một góc nhìn bình đẳng.", correct: "False" },
      { text: "Tất cả các câu chuyện đăng trên Internet đều có quan điểm trung lập.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 18,
    type: "matching",
    text: "Làm thế nào bạn có thể đánh giá tính chính xác của kết quả tìm kiếm hoặc tạo tác kỹ thuật số? Phù hợp với mỗi công cụ kiểm tra thực tế với chức năng của nó.",
    pairs: [
      { left: "ClimateFeedback.org", right: "Một mạng lưới các nhà khoa học trên toàn thế giới phân loại thực tế từ hư cấu trong tin tức về biến đổi khí hậu. Mục đích là giúp người đọc biết nên tin tưởng vào tin tức nào." },
      { left: "Leadstories.com", right: "Tìm kiếm các câu chuyện thịnh hành, hình ảnh, video và bài đăng có chứa thông tin sai lệch để xác minh thực tế chúng nhanh nhất có thể." },
      { left: "Our.news", right: "Có sẵn dưới dạng một ứng dụng di động có tên là Newstrition®, nó cung cấp một nhãn dinh dưỡng tương tác được đính kèm với tất cả các tin bài trực tuyến." },
      { left: "Tineye.com", right: "Tìm kiếm hình ảnh đã tải lên và cung cấp kết quả hiển thị các bài báo và ngày hình ảnh xuất hiện." }
    ]
  },
  {
    id: "lv3-gm1-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 19,
    type: "yes_no",
    text: "Bạn đã được giao nhiệm vụ tạo một video trình chiếu về ý nghĩa lịch sử của các di tích. Đối với mỗi tuyên bố về chỉnh sửa nội dung video và âm thanh, hãy sắp xếp nó thành Đúng hoặc Sai.",
    statements: [
      { text: "Bạn có thể sử dụng hình ảnh tĩnh và một số kỹ thuật chỉnh sửa đơn giản để tạo ra một video trực quan hấp dẫn.", correct: "True" },
      { text: "Bạn có thể tạo một video trau chuốt chỉ bằng cách sử dụng các cảnh quay có sẵn.", correct: "True" },
      { text: "Nói chung việc lồng tiếng một video cũ hơn để sử dụng lại là không khả thi.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Định dạng tập tin nào trong số các định dạng tập tin này có khả năng chứa âm thanh, video và các phương tiện khác bằng cách chứa dữ liệu chứ không phải mã (code)?",
    options: [
      { key: "A", text: "WMA" },
      { key: "B", text: "MP4" },
      { key: "C", text: "MP3" },
      { key: "D", text: "WAV" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm1-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 21,
    type: "yes_no",
    text: "Khi chọn cách tốt nhất để phân phối thông tin, bạn nên xem xét đối tượng và hình thức truyền thông có sẵn. Đối với mỗi tuyên bố, hãy sắp xếp chúng theo việc liệu nó có thể hiện hình thức giao tiếp tốt nhất cho khán giả hay không.",
    statements: [
      { text: "Một giám đốc tiếp thị chọn video để giới thiệu cho người dùng sự dễ dàng khi vận hành một máy may mới.", correct: "True" },
      { text: "Một người hướng dẫn thiền tạo podcast âm thanh cho những người muốn học các phương pháp của cô ấy.", correct: "True" },
      { text: "Tác giả của một bản tin dựa trên đăng ký hàng tuần về các lựa chọn của thị trường chứng khoán quyết định đăng thông tin cho công chúng trên phương tiện truyền thông xã hội.", correct: "False" }
    ]
  },
  {
    id: "lv3-gm1-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Hai công cụ phần mềm nào sẽ tốt nhất để tạo ra đồ họa trực quan trong kinh doanh? (Chọn hai).",
    options: [
      { key: "A", text: "Affinity Designer" },
      { key: "B", text: "Microsoft Excel" },
      { key: "C", text: "Google Sheets" },
      { key: "D", text: "Intuit QuickBooks" },
      { key: "E", text: "Adobe Illustrator" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-gm1-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Hai công cụ phần mềm nào sẽ tốt nhất để xây dựng bảng, biểu đồ và trình bày trực quan dữ liệu thô? (Chọn hai).",
    options: [
      { key: "A", text: "Adobe Illustrator" },
      { key: "B", text: "Intuit QuickBooks" },
      { key: "C", text: "Microsoft Excel" },
      { key: "D", text: "Affinity Designer" },
      { key: "E", text: "Google Sheets" }
    ],
    correctKeys: ["C", "E"]
  },
  {
    id: "lv3-gm1-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Hai trường hợp nào sẽ tạo ra một phiên bản mới trên đám mây trong Google Drive? (Chọn hai)",
    options: [
      { key: "A", text: "Xem nội dung của một thư mục" },
      { key: "B", text: "Hiệu đính với Google Doc" },
      { key: "C", text: "Sao chép một thư mục" },
      { key: "D", text: "Tải xuống tập tin" },
      { key: "E", text: "Đổi tên thư mục" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Độ phân giải màn hình cao nhất là gì?",
    options: [
      { key: "A", text: "1536×864" },
      { key: "B", text: "1920×1080" },
      { key: "C", text: "1440×900" },
      { key: "D", text: "1366×768" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-gm1-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Hai điều chỉnh nào sẽ giúp trang web dễ tiếp cận hơn với người dùng bị khiếm thị? (Chọn hai)",
    options: [
      { key: "A", text: "Sử dụng màu sắc để truyền tải thông tin" },
      { key: "B", text: "Sử dụng chất liệu (textures) và hoa văn (patterns)" },
      { key: "C", text: "Tránh phối màu đơn sắc" },
      { key: "D", text: "Sử dụng nền tối với phông chữ có màu xanh nước biển, nâu hoặc đen" },
      { key: "E", text: "Sử dụng màu sắc tương phản" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-gm1-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Hai cách phổ biến nhất để phân biệt giữa tiêu đề đoạn (paragraph headings) và nội dung (body text) trên trang web là gì? (Chọn hai)",
    options: [
      { key: "A", text: "Chỉ sử dụng phông chữ serif." },
      { key: "B", text: "Sử dụng cùng một kích thước phông chữ cho cả tiêu đề và nội dung." },
      { key: "C", text: "Sử dụng phông chữ lớn hơn cho tiêu đề so với văn bản nội dung." },
      { key: "D", text: "Sử dụng một phông chữ cho tiêu đề và một phông chữ khác cho văn bản nội dung." },
      { key: "E", text: "Sử dụng cùng một phông chữ cho cả tiêu đề và nội dung." }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-gm1-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Khả năng đọc là gì?",
    options: [
      { key: "A", text: "Kích thước phông chữ rất lớn để có thể nhìn rõ." },
      { key: "B", text: "Văn bản tràn trang" },
      { key: "C", text: "Chất lượng văn bản được rõ ràng hoặc có thể đọc ra." },
      { key: "D", text: "Phông chữ màu đỏ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Văn bản thay thế (alt text) là gì?",
    options: [
      { key: "A", text: "Thay đổi nội dung trên một trang web" },
      { key: "B", text: "Cung cấp cho người dùng các ngôn ngữ thay thế để xem các trang web" },
      { key: "C", text: "Mô tả chức năng của hình ảnh" },
      { key: "D", text: "Cho phép các kết thúc thay thế trong một câu chuyện" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 30,
    type: "yes_no",
    text: "Các tranh chấp về bản quyền sử dụng hợp lý (Fair Use copyright) được giải quyết bằng cách xem xét các yếu tố về tác phẩm bị sao chép bất hợp pháp. Thẩm phán sẽ sử dụng những yếu tố nào để xác định xem sử dụng hợp lý (Fair Use copyright) có bị vi phạm hay không? Đối với mỗi câu lệnh, hãy chọn Đúng nếu nó là một yếu tố hoặc Sai nếu nó không phải là một yếu tố.",
    statements: [
      { text: "Mục đích và công dụng của bản sao.", correct: "True" },
      { text: "Bản chất của công việc được sao chép.", correct: "True" },
      { text: "Số lượng và tính chất của phần được lấy.", correct: "True" },
      { text: "Cho dù bản sao được sử dụng bởi học sinh hay giáo viên.", correct: "False" },
      { text: "Ảnh hưởng của bản sao đối với thị trường tiềm năng của tác phẩm gốc.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Điều gì được tạo ra từ ý tưởng của con người, được quốc tế bảo vệ bằng bản quyền, bằng sáng chế, nhãn hiệu hoặc bí mật thương mại?",
    options: [
      { key: "A", text: "Tài sản hữu hình" },
      { key: "B", text: "Thuộc tính tưởng tượng" },
      { key: "C", text: "Bất động sản" },
      { key: "D", text: "Sở hữu trí tuệ" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm1-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 32,
    type: "yes_no",
    text: "Bạn đang phát triển một trang web chấp nhận các đơn đặt hàng trực tuyến được đóng gói và vận chuyển bởi khách hàng của bạn. Bạn đã quyết định tạo một nguyên mẫu (prototype) của trang web trước khi công bố rộng rãi. Chọn Đúng nếu nguyên mẫu đạt được mục tiêu đã nêu hoặc Sai nếu không đạt được mục tiêu.",
    statements: [
      { text: "Bạn muốn một người dùng được chọn để kiểm tra khả năng điều hướng và dễ dàng đặt hàng trên trang web.", correct: "True" },
      { text: "Bạn muốn thu thập thông tin phản hồi từ khách hàng về các sản phẩm được bán trên website.", correct: "False" },
      { text: "Bạn muốn kiểm tra độ chính xác của quy trình từ đặt hàng đến vận chuyển.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Lớp khoa học của bạn đã được chia thành các đội. Mỗi đội phải xây dựng một bài thuyết trình trực tuyến cho một trường tiểu học. Nhóm của bạn đã được chỉ định xây dựng một bài thuyết trình cho học sinh từ 5 đến 6 tuổi. Nhóm của bạn cần đảm bảo khán giả sẽ xem và nghe bài thuyết trình của bạn. Hành động nào sẽ tăng mức độ tương tác của khán giả này trong buổi thuyết trình của bạn?",
    options: [
      { key: "A", text: "Đặt toàn bộ kịch bản cho bài trình bày của bạn trên các trang trình bày để khán giả có thể đọc nó." },
      { key: "B", text: "Chỉ sử dụng hình ảnh trong bài thuyết trình của bạn mà không nói chuyện." },
      { key: "C", text: "Đặt một hình ảnh trên mỗi trang chiếu. Giữ câu chuyện cho mỗi slide thật ngắn gọn và thú vị." },
      { key: "D", text: "Hỏi xem những học sinh họ muốn học, sau đó trình bày một cách ngẫu hứng." }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 34,
    type: "yes_no",
    text: "Bạn đã được chỉ định lãnh đạo nhóm dịch vụ khách hàng cho một sản phẩm cụ thể trong công ty của bạn. Các thành viên trong nhóm của bạn ở các múi giờ khác nhau. Mục tiêu của bạn là xác định và hiểu các vấn đề với sản phẩm để bạn có thể đề xuất các giải pháp cho công ty. Đối với mỗi phát biểu, hãy chọn Đúng nếu nó đạt được thành công trong một nhóm ảo hoặc Sai nếu không đạt được.",
    statements: [
      { text: "Nhấn mạnh rằng tất cả các giao tiếp của nhóm đều sử dụng video trực tiếp, ngay cả khi nó yêu cầu một số thành viên tham gia vào ban đêm.", correct: "False" },
      { text: "Thiết lập vị trí lưu trữ dùng chung để các thành viên trong nhóm có thể truy cập và cộng tác trên các tập tin.", correct: "True" },
      { text: "Yêu cầu mỗi thành viên trong nhóm xác định quỹ du lịch để gặp nhau hàng tháng để họ có thể hình thành mối quan hệ thân thiết hơn.", correct: "False" },
      { text: "Chỉ sử dụng các hình thức giao tiếp không đồng bộ càng nhiều càng tốt.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 35,
    type: "yes_no",
    text: "Bạn làm việc tại một tổng đài. Công việc của bạn là giải quyết vấn đề của khách hàng và duy trì hoạt động kinh doanh của họ. Đối với mỗi phát biểu, hãy chọn Đúng nếu nó xây dựng lòng tin của khách hàng đối với việc giải quyết vấn đề hoặc Sai nếu không.",
    statements: [
      { text: "Sau khi khách hàng trình bày vấn đề, hãy diễn giải lại những gì khách hàng đã nói.", correct: "True" },
      { text: "Cho khách hàng biết công ty đánh giá cao doanh nghiệp của họ như thế nào.", correct: "True" },
      { text: "Nếu khách hàng có vẻ tức giận hoặc thất vọng, hãy đề nghị họ đưa doanh nghiệp của mình đi nơi khác.", correct: "False" },
      { text: "Trả lời bằng ngôn ngữ mà khách hàng sử dụng để cho thấy rằng bạn có thể liên quan đến họ, ngay cả khi ngôn ngữ đó thô tục.", correct: "False" },
      { text: "Đảm bảo với khách hàng rằng bạn sẽ giải quyết vấn đề.", correct: "True" }
    ]
  },
  {
    id: "lv3-gm1-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Bạn đang thiết kế bảo mật cho một trang web. Ghép cái nào với mật khẩu để tạo ra xác thực đa yếu tố?",
    options: [
      { key: "A", text: "ID người dùng" },
      { key: "B", text: "Số điện thoại" },
      { key: "C", text: "Tên thời con gái của mẹ" },
      { key: "D", text: "Vân tay" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-gm1-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Kỹ năng nào đang bị mất đi trong xã hội vì phụ thuộc vào công nghệ?",
    options: [
      { key: "A", text: "Tổ chức" },
      { key: "B", text: "Nhận thức sâu sắc" },
      { key: "C", text: "Điều hướng bản đồ" },
      { key: "D", text: "Khéo léo" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Loại chất thải phát triển nhanh nhất trên toàn thế giới là gì?",
    options: [
      { key: "A", text: "Trí tuệ nhân tạo" },
      { key: "B", text: "Giấy phép phần mềm không sử dụng" },
      { key: "C", text: "Rác thải điện tử (E-waste)" },
      { key: "D", text: "Kim loại quý tái chế" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-gm1-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 39,
    type: "matching",
    text: "Xác định định dạng trực quan thích hợp để thể hiện tập dữ liệu được mô tả. Hoàn thành các câu bằng cách chọn tùy chọn đúng từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Minh họa các mối quan hệ đơn giản giữa một phần và toàn bộ trong một tập dữ liệu nhỏ", right: "Pie Chart" },
      { left: "Hiển thị cách một hoặc nhiều chuỗi dữ liệu thay đổi theo thời gian", right: "Line Graph" },
      { left: "Hiển thị khối lượng bán hàng của các sản phẩm khác nhau", right: "Column Chart" }
    ]
  },
  {
    id: "lv3-gm1-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "GM1",
    questionNumber: 40,
    type: "matching",
    text: "Bạn đang soạn một sơ đồ để đi kèm với một tập hợp các hướng dẫn. Tham khảo hình ảnh và hoàn thành các câu bằng cách chọn ký hiệu lưu đồ đúng.",
    pairs: [
      { left: "Quyết định (decision) như Có so với Không hoặc Đúng so với Sai", right: "B (Hình thoi)" },
      { left: "Biểu diễn Đầu vào (input) hoặc Đầu ra (output) trong một lưu đồ", right: "C (Hình bình hành)" },
      { left: "Đánh dấu phần đầu và phần cuối của một sơ đồ", right: "A (Hình chữ nhật bo góc)" },
      { left: "Các quy trình trong một lưu đồ", right: "D (Hình chữ nhật)" }
    ]
  },
  
  // Dữ liệu câu hỏi Level 3 — LV3_OT1 (id: "lv3-ot1-01" -> "lv3-ot1-40", language: "vi", levelId: "level-3", subsetId: "OT1")

  {
    id: "lv3-ot1-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Trong hình ảnh sau đây, thông tin nào là thông tin hệ thống (System information) để xác định số kiểu máy (Model number) của PC?",
    image: "/images/lv3-ot1-1.png",
    options: [
      { key: "A", text: "81Y6" },
      { key: "B", text: "UEFI" },
      { key: "C", text: "10.0.18363 Build 18363" },
      { key: "D", text: "x64-based PC" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Tại sao người dùng biết hệ điều hành và phiên bản của hệ điều hành rất quan trọng? (Chọn 2)",
    options: [
      { key: "A", text: "Các tác vụ khác nhau giữa các hệ điều hành" },
      { key: "B", text: "Các bản cập nhật phiên bản khả dụng" },
      { key: "C", text: "Phần mềm có giá đắt" },
      { key: "D", text: "Nhiều ứng dụng miễn phí" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-ot1-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 3,
    type: "matching",
    text: "Hãy sắp xếp các bước sử dụng Start Menu để gỡ cài đặt Outlook trên PC:",
    pairs: [
      { left: "Chọn biểu tượng Start Menu", right: "Bước 1" },
      { left: "Chọn và giữ (hoặc nhấp chuột phải) Outlook", right: "Bước 2" },
      { left: "Chọn gỡ cài đặt (Uninstall)", right: "Bước 3" }
    ]
  },
  {
    id: "lv3-ot1-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Hãy chọn từ thích hợp để hoàn thành phát biểu sau đây: \"Số kiểu máy tính (Computer Model Number) là một số được cá nhân hóa do nhà sản xuất __________ của nó cấp cho một máy tính.\"",
    options: [
      { key: "A", text: "Software" },
      { key: "B", text: "Model" },
      { key: "C", text: "OS" },
      { key: "D", text: "Hardware" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Bạn cần tìm các trình điều khiển (Driver) cho máy tính xách tay chạy Windows 10. Trình quản lý thiết bị hiển thị \"thiết bị không xác định\" đối với một vài thành phần thiết bị. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Khởi động lại máy tính và sử dụng công cụ sửa chữa cho Windows 10" },
      { key: "B", text: "Từ trình quản lý thiết bị, tìm nhanh các thay đổi phần cứng" },
      { key: "C", text: "Sử dụng số dòng máy (Model Number) của máy để tìm Driver trên trang web của nhà sản xuất máy tính xách tay" },
      { key: "D", text: "Mua phần mềm cài đặt Driver từ cửa hàng đã bán máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Để một ứng dụng hoạt động, phần cứng và phần mềm của máy tính phải có chung điểm gì?",
    options: [
      { key: "A", text: "Chương trình đặc biệt (Special Program)" },
      { key: "B", text: "Ngôn ngữ nhị phân (Binary Language)" },
      { key: "C", text: "Mã bổ sung (Supplemental Code)" },
      { key: "D", text: "Mạng (Network)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 7,
    type: "matching",
    text: "Hãy sắp xếp các bước sử dụng Menu Apple để kiểm tra các bản cập nhật trên máy Mac:",
    pairs: [
      { left: "Chọn biểu tượng Menu Apple", right: "Bước 1" },
      { left: "Chọn System Preferences", right: "Bước 2" },
      { left: "Chọn Software Update", right: "Bước 3" }
    ]
  },
  {
    id: "lv3-ot1-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 8,
    type: "yes_no",
    text: "Bạn đăng một video lên trang Web của công ty. Người dùng than phiền rằng video tải quá lâu. Bạn cần giảm thời gian tải video. Đối với mỗi hành động, hãy chọn Có nếu hành động đó giúp tải video nhanh hơn. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Tăng tốc độ bit của video", correct: "False" },
      { text: "Chuyển đổi video thành HTML5", correct: "True" },
      { text: "Giảm độ phân giải của video", correct: "True" },
      { text: "Thay thế video bằng phiên bản chưa nén", correct: "False" }
    ]
  },
  {
    id: "lv3-ot1-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Bạn hãy cho biết, tác dụng của việc tăng độ phân giải hình ảnh trước khi chụp ảnh?",
    options: [
      { key: "A", text: "Hình ảnh bị vỡ nét" },
      { key: "B", text: "Chất lượng hình ảnh được cải thiện" },
      { key: "C", text: "Kích thước hình ảnh nhỏ hơn" },
      { key: "D", text: "Kích thước tập tin giảm xuống" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Người dùng nhấn nút nguồn nhưng máy tính không khởi động. Người dùng có thể thực hiện hành động nào sau đây để khắc phục sự cố? (Chọn 3)",
    options: [
      { key: "A", text: "Xem cầu dao có bị nổ không" },
      { key: "B", text: "Chuyển sang một máy tính mới" },
      { key: "C", text: "Đảm bảo ổ cắm đang hoạt động" },
      { key: "D", text: "Chờ 24 giờ trước khi thử bật lại máy tính" },
      { key: "E", text: "Đảm bảo đã cắm dây nguồn" }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-ot1-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Phần mềm giao tiếp và cung cấp ________________ cho phần cứng.",
    options: [
      { key: "A", text: "Đề nghị (Suggestions)" },
      { key: "B", text: "Chỉ dẫn (Instructions)" },
      { key: "C", text: "Hỗ trợ (Assistance)" },
      { key: "D", text: "Phần mềm độc hại (Malware)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Chương trình nào sau đây có thể được sử dụng để đóng một ứng dụng đang bị đóng băng?",
    options: [
      { key: "A", text: "Windows Update" },
      { key: "B", text: "Settings" },
      { key: "C", text: "Finder" },
      { key: "D", text: "Task Manager" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 13,
    type: "multiple_choice",
    text: "__________________ liên quan đến máy móc được lập trình để suy nghĩ và thực hiện các hành động như con người.",
    options: [
      { key: "A", text: "Hệ thống SCADA" },
      { key: "B", text: "RNGs" },
      { key: "C", text: "iRobot" },
      { key: "D", text: "Trí tuệ nhân tạo (Artificial Intelligence)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là hành động giúp xóa dữ liệu cá nhân khỏi thiết bị?",
    options: [
      { key: "A", text: "Cập nhật phần mềm" },
      { key: "B", text: "Quét nhanh" },
      { key: "C", text: "Tắt thiết bị" },
      { key: "D", text: "Khôi phục cài đặt gốc" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Loại phần mềm nào sau đây không được cấp phép, không được bảo vệ bản quyền?",
    options: [
      { key: "A", text: "Cho phép (Permissive)" },
      { key: "B", text: "Phần mềm miễn phí (Freeware)" },
      { key: "C", text: "Miền công cộng (Public Domain)" },
      { key: "D", text: "Copyleft" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được chỉ định cho mỗi phiên bản (Version) phần mềm?",
    options: [
      { key: "A", text: "Cài đặt không thể thay đổi" },
      { key: "B", text: "Mã hóa khác biệt" },
      { key: "C", text: "Tên phiên bản duy nhất" },
      { key: "D", text: "Hướng dẫn chuyên đề" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Trung tâm dữ liệu điện toán đám mây tác động tiêu cực đến môi trường theo cách nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Các trung tâm này sử dụng chất làm mát hóa học, thường được làm từ các vật liệu nguy hiểm" },
      { key: "B", text: "Các trung tâm này được xây dựng ở vùng khí hậu lạnh, gây tổn hại đến môi trường sống của gấu Bắc Cực và các động vật hoang dã khác" },
      { key: "C", text: "Các trung tâm này sử dụng một lượng điện đáng kể được lấy từ các nguồn năng lượng không thể tái tạo" },
      { key: "D", text: "Các trung tâm này đổ nhiệt thải vào các nguồn nước gần đó, làm tăng nhiệt, vượt quá mức mà các sinh vật thủy sinh có thể tồn tại" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Loại phần mềm nào không cho phép chia sẻ hoặc sửa đổi mã nguồn?",
    options: [
      { key: "A", text: "Shareware" },
      { key: "B", text: "Closed Source" },
      { key: "C", text: "Freeware" },
      { key: "D", text: "Public Domain" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 19,
    type: "yes_no",
    text: "(*) Với từng phát biểu về công nghệ tự động hoá, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Tự động hóa sẽ thay thế một số vai trò công việc hiện có", correct: "True" },
      { text: "Tự động hóa sẽ tạo ra các vai trò công việc mới", correct: "True" },
      { text: "Các hoạt động cần tương tác xã hội có nhiều khả năng sẽ được tự động hóa nhiều hơn những hoạt động khác", correct: "False" },
      { text: "Các hoạt động cần thao tác vật lý trong môi trường được dự đoán có nhiều khả năng sẽ được tự động hóa nhiều hơn những hoạt động khác", correct: "True" }
    ]
  },
  {
    id: "lv3-ot1-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Những phím tắt nào được sử dụng phổ biến trên các ứng dụng phần mềm? (Chọn 2)",
    options: [
      { key: "A", text: "Ctrl+C" },
      { key: "B", text: "Shift+P" },
      { key: "C", text: "Shift+S" },
      { key: "D", text: "Ctrl+D" },
      { key: "E", text: "Ctrl+P" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot1-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Ngày nay, các thiết bị có thể trở nên lỗi thời rất nhanh. Người dùng nên làm gì với thiết bị mà họ muốn loại bỏ?",
    options: [
      { key: "A", text: "Sử dụng cho một dự án nghệ thuật" },
      { key: "B", text: "Tái chế" },
      { key: "C", text: "Lưu trữ cho các thế hệ tương lai" },
      { key: "D", text: "Ném di" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Định dạng tập tin video phổ biến nhất được sử dụng để đăng lên mạng xã hội là gì?",
    options: [
      { key: "A", text: "MP4" },
      { key: "B", text: "SAV" },
      { key: "C", text: "PRO" },
      { key: "D", text: "JPEG" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là đúng với tập tin có độ phân giải cao so với tập tin có độ phân giải thấp? (Chọn 3)",
    options: [
      { key: "A", text: "Thời gian tải xuống lâu hơn" },
      { key: "B", text: "Độ sắc nét và rõ ràng hơn" },
      { key: "C", text: "Thời gian tải xuống ngắn hơn" },
      { key: "D", text: "Số lượng pixel bị giảm" },
      { key: "E", text: "Kích thước tập tin lớn hơn" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot1-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Bạn có thể sử dụng tổ hợp phím nào sau đây để lưu tài liệu?",
    options: [
      { key: "A", text: "Ctrl+S" },
      { key: "B", text: "Ctrl+P" },
      { key: "C", text: "Ctrl+D" },
      { key: "D", text: "Ctrl+C" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Loại tập tin WAV thường được sử dụng cho những loại phương tiện nào? (Chọn 3)",
    options: [
      { key: "A", text: "TV" },
      { key: "B", text: "CDs" },
      { key: "C", text: "Social Media Posts" },
      { key: "D", text: "DVDs" },
      { key: "E", text: "Web Pages" },
      { key: "F", text: "Web Videos" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot1-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Phát biểu sau đây là Đúng hay Sai: \"Một lợi ích của lập phiên bản đám mây là người dùng có thể lưu trữ nhiều phiên bản của một tập tin.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Bạn hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Các thiết bị cũ có thể phát nội dung HD tốt tương tự như các thiết bị mới hơn, vì vậy bạn nên luôn xuất ra định dạng 1080p là một ý tưởng tốt.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Người dùng có thể làm bất cứ điều gì mà họ muốn sau khi họ đã cài đặt phần mềm của mình. Họ không bắt buộc phải đọc giấy phép phần mềm.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Bạn cần tìm ra phiên bản Windows mà máy tính của bạn đang chạy. Bạn nên thực hiện hành động này ở khu vực nào của cửa sổ Cài đặt (Setting)? (Để trả lời, hãy nhấp chuột vào biểu tượng phù hợp trong hình sau đây)",
    image: "/images/lv3-ot1-29.png",
    options: [
      { key: "A", text: "Hệ thống" },
      { key: "B", text: "Thiết bị" },
      { key: "C", text: "Cá nhân hóa" },
      { key: "D", text: "Cập nhật & Bảo mật" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Các chuyên gia lo ngại rằng xã hội sẽ mất đi một số kỹ năng do sự phụ thuộc vào công nghệ. Tùy chọn nào sau đây là kỹ năng có thể ít được vận dụng do sử dụng công nghệ? (Chọn 3)",
    options: [
      { key: "A", text: "Tính nhẩm" },
      { key: "B", text: "Tổ chức" },
      { key: "C", text: "Sự khéo léo" },
      { key: "D", text: "Phối hợp tay và mắt" },
      { key: "E", text: "Điều hướng bản đồ" },
      { key: "F", text: "Học thuộc lòng" }
    ],
    correctKeys: ["A", "E", "F"]
  },
  {
    id: "lv3-ot1-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Bạn lên kế hoạch bán máy tính của mình. Bạn xoá các tập tin cá nhân trên ổ cứng và sau đó, bạn dọn sạch thùng rác của máy tính (Recycle Bin hoặc Trash). Trên ổ cứng của bạn còn lại dữ liệu nào?",
    options: [
      { key: "A", text: "Tham chiếu đến các tập tin trên ổ cứng sẽ bị xóa. Dữ liệu tập tin vẫn còn" },
      { key: "B", text: "Không còn gì. Tham chiếu đến các tập tin trên ổ cứng và dữ liệu tập tin bị xóa hoàn toàn" },
      { key: "C", text: "Tất cả. Tham chiếu đến các tập tin trên ổ cứng vẫn còn. Dữ liệu tập tin vẫn còn" },
      { key: "D", text: "Tham chiếu đến các tập tin trên ổ cứng vẫn còn. Dữ liệu tập tin bị xóa hoàn toàn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot1-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là ví dụ về AI? (Chọn 2)",
    options: [
      { key: "A", text: "Dự đoán các giao dịch ngân hàng gian lận" },
      { key: "B", text: "Ghi âm nhạc" },
      { key: "C", text: "Chuyển đổi âm thanh thành văn bản" },
      { key: "D", text: "Sử dụng GPS" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot1-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Bạn lưu và chỉnh sửa tập tin trên Google Drive. Tính năng lập phiên bản trên nền tảng điện toán đám mây (Cloud Versioning) đã được bật. Bạn xoá phiên bản trực tiếp (live version) của tập tin mà không chỉ định số khởi tạo (Generation Number). Tùy chọn nào sau đây là đúng khi nói về kết quả sẽ xảy ra?",
    options: [
      { key: "A", text: "Phiên bản trực tiếp (Live Version) bị xoá vĩnh viễn" },
      { key: "B", text: "Phiên bản trực tiếp (Live Version) trở thành phiên bản không hiện hành (Noncurrent Version) và số khởi tạo (Generation Number) sẽ được giữ nguyên" },
      { key: "C", text: "Một bản sao của phiên bản không hiện hành (Noncurrent Version) thay thế phiên bản trực tiếp (Live Version) và nhận số khởi tạo (Generation Number) mới" },
      { key: "D", text: "Phiên bản không hiện hành (Noncurrent Version) bị xoá vĩnh viễn" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Điều gì sẽ xảy ra khi bạn phóng to một hình ảnh Bitmap nhỏ được tải xuống từ trang Web?",
    options: [
      { key: "A", text: "Kích thước tập tin ảnh giảm xuống" },
      { key: "B", text: "Độ phân giải ảnh giảm xuống" },
      { key: "C", text: "Hình ảnh bị vỡ nét" },
      { key: "D", text: "Hình ảnh rõ nét hơn" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot1-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Máy tính của bạn sử dụng hệ điều hành Windows 10. Trên máy tính đã cài đặt sẵn các trình duyệt Web như Microsoft Edge, Microsoft Internet Explorer và Google Chrome. Mỗi khi bạn nhấp chuột vào một liên kết trang Web trong Email của mình, trang Web của liên kết đó được mở ra trên trình duyệt Web Microsoft Edge. Tuy nhiên, bạn lại muốn mỗi khi nhấp chuột vào các liên kết trong Email thì các trang Web sẽ được mở trên trình duyệt Web Google Chrome. Tùy chọn nào sau đây là thích hợp để bạn có thể tùy chỉnh trên máy tính của mình?",
    options: [
      { key: "A", text: "Các thông báo (Notifications)" },
      { key: "B", text: "Trình quản lý tác vụ (Task Manager)" },
      { key: "C", text: "Các cài đặt quyền riêng tư cho Email (Email Privacy Settings)" },
      { key: "D", text: "Các ứng dụng mặc định (Default Apps)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Loại dữ liệu nào sau đây sẽ bị xóa khi thiết bị di động Android được khôi phục cài đặt gốc? (Chọn 3)",
    options: [
      { key: "A", text: "Trình bảo vệ màn hình được tải sẵn" },
      { key: "B", text: "Ứng dụng nhắn tin văn bản" },
      { key: "C", text: "Các hình ảnh" },
      { key: "D", text: "Thông tin tài khoản Google của người dùng" },
      { key: "E", text: "Các ứng dụng đã tải xuống" }
    ],
    correctKeys: ["C", "D", "E"]
  },
  {
    id: "lv3-ot1-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Kích thước tập tin nào sau đây là lớn nhất?",
    options: [
      { key: "A", text: "2 terabyte (TB)" },
      { key: "B", text: "16 gigabyte (GB)" },
      { key: "C", text: "1,44 megabyte (MB)" },
      { key: "D", text: "3 petabyte (PB)" },
      { key: "E", text: "640 kilobyte (KB)" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot1-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 38,
    type: "matching",
    text: "Bạn cần khắc phục một số vấn đề gặp phải trên máy tính và điện thoại thông minh của mình. Hãy nối cách khắc phục sự cố trong danh sách ở cột bên phải tương ứng với vấn đề mà bạn gặp phải ở cột bên trái.",
    pairs: [
      { left: "Kiểm tra mức độ sử dụng tài nguyên trên trình quản lý tác vụ (Task manager)", right: "Màn hình máy tính bị đóng băng khi bạn đang làm việc với tập tin dự án" },
      { left: "Kiểm tra kết nối mạng", right: "Các trang web hiển thị nội dung chậm khi bạn đang tìm kiếm thông tin trên Internet" },
      { left: "Kiểm tra hiện tượng mòn đầu đọc/ghi trên ổ đĩa cứng", right: "Khi bạn khởi động máy tính, bạn nghe thấy tiếng tích tắc nhịp nhàng bên trong thùng máy" },
      { left: "Kiểm tra các quyền ứng dụng", right: "Màn trập máy ảnh trên điện thoại thông minh của bạn phát ra âm thanh, nhưng hiện tại bạn đang không chụp ảnh" }
    ]
  },
  {
    id: "lv3-ot1-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Hình ảnh và văn bản trên màn hình máy tính xách tay của bạn xuất hiện méo mó. Bạn cần giải quyết vấn đề này. Việc đầu tiên bạn nên làm là gì?",
    options: [
      { key: "A", text: "Tải xuống tài liệu hướng dẫn sử dụng của máy tính" },
      { key: "B", text: "Kiểm tra cài đặt hiển thị" },
      { key: "C", text: "Gắn thêm một màn hình ngoài" },
      { key: "D", text: "Gọi hỗ trợ kỹ thuật" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot1-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT1",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Bạn mua một chương trình phần mềm để phục vụ cho việc thực hiện dự án của mình. Sau khi bạn đã hoàn thành dự án, một người bạn hỏi mượn chương trình phần mềm này. Bạn không biết việc cho mượn chương trình phần mềm như vậy có được phép hay không. Tùy chọn nào sau đây là nơi thích hợp để bạn tìm kiếm thông tin?",
    options: [
      { key: "A", text: "Danh sách kiểm soát truy nhập (ACL)" },
      { key: "B", text: "Hệ thống quản lý nội dung (CMS)" },
      { key: "C", text: "Bảng đánh giá phần mềm điện tử (ESRB)" },
      { key: "D", text: "Thỏa thuận giấy phép người dùng cuối (EULA)" }
    ],
    correctKeys: ["D"]
  },



  // Dữ liệu câu hỏi Level 3 — LV3_OT2 (id: "lv3-ot2-01" -> "lv3-ot2-40", language: "vi", levelId: "level-3", subsetId: "OT2")

  {
    id: "lv3-ot2-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Trước khi đặt lại máy Mac, trước tiên người dùng phải đăng xuất tất cả các ứng dụng đã sử dụng hoặc được cấp phép trên máy tính. Tùy chọn nào sau đây, người dùng có thể chọn để bắt đầu quá trình này?",
    options: [
      { key: "A", text: "Settings" },
      { key: "B", text: "Finder" },
      { key: "C", text: "System Preferences" },
      { key: "D", text: "Disk Utility" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Bạn tuỳ chỉnh phần cài đặt Google Chrome của mình. Bạn không hài lòng với một số thay đổi. Bạn cần trả Google Chrome về trạng thái mặc định bằng cách chỉ sử dụng một lệnh trên menu Settings như hiển thị trong hình. Bạn nên chọn lệnh nào?",
    image: "/images/lv3-ot2-2.png",
    options: [
      { key: "A", text: "Appearance (hình thức hiển thị)" },
      { key: "B", text: "You and Google (bạn và Google)" },
      { key: "C", text: "Reset and clean up (đặt lại và dọn dẹp)" },
      { key: "D", text: "On startup (khi khởi động)" },
      { key: "E", text: "Default browser (trình duyệt mặc định)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Người dùng có thể tìm thấy tính năng phổ biến nào trong phần mềm Adobe? (Chọn 3)",
    options: [
      { key: "A", text: "Option Bar" },
      { key: "B", text: "Menu Bar" },
      { key: "C", text: "Dialog Box" },
      { key: "D", text: "Task Ribbon" },
      { key: "E", text: "Toolbox" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot2-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Loại phần mềm nào có thể sử dụng trực tuyến và trên các thiết bị iOS và Android?",
    options: [
      { key: "A", text: "Microsoft 365" },
      { key: "B", text: "Windows 11" },
      { key: "C", text: "macOS" },
      { key: "D", text: "Chrome OS" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Jackson đang làm việc tại một cửa hàng vi tính. Một khách hàng gọi đến để hỏi về một chiếc máy tính xách tay bị lỗi. Chiếc máy tính xách tay này là mẫu cũ và có những phiên bản mới hơn, cập nhật hơn để mua tại cửa hàng. Bước tốt nhất đầu tiên mà Jackson nên thực hiện để hiểu vấn đề là gì?",
    options: [
      { key: "A", text: "Hỏi khách hàng về bất kỳ thông báo lỗi nào" },
      { key: "B", text: "Giải thích với khách hàng rằng máy tính xách tay có thể đã quá cũ để sửa" },
      { key: "C", text: "Gợi ý khách hàng mua máy tính xách tay mới" },
      { key: "D", text: "Yêu cầu khách hàng đến cửa hàng ngay để được hoàn tiền" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Mục đích của đạo luật về trách nhiệm giải trình và cung cấp thông tin bảo hiểm y tế (HIPAA - Health Insurance Portability and Accountability Act) là gì?",
    options: [
      { key: "A", text: "Để ràng buộc các chuyên gia y tế một cách hợp pháp với một cuộc sống bí mật và hoài nghi" },
      { key: "B", text: "Để bảo vệ hợp pháp thông tin y tế của cá nhân bằng cách hạn chế quyền truy cập đến thông tin y tế của chính họ hoặc người giám hộ đáng tin cậy" },
      { key: "C", text: "Để giúp các cá nhân hiểu rõ hơn về thông tin y tế của họ" },
      { key: "D", text: "Để đảm bảo rằng thông tin y tế được chia sẻ với tất cả các thành viên trong gia đình có yêu cầu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 7,
    type: "matching",
    text: "Hoàn thành các câu sau đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Sinh trắc học", right: "Dấu vân tay và nhận dạng khuôn mặt là những ví dụ về yếu tố xác thực" },
      { left: "Vật lý", right: "Điện thoại thông minh và thẻ ra vào của nhân viên là những ví dụ về yếu tố xác thực" },
      { left: "Logic", right: "Mật khẩu và số nhận dạng cá nhân (PIN) là những ví dụ về yếu tố xác thực" }
    ]
  },
  {
    id: "lv3-ot2-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Bạn đang thực hiện một nghiên cứu trên nền tảng trực tuyến. Bạn thấy một loạt các video có vẻ hỗ trợ giả thuyết của mình. Bạn cần xác định xem liệu video có bị chỉnh sửa hay không để thay đổi thông điệp ban đầu. Hai phương pháp chỉnh sửa âm thanh nào cho biết rằng video đã được chỉnh sửa để thay đổi thông điệp? (Chọn 2)",
    options: [
      { key: "A", text: "Phụ đề đã được thêm vào âm thanh gốc" },
      { key: "B", text: "Từ ngữ được sắp xếp lại hoặc thêm vào" },
      { key: "C", text: "Âm thanh gốc đã được thay thế bằng nhạc nền" },
      { key: "D", text: "Giọng thuyết minh giới thiệu người quay phim đã được thêm vào cuối video" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 9,
    type: "matching",
    text: "Một người bạn của bạn bị bắt nạt. Bạn ấy cần báo cáo hành vi bắt nạt với ai? Nối mỗi cơ quan có thẩm quyền với hành vi bắt nạt tương ứng.",
    pairs: [
      { left: "Khoa trong trường", right: "Kẻ bắt nạt viết lời lăng mạ từ bài đăng trên mạng xã hội lên tủ khoá trong lớp thể dục của người bạn kia" },
      { left: "Cơ quan hành pháp", right: "Kẻ bắt nạt đe dọa sẽ gây tổn thương thể chất tới bạn của bạn" },
      { left: "Nhà cung cấp mạng xã hội", right: "Kẻ bắt nạt đăng hàng loạt lời lăng mạ bạn của bạn trên một tài khoản mạng xã hội bị tấn công" }
    ]
  },
  {
    id: "lv3-ot2-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 10,
    type: "yes_no",
    text: "Bạn đang tiến hành nghiên cứu trên mạng trong một tiết học. Với mỗi câu tìm kiếm, hãy chọn Có nếu phải sử dụng toán tử tìm kiếm (Boolean) để hỗ trợ xác định các kết quả liên quan nhanh hơn. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Các sở thú bên ngoài Châu Phi", correct: "True" },
      { text: "Thông tin chung về ngựa vằn", correct: "False" },
      { text: "Một câu trích dẫn cụ thể của một tác giả nào đó", correct: "True" },
      { text: "Voi ở nam bán cầu", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 11,
    type: "matching",
    text: "Sắp xếp các bước để cài đặt quyền riêng tư của tài khoản Facebook. Sử dụng Privacy Shortcuts để kiểm tra một số cài đặt quan trọng. Kiểm tra ai có thể xem những gì mà bạn chia sẻ:",
    pairs: [
      { left: "Chọn mũi tên thả xuống của Tài khoản (Account)", right: "Bước 1" },
      { left: "Chọn Cài đặt (Settings)", right: "Bước 2" },
      { left: "Chọn Quyền riêng tư (Privacy)", right: "Bước 3" },
      { left: "Chọn Kiểm tra một vài cài đặt quan trọng", right: "Bước 4" },
      { left: "Chọn Ai có thể xem những gì bạn chia sẻ", right: "Bước 5" },
      { left: "Chọn tiếp tục", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-ot2-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Bạn sao chép một đoạn video dài 30 giây từ Internet. Bạn không biết ai đã tạo ra video này. Tùy chọn nào sau đây là trường hợp sử dụng đoạn video Không hợp pháp?",
    options: [
      { key: "A", text: "Bạn sử dụng đoạn video trong bản tin" },
      { key: "B", text: "Bạn sử dụng đoạn video để dạy học" },
      { key: "C", text: "Bạn tạo ra một quảng cáo chính trị có sử dụng đoạn video đó" },
      { key: "D", text: "Bạn tạo nên một bản Parody có sử dụng đoạn video đó" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 13,
    type: "yes_no",
    text: "Với từng phát biểu sau đây, hãy chọn Bảo vệ nếu là phát biểu giúp bảo vệ tài sản trí tuệ của bạn hoặc chọn Rủi ro nếu là phát biểu mang lại Rủi ro cho tài sản trí tuệ của bạn.",
    statements: [
      { text: "Đăng ký bản quyền, nhãn hiệu và bằng sáng chế", correct: "Bảo vệ" },
      { text: "Yêu cầu từng nhân viên ký thỏa thuận không tiết lộ", correct: "Bảo vệ" },
      { text: "Cấp quyền truy cập không giới hạn các sản phẩm của bạn cho bên thứ ba", correct: "Rủi ro" },
      { text: "Thảo luận ý tưởng của bạn với thật nhiều người để đánh giá sự quan tâm", correct: "Rủi ro" }
    ],
    columnLabels: ["Bảo vệ", "Rủi ro"]
  },
  {
    id: "lv3-ot2-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 14,
    type: "yes_no",
    text: "Bạn đang thực hiện một nghiên cứu trên nền tảng trực tuyến. Khi nào bạn nên sử dụng toán tử tìm kiếm (Boolean)? Hoàn thành các câu sau đây bằng cách lựa chọn đúng tùy chọn từ mỗi danh sách thả xuống. Để _(1)_ kết quả tìm kiếm sử dụng phương pháp _(2)_ bằng cách sử dụng toán tử AND. Để _(3)_ kết quả tìm kiếm sử dụng phương pháp _(4)_ bằng cách sử dụng toán tử OR. Để _(5)_ kết quả tìm kiếm sử dụng phương pháp _(6)_ bằng cách sử dụng toán tử NOT.",
    statements: [
      { text: "(1)", correct: "Thu hẹp" },
      { text: "(2)", correct: "Kết hợp" },
      { text: "(3)", correct: "Mở rộng" },
      { text: "(4)", correct: "Bao gồm lựa chọn" },
      { text: "(5)", correct: "Thu hẹp" },
      { text: "(6)", correct: "Loại trừ" }
    ],
    columnLabels: ["Thu hẹp", "Mở rộng", "Kết hợp", "Bao gồm lựa chọn", "Loại trừ"]
  },
  {
    id: "lv3-ot2-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Tùy chọn quyền riêng tư nào của Facebook cho phép người dùng chia sẻ thông tin với tất cả bạn bè của họ, ngoại trừ một số lựa chọn?",
    options: [
      { key: "A", text: "Friends" },
      { key: "B", text: "Friends except" },
      { key: "C", text: "Specific friends" },
      { key: "D", text: "Only me" },
      { key: "E", text: "Public" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 16,
    type: "yes_no",
    text: "Bạn cần bảo vệ thông tin nhận dạng cá nhân (PII) của mình một cách thích hợp. Với mỗi phát biểu sau đây, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Thông tin nhận dạng cá nhân (PII) mà các trang web thu thập có thể bị sử dụng cho các mục đích đánh cắp danh tính", correct: "True" },
      { text: "Việc sử dụng xác thực đa yếu tố làm tăng nguy cơ người khác truy cập PII của bạn", correct: "False" },
      { text: "Việc đóng tài khoản trực tuyến vĩnh viễn sẽ xoá PII của bạn khỏi máy chủ lưu trữ trang web", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Em hãy cho biết, phát biểu sau đây là Đúng hay Sai: \"Nếu một cá nhân tận mắt chứng kiến hành vi nguy hiểm, bất hợp pháp hoặc gây hại, thì hành động thích hợp là báo cho nhà chức trách.\"",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Hãy điền từ thích hợp vào chỗ trống để hoàn thành phát biểu sau đây: \" _______________ xảy ra khi ai đó sử dụng các từ hoặc hình ảnh có hại trên mạng để đe dọa, làm tổn thương, xấu hổ hoặc cố tình gây ra ảnh hưởng tiêu cực đến người khác.\"",
    options: [
      { key: "A", text: "Tweeting" },
      { key: "B", text: "Policing" },
      { key: "C", text: "Challenging" },
      { key: "D", text: "Cyberbullying" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 19,
    type: "yes_no",
    text: "Rác thải điện tử (E-waste) là các thiết bị điện tử đã qua sử dụng bị vứt bỏ, được quyên tặng hoặc đưa cho người tái chế. Với mỗi phát biểu về rác thải điện tử, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Hơn 60% rác thải điện tử được tái chế", correct: "False" },
      { text: "Rác thải điện tử là loại chất thải phát triển chậm nhất trên toàn thế giới", correct: "False" },
      { text: "Rác thải điện tử chứa các kim loại quý như vàng và bạc có thể được phục hồi và tái sử dụng", correct: "True" },
      { text: "Rác thải điện tử chứa các kim loại độc hại như chì và thủy ngân là nguyên nhân gây bệnh cho con người nếu chúng ngấm vào nguồn nước ngầm", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Hãy chọn từ thích hợp điền vào chỗ trống để hoàn thành phát biểu sau đây: \"Người dùng nên cố gắng hết sức để giữ bí mật thông tin của họ và thông tin của cấp trên của họ. ________________ không nên được viết ra và để lại bất cứ nơi nào mà người khác có thể tình cờ nhìn thấy chúng.\"",
    
    options: [
      { key: "A", text: "Phone numbers" },
      { key: "B", text: "Passwords" },
      { key: "C", text: "Work hours" },
      { key: "D", text: "Email addresses" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot2-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Nếu ai đó chọn chia sẻ thông tin tài khoản của họ với một người bạn thân, người bạn đó nên làm gì với thông tin đó?",
    options: [
      { key: "A", text: "Mạo danh bạn bè như một trò đùa" },
      { key: "B", text: "Đánh cắp và chia sẻ thông tin nhận dạng cá nhân" },
      { key: "C", text: "Giữ thông tin an toàn" },
      { key: "D", text: "Sử dụng thông tin để mua hàng" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 22,
    type: "yes_no",
    text: "Bạn phải cập nhật kiến thức về quyền công dân kỹ thuật số của mình. Với mỗi phát biểu sau đây, hãy chọn Có nếu bạn cần phải thường xuyên xem lại kiến thức. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Luật về bản quyền", correct: "True" },
      { text: "Các quy tắc ứng xử (Etiquette) trên môi trường kỹ thuật số", correct: "True" },
      { text: "Cài đặt quyền riêng tư trên mạng truyền thông xã hội", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Bạn lên kế hoạch tìm kiếm một công việc trong ngành công nghệ thông tin. Bạn cần cập nhật kiến thức về các công nghệ kỹ thuật số mới nhất. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Làm mới kiến thức của bạn về công nghệ kỹ thuật số bằng cách tham gia một lớp học mới ba năm một lần" },
      { key: "B", text: "Hàng tháng, bạn cần viết một bài đăng trên Blog về công nghệ mới mà bạn quan tâm" },
      { key: "C", text: "Tình nguyện tạo bản tin hàng tháng cho một trường học địa phương" },
      { key: "D", text: "Đăng ký và đọc thông báo từ các trang web công nghệ uy tín" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Một trong những cách tốt nhất để giữ bí mật thông tin tài khoản và mật khẩu là gì?",
    options: [
      { key: "A", text: "Trả tiền cho một người bạn để giữ thông tin an toàn" },
      { key: "B", text: "Sử dụng miếng dán bảo vệ màn hình" },
      { key: "C", text: "Chia sẻ thông tin với gia đình và bạn bè" },
      { key: "D", text: "Tránh chia sẻ thông tin với người khác" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Người dùng có thể thực hiện một số phương pháp công nghệ lành mạnh nào liên quan đến môi trường? (Chọn 3)",
    options: [
      { key: "A", text: "Vứt bỏ các thiết bị cũ" },
      { key: "B", text: "Tái chế thiết bị cũ" },
      { key: "C", text: "Hãy thử thanh toán không cần giấy tờ" },
      { key: "D", text: "Sử dụng các ứng dụng có thể giúp theo dõi mức tiêu thụ nhiên liệu và nước" },
      { key: "E", text: "In tất cả các tài liệu mong muốn" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot2-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 26,
    type: "yes_no",
    text: "Bạn làm việc cho một công ty thiết kế kiến trúc vào ban ngày và tham gia lớp học thiết kế tại trường cao đẳng cộng đồng vào buổi tối. Bạn có các tài khoản email được cung cấp bởi công ty và trường học. Bạn sử dụng tài khoản Gmail để nhận và gửi email cho các việc cá nhân. Bạn cần gửi một email có chứa các thông tin riêng tư. Bạn không muốn công ty hay trường học biết đến email này. Với mỗi phát biểu sau đây, hãy chọn Có nếu công ty hoặc nhà trường sẽ biết nội dung email. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Gửi email từ một chiếc điện thoại thông minh sử dụng tài khoản email của công ty cấp", correct: "True" },
      { text: "Gửi email từ một máy tính tại nơi làm việc sử dụng tài khoản email của công ty cấp", correct: "True" },
      { text: "Gửi email từ một máy tính cá nhân sử dụng tài khoản email của trường", correct: "True" },
      { text: "Gửi email từ một máy tính của trường sử dụng tài khoản email cá nhân", correct: "False" }
    ]
  },
  {
    id: "lv3-ot2-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Bạn là trợ lý huấn luyện của một giải bóng đá dành cho người lớn. Bạn thu thập thông tin đăng kí của mỗi cầu thủ. Bạn quyết định tạo một danh sách liên hệ của đội. Thông tin nào sau đây của cầu thủ mà bạn Không được chia sẻ khi chưa có sự đồng ý của cầu thủ?",
    options: [
      { key: "A", text: "Tên cầu thủ và vị trí của cầu thủ trong đội" },
      { key: "B", text: "Thành phố mà cầu thủ đang cư trú" },
      { key: "C", text: "Các chứng dị ứng của cầu thủ" },
      { key: "D", text: "Họ và tên của cầu thủ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot2-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Nếu một thách thức Internet gây ra rủi ro về sức khỏe và liên quan đến hoạt động bất hợp pháp, thì điều đó nên được báo cáo cho ai? (Chọn 2)",
    options: [
      { key: "A", text: "Ông bà" },
      { key: "B", text: "Nền tảng truyền thông xã hội của bài viết" },
      { key: "C", text: "Cảnh sát" },
      { key: "D", text: "Một cuộc trò chuyện nhóm" },
      { key: "E", text: "Một người bạn" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Người dùng kỹ thuật số nên có kiến thức hiện tại về điều gì? (Chọn 2)",
    options: [
      { key: "A", text: "Dữ liệu bị xâm nhập" },
      { key: "B", text: "Hố sâu Internet" },
      { key: "C", text: "Lịch sử máy tính ban đầu" },
      { key: "D", text: "Công nghệ mới nhất" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot2-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Hành động nào thể hiện rõ nhất sự hiểu biết về các nguyên tắc sở hữu trí tuệ khi tái sử dụng tác phẩm của người khác?",
    options: [
      { key: "A", text: "Cung cấp ghi nhận tác giả sau khi tuân thủ các nguyên tắc sử dụng hợp lý" },
      { key: "B", text: "Ghi rõ nguồn gốc trong phần tài liệu tham khảo thay vì sử dụng trích dẫn trực tiếp trong văn bản" },
      { key: "C", text: "Sử dụng một phần nhỏ tác phẩm với giả định rằng nó thuộc phạm vi sử dụng hợp lý" },
      { key: "D", text: "Đảm bảo bạn sửa đổi tác phẩm gốc một chút và sau đó trình bày nó như tác phẩm của riêng bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 31,
    type: "yes_no",
    text: "Bạn làm việc cho một công ty có chính sách bảo mật nghiêm ngặt. Một đồng nghiệp chia sẻ mật khẩu của họ với bạn. Với mỗi câu, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Nếu bạn sử dụng mật khẩu của người khác, công ty của bạn có thể hạn chế quyền truy cập của bạn vào mạng công ty trong tương lai", correct: "True" },
      { text: "Sử dụng mật khẩu của đồng nghiệp để đăng nhập vào mạng công ty vì họ đi làm muộn là hành vi gian lận", correct: "True" },
      { text: "Nếu nhiều người biết mật khẩu của đồng nghiệp và xảy ra vi phạm bảo mật, tất cả đều có thể phải chịu trách nhiệm", correct: "True" }
    ]
  },
  {
    id: "lv3-ot2-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Người dùng nên tìm kiếm những phẩm chất nào trong kết quả tìm kiếm trực tuyến của họ? (Chọn 2)",
    options: [
      { key: "A", text: "Thiên kiến (Bias)" },
      { key: "B", text: "Hiện hành (Currency)" },
      { key: "C", text: "Quan trọng (Importance)" },
      { key: "D", text: "Không liên quan (Irrelevance)" },
      { key: "E", text: "Tính khách quan (Objectivity)" }
    ],
    correctKeys: ["B", "E"]
  },
  {
    id: "lv3-ot2-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Kịch bản nào sau đây là được phép sử dụng một bộ phim thương mại? (Lưu ý: Bạn không sở hữu các quyền đối với bộ phim)",
    options: [
      { key: "A", text: "Bạn sử dụng ba khung hình tĩnh từ bộ phim đó vào một bài đánh giá mà bạn đăng trực tuyến. Trang web mà bạn đăng bài đánh giá sẽ tạo ra doanh thu quảng cáo cho bạn" },
      { key: "B", text: "Bạn tạo ra một bản sao của bộ phim và đưa nó cho một người bạn. Người bạn đó đồng ý sẽ xóa bản sao sau khi xem phim" },
      { key: "C", text: "Bạn đăng phim lên trang Web của mình và cho phép mọi người trả tiền cho bạn mỗi lần họ xem phim" },
      { key: "D", text: "Bạn chiếu phim bên cạnh nhà mình và mời các hàng xóm xem phim miễn phí cùng với bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Có thể sử dụng toán tử tìm kiếm nào để xem kết quả chứa nhiều từ khóa?",
    options: [
      { key: "A", text: "BUT" },
      { key: "B", text: "EXCERT" },
      { key: "C", text: "OR" },
      { key: "D", text: "AND" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Người dùng có thể tin tưởng vào tiêu đề URL nào với thông tin thẻ tín dụng của họ?",
    options: [
      { key: "A", text: "https://" },
      { key: "B", text: ".com" },
      { key: "C", text: "www." },
      { key: "D", text: "http://" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot2-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 36,
    type: "matching",
    text: "Bạn phải thực hiện tìm kiếm nhiều thông tin. Nối từng loại tìm kiếm mà bạn cần sử dụng trong danh sách ở cột bên phải tương ứng với câu cần tìm kiếm ở cột bên trái.",
    pairs: [
      { left: "Giao dịch", right: "Các tùy chọn bên thứ ba khi mua phần mềm" },
      { left: "Điều hướng", right: "Một trang cụ thể" },
      { left: "Thông tin", right: "Số liệu thống kê dân số" }
    ]
  },
  {
    id: "lv3-ot2-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Câu chuyện về tài liệu hướng dẫn ôn tập cho kì thi đại học xuất hiện trên nguồn cung cấp tin tức (News Feed) trên mạng truyền thông xã hội của bạn. Câu chuyện chứa nội dung sau đây: Một nghiên cứu gần đây được thực hiện trên 1000 sinh viên cho thấy rằng sinh viên đã cải thiện 25% điểm thi của mình khi sử dụng tài liệu hướng dẫn ôn tập này. Một giáo sư đại học nổi tiếng tham gia nghiên cứu đã phát biểu rằng: “Nếu sinh viên không sử dụng tài liệu hướng dẫn ôn tập này, họ có thể không đạt được điểm số cần có để được nhận vào trường cao đẳng hoặc đại học\". Bạn thấy rằng nội dung của câu chuyện trên có chứa hai ngụy biện Logic phổ biến và câu trên có thể không chính xác hoặc đã thiên vị. Câu chuyện chứa hai ngụy biện Logic nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Ngụy biện vin vào truyền thống (Appeal to Tradition), bỏ qua những vấn đề trong quá khứ và cho rằng mọi thứ đã xảy ra trong quá khứ đều tốt đẹp hơn hiện tại" },
      { key: "B", text: "Ngụy biện lợi dụng người nổi tiếng (Appeal to Authority), dựa vào uy tín của một chuyên gia có thể được nêu tên hoặc giấu tên, để làm cơ sở cho lập luận" },
      { key: "C", text: "Ngụy biện song đề sai (False Dilemma), hạn chế các lựa chọn có thể có để tránh việc cân nhắc một lựa chọn khác và khái quát vội vàng" },
      { key: "D", text: "Ngụy biện tấn công cá nhân (Ad hominem), tập trung công kích cá nhân chứ không tấn công vào vấn đề" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot2-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Người dùng nên tìm kiếm điều gì để xác định độ tin cậy của tác giả? (Chọn 3)",
    options: [
      { key: "A", text: "Các bình luận trên mạng xã hội thảo luận về dữ liệu của tác giả" },
      { key: "B", text: "Các bài viết khác cùng chủ đề" },
      { key: "C", text: "Trình độ học vấn của tác giả" },
      { key: "D", text: "Thông tin về cuộc sống gia đình của tác giả" },
      { key: "E", text: "Kinh nghiệm sống của tác giả" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot2-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Bộ lọc tìm kiếm nào sẽ cung cấp cho người dùng kết quả về các mặt hàng họ có thể mua?",
    options: [
      { key: "A", text: "Videos" },
      { key: "B", text: "Maps" },
      { key: "C", text: "Images" },
      { key: "D", text: "Shopping" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot2-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT2",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Lựa chọn nào đóng vai trò tốt nhất trong việc định hình quan điểm của một người nào đó? (Chọn 3)",
    options: [
      { key: "A", text: "Đội thể thao yêu thích" },
      { key: "B", text: "Tuổi tác" },
      { key: "C", text: "Trình độ học vấn" },
      { key: "D", text: "Địa vị xã hội" },
      { key: "E", text: "Thực phẩm yêu thích" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  
  // Dữ liệu câu hỏi Level 3 — LV3_OT3 (id: "lv3-ot3-01" -> "lv3-ot3-40", language: "vi", levelId: "level-3", subsetId: "OT3")

  {
    id: "lv3-ot3-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Biểu tượng nào mà một số trình duyệt Web hiển thị ở bên trái trường địa chỉ web để cho biết rằng một trang web an toàn?",
    options: [
      { key: "A", text: "Key" },
      { key: "B", text: "Lock" },
      { key: "C", text: "Lightbulb" },
      { key: "D", text: "Bell" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Khi tạo một tờ rơi quảng cáo doanh nghiệp, Natasha đã tìm thấy hình ảnh này trên creativecommons.org. Tại sao cô ấy không được phép sử dụng hình ảnh cho dự án của mình?",
    image: "/images/lv3-ot3-2.png",
    options: [
      { key: "A", text: "Hình ảnh liệt kê điều kiện ShareAlike" },
      { key: "B", text: "Hình ảnh liệt kê điều kiện Phi thương mại (NonCommercial)" },
      { key: "C", text: "Hình ảnh không liệt kê điều kiện Creative Commons" },
      { key: "D", text: "Hình ảnh yêu cầu Attribution" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là lí do mà một tác giả có thể xuất bản thông tin mang tính thiên vị? (Chọn 2)",
    options: [
      { key: "A", text: "Họ thích làm sai lệch sự thật" },
      { key: "B", text: "Họ là những kẻ nói dối" },
      { key: "C", text: "Họ có thể nhận được các quyền lợi về tiền bạc hoặc địa vị" },
      { key: "D", text: "Thông tin phù hợp nhất với niềm tin của họ" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Khi tìm kiếm thông tin đáng tin cậy và chính xác trên mạng, người dùng nên cẩn trọng với những điều nào sau đây? (Chọn 2)",
    options: [
      { key: "A", text: "Các bài đăng trên mạng xã hội không trích dẫn nguồn của chúng" },
      { key: "B", text: "Những trang web có chú thích nguồn của thông tin" },
      { key: "C", text: "Bài báo khoa học có thông tin rõ ràng về tác giả và lý lịch của họ" },
      { key: "D", text: "Các bài báo trên web đã được đánh giá bởi các học giả đáng tin cậy" },
      { key: "E", text: "Ý kiến của bạn bè và thành viên gia đình được trình bày dưới dạng cơ sở lập luận" }
    ],
    correctKeys: ["A", "E"]
  },
  {
    id: "lv3-ot3-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Lý do nào sau đây có nhiều khả năng nhất khiến một số miền cấp cao nhất .edu hiển thị các thông tin sai lệch?",
    options: [
      { key: "A", text: "Các nhà giáo dục của họ không đáng tin cậy" },
      { key: "B", text: "Họ muốn thông tin sai lệch cho quần chúng" },
      { key: "C", text: "Trường hướng tới mục tiêu tối đa hóa lợi nhuận cho các cổ đông" },
      { key: "D", text: "Họ thích xuyên tạc về sinh viên của họ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được sử dụng để bảo vệ một sáng chế không bị sao chép?",
    options: [
      { key: "A", text: "Cloud Storage" },
      { key: "B", text: "Patent" },
      { key: "C", text: "Copyright" },
      { key: "D", text: "Trademark" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là một ví dụ về tài sản cá nhân?",
    options: [
      { key: "A", text: "Một blog được viết cho một doanh nghiệp" },
      { key: "B", text: "Một tài liệu kỹ thuật được viết trên thiết bị của công ty" },
      { key: "C", text: "Hình ảnh từ một chuyến đi đường" },
      { key: "D", text: "Một video được quay bằng camera của công ty" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Tài nguyên nào tốt nhất để một người sử dụng khi viết báo cáo về các hành tinh?",
    options: [
      { key: "A", text: "Một bài đăng trên mạng xã hội" },
      { key: "B", text: "Một tạp chí khoa học" },
      { key: "C", text: "Một trang blog" },
      { key: "D", text: "Một tiểu thuyết hư cấu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Trích dẫn (Citation) trang web thường bao gồm những gì? (Chọn 3)",
    options: [
      { key: "A", text: "Publisher" },
      { key: "B", text: "Publication Date" },
      { key: "C", text: "Website Name" },
      { key: "D", text: "Book Title" },
      { key: "E", text: "URL" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot3-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Loại bản phát hành nào cho phép người dùng tận dụng hình ảnh của một cá nhân?",
    options: [
      { key: "A", text: "Location Release" },
      { key: "B", text: "Model Release" },
      { key: "C", text: "Marketing Release" },
      { key: "D", text: "Media Release" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Các chủ doanh nghiệp nên cân nhắc làm gì để bảo vệ tài sản công ty của mình tốt nhất? (Chọn 2)",
    options: [
      { key: "A", text: "Bằng kinh doanh" },
      { key: "B", text: "Đăng ký tên doanh nghiệp, tên miền và sản phẩm của họ" },
      { key: "C", text: "Một biểu mẫu không tiết lộ cho nhân viên và đối tác ký" },
      { key: "D", text: "Một luật sư gian xảo" },
      { key: "E", text: "Hiểu biết CPA" }
    ],
    correctKeys: ["B", "C"]
  },
  {
    id: "lv3-ot3-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Điều kiện nào của Creative Commons cho phép sao chép, phân phối, hiển thị hoặc trình diễn bản gốc của tác phẩm nhưng không thể thực hiện sửa đổi nếu không có sự cho phép của chủ sở hữu?",
    options: [
      { key: "A", text: "NoDerivatives" },
      { key: "B", text: "Attribution" },
      { key: "C", text: "NonCommercial" },
      { key: "D", text: "ShareAlike" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Để tránh bị đồng sở hữu tài sản trí tuệ, người dùng phải làm gì?",
    options: [
      { key: "A", text: "Xác định chỉ một người là chủ sở hữu và lập giấy tờ hợp pháp với luật sư" },
      { key: "B", text: "Thuê một chuyên gia CNTT để bảo vệ thông tin tài sản" },
      { key: "C", text: "Mã hóa dữ liệu để một chủ sở hữu chung mất quyền truy cập" },
      { key: "D", text: "Đặt mật khẩu mạnh cho tất cả các máy tính liên quan đến lưu trữ nội dung" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Bạn đang tìm kiếm trên Internet các dữ kiện và thông tin để sử dụng cho một dự án nghiên cứu, nhưng kết quả không mang lại cho bạn câu trả lời như mong đợi. Bạn nên thực hiện hành động nào?",
    options: [
      { key: "A", text: "Diễn đạt lại thuật ngữ tìm kiếm của bạn cho cụ thể hơn" },
      { key: "B", text: "Xóa bộ nhớ đệm của trình duyệt và tìm kiếm lại" },
      { key: "C", text: "Tải lại trang và tìm kiếm lại" },
      { key: "D", text: "Sử dụng ít từ hơn trong từ khóa tìm kiếm của bạn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 15,
    type: "yes_no",
    text: "Bạn đang tìm kiếm thông tin về quả táo trên Internet. Đối với mỗi chủ đề nghiên cứu, hãy chọn Có nếu tìm kiếm Boolean sẽ giúp xác định kết quả có liên quan nhanh hơn hoặc Không nếu tìm kiếm Boolean không giúp xác định kết quả có liên quan nhanh hơn.",
    statements: [
      { text: "Các loại táo", correct: "False" },
      { text: "Lịch sử của ngành nông nghiệp trồng táo", correct: "False" },
      { text: "Công thức làm bánh táo hoặc bánh ngọt", correct: "True" },
      { text: "Táo Macintosh, nhưng không phải máy tính Macintosh", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 16,
    type: "yes_no",
    text: "Đối với mỗi câu, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Các trang web sẽ đáng tin cậy hơn nếu có đăng trích dẫn nguồn cho nội dung", correct: "True" },
      { text: "Bạn biết một nguồn đáng tin cậy khi địa chỉ trang web kết thúc bằng tên miền đáng tin cậy", correct: "False" },
      { text: "Tham khảo nhiều nguồn là một cách tốt để xác định độ chính xác của một trang web", correct: "True" },
      { text: "Công cụ tìm kiếm phân biệt giữa các trang web tốt và xấu; kết quả đầu tiên thường đáng tin cậy nhất", correct: "False" }
    ]
  },
  {
    id: "lv3-ot3-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 17,
    type: "matching",
    text: "Bạn đang soạn một sơ đồ để đi kèm với một tập hợp các hướng dẫn. Tham khảo hình ảnh bên dưới và hoàn thành các câu bằng cách kéo từng khối hình từ bên phải sang chức năng của nó bên trái.",
    pairs: [
      { left: "Hình bình hành", right: "Được sử dụng để biểu diễn Đầu vào (Input) hoặc Đầu ra (Output)",leftImage: "/images/lv3-ot3-data.png" },
      { left: "Hình chữ nhật bo tròn", right: "Đánh dấu phần đầu và phần cuối của một sơ đồ",leftImage: "/images/lv3-ot3-end.png" },
      { left: "Hình chữ nhật", right: "Các quy trình trong một sơ đồ",leftImage: "/images/lv3-ot3-process.png" },
      { left: "Hình thoi", right: "Một quyết định (Decision) như \"Có\" so với \"Không\" hoặc \"Đúng\" so với \"Sai\"",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Người dùng có thể tìm thấy các tùy chọn định dạng và in trên trang nào trong hộp thoại Word Options?",
    options: [
      { key: "A", text: "Display" },
      { key: "B", text: "Language" },
      { key: "C", text: "General" },
      { key: "D", text: "Proofing" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Trên thẻ Home trong Word, nhóm nào cho phép người dùng đặt giãn cách dòng mặc định?",
    options: [
      { key: "A", text: "Styles" },
      { key: "B", text: "Font" },
      { key: "C", text: "Paragraph" },
      { key: "D", text: "Layout" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Phần mềm bổ trợ nào sau đây cho phép người dùng thực hiện các chỉnh sửa và thay đổi nâng cao với hình ảnh?",
    options: [
      { key: "A", text: "Photoshop" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Grammarly" },
      { key: "D", text: "Screencast" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Phần mềm tiện ích bổ sung nào sau đây có lợi cho người dùng gặp khó khăn với việc đọc hoặc bị suy giảm thị lực?",
    options: [
      { key: "A", text: "PowerPoint" },
      { key: "B", text: "Text-to-speech" },
      { key: "C", text: "Photoshop" },
      { key: "D", text: "Audacity" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Bạn là trưởng nhóm thiết kế kỹ thuật số. Nhóm của bạn đang sáng tác một áp phích cho sự kiện gây quỹ tại địa phương. Bạn gửi bản dự thảo của áp phích cho khách hàng. Khách hàng muốn có một số thay đổi mà bạn và các thành viên trong nhóm tin rằng sẽ làm cho áp phích kém hấp dẫn và kém hiệu quả hơn. Bạn cần giao tiếp hiệu quả với khách hàng về những thay đổi trong thiết kế. Bạn nên thực hiện ba hành động nào? (Chọn 3)",
    options: [
      { key: "A", text: "Yêu cầu khách hàng giải thích lý do thay đổi và tác động của các thay đổi này đối với áp phích" },
      { key: "B", text: "Hướng cuộc thảo luận tập trung vào các lựa chọn thiết kế, thay vì phản ứng theo cảm xúc của bạn đối với những thay đổi của khách hàng" },
      { key: "C", text: "Nói chuyện với khách hàng rằng ý tưởng của họ không được hoan nghênh" },
      { key: "D", text: "Nhắc nhở khách hàng rằng nhóm của bạn có kiến thức và kinh nghiệm để thiết kế nên một áp phích hoàn thiện hiệu quả" },
      { key: "E", text: "Tạo mẫu áp phích theo những thay đổi của khách hàng và gửi cho họ" },
      { key: "F", text: "Nói với khách hàng rằng bạn không muốn thực hiện các thay đổi đó" }
    ],
    correctKeys: ["A", "B", "E"]
  },
  {
    id: "lv3-ot3-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Bạn đang chuẩn bị một bài thuyết trình về quá trình tăng dân số ở thành phố của bạn qua nhiều năm. Bạn cần thể hiện sự gia tăng dân số theo thời gian một cách hiệu quả. Tùy chọn nào sau đây là hình thức trình bày trực quan hiệu quả nhất? (Chọn 2)",
    options: [
      { key: "A", text: "Biểu đồ đường" },
      { key: "B", text: "Sơ đồ" },
      { key: "C", text: "Biểu đồ tròn" },
      { key: "D", text: "Biểu đồ thanh" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot3-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Bạn đang sử dụng một chương trình mới lần đầu tiên. Bạn cần lưu lại công việc của mình. Dựa trên những tiêu chuẩn của phần mềm, bạn nên tìm tính năng Save trên menu nào sau đây?",
    options: [
      { key: "A", text: "Help File" },
      { key: "B", text: "Share" },
      { key: "C", text: "View" },
      { key: "D", text: "Edit" },
      { key: "E", text: "File" }
    ],
    correctKeys: ["E"]
  },
  {
    id: "lv3-ot3-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Khi nói đến khả năng tiếp cận cho người dùng khiếm thị, tùy chọn nào sau đây cần được xem xét? (Chọn 3)",
    options: [
      { key: "A", text: "Sử dụng phông chữ hoặc biểu đồ có kết cấu rất khó đọc" },
      { key: "B", text: "Nền trắng truyền thống với văn bản đen hoặc nền đen với văn bản trắng thường dễ đọc nhất" },
      { key: "C", text: "Màu sắc tương phản cao và thấp có thể khó đọc" },
      { key: "D", text: "Văn bản lớn dễ đọc nhất" },
      { key: "E", text: "Màu neon sáng dễ đọc hơn" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot3-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Bạn cần thuyết trình một loạt hình ảnh và nội dung viết tay trong lớp lịch sử. Bạn nên sử dụng ứng dụng nào sau đây?",
    options: [
      { key: "A", text: "Quicken" },
      { key: "B", text: "Microsoft Excel" },
      { key: "C", text: "Audacity" },
      { key: "D", text: "Google Slides" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Tên quy trình của máy tính để chuyển đổi hình ảnh hoặc cảnh quay thành dạng cuối cùng của nó là gì?",
    options: [
      { key: "A", text: "Initializing" },
      { key: "B", text: "Rendering" },
      { key: "C", text: "Rasterizing" },
      { key: "D", text: "Computing" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Bạn đang sử dụng ứng dụng Microsoft Word trên máy tính sử dụng hệ điều hành Windows 10 để viết bài về công ty. Tên công ty, ABusiness, bắt đầu với hai chữ cái in hoa. Mỗi khi bạn gõ tên công ty, phần mềm sẽ sửa các chữ in hoa. Bạn có thể thay đổi tuỳ chọn chỉnh sửa này ở đâu?",
    options: [
      { key: "A", text: "Trong các tuỳ chọn hệ điều hành của máy tính" },
      { key: "B", text: "Trong cài đặt Grammar & Refinements" },
      { key: "C", text: "Trong AutoCorrect Options" },
      { key: "D", text: "Trong Language Preference của Office" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Loại biểu đồ hoặc đồ thị nào được sử dụng để quan sát sự tương quan và phân bố của dữ liệu?",
    options: [
      { key: "A", text: "Table Chart" },
      { key: "B", text: "Line Graph" },
      { key: "C", text: "Scatter Plot Graph" },
      { key: "D", text: "Pie Chart" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot3-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 30,
    type: "matching",
    text: "Bạn cần chọn một dự án để nói lên cách hiểu của mình về một cuốn tiểu thuyết mà bạn đọc cho lớp tiếng Anh. Nối từng ứng dụng với tác vụ thích hợp.",
    pairs: [
      { left: "Adobe Photoshop", right: "Thiết kế một tấm áp phích cho cuốn tiểu thuyết" },
      { left: "Grammarly", right: "Tìm và sửa lỗi bài luận về cuốn tiểu thuyết" },
      { left: "Audacity", right: "Thu âm một bản Podcast đánh giá cuốn tiểu thuyết" },
      { left: "Microsoft Teams", right: "Gặp bạn cùng lớp trên mạng để thảo luận về cuốn tiểu thuyết" }
    ]
  },
  {
    id: "lv3-ot3-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Kích thước phông chữ nào được sử dụng phổ biến nhất cho các tiêu đề?",
    options: [
      { key: "A", text: "18-28 pts" },
      { key: "B", text: "8-12 pts" },
      { key: "C", text: "30-50 pts" },
      { key: "D", text: "10-14 pts" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot3-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 32,
    type: "matching",
    text: "Bạn đang tạo một lưu đồ. Hãy nối từng mô tả kí hiệu với kí hiệu tương ứng.",
    pairs: [
      { left: "Hình bình hành", right: "Dữ liệu: Có thể trình bày bất kì loại dữ liệu nào trong một lưu đồ",leftImage: "/images/lv3-ot3-data.png" },
      { left: "Hình chữ nhật bo tròn", right: "Điểm cuối: Thể hiện điểm bắt đầu hoặc kết thúc quy trình",leftImage: "/images/lv3-ot3-end.png" },
      { left: "Hình chữ D (Delay)", right: "Độ trễ: Thể hiện độ trễ trong quy trình",leftImage: "/images/lv3-ot3-delay.png" },
      { left: "Hình thoi", right: "Quyết định: Thể hiện điểm quyết định giữa hai hoặc nhiều đường trong bảng",leftImage: "/images/lv3-ot3-decision.png" }
    ]
  },
  {
    id: "lv3-ot3-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Phiên bản phần mềm nào cho phép người dùng truy cập một ứng dụng qua Internet?",
    options: [
      { key: "A", text: "Diagnostic" },
      { key: "B", text: "Online" },
      { key: "C", text: "Local" },
      { key: "D", text: "Wi-Fi" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot3-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Bạn được giao nhiệm vụ thiết kế một trang web nhằm đạt được các mục tiêu sau đây: • Giúp sinh viên dễ dàng điền thời gian xin nghỉ học. • Cho phép sinh viên nếu lí do vắng mặt. • Hỗ trợ truy cập trang web cho sinh viên có kết nối Internet chậm. • Bạn cần phải hoàn thành trang web này trong hai tuần nữa. Hai tiêu chí trang web nào ràng buộc về thiết kế? (Chọn 2)",
    options: [
      { key: "A", text: "Trang web cần hoạt động tốt với kết nối Internet chậm" },
      { key: "B", text: "Trang web cần đưa ra phương pháp để sinh viên chỉ ra lí do vắng mặt" },
      { key: "C", text: "Bạn cần phải hoàn thành trang web này trong hai tuần nữa" },
      { key: "D", text: "Trang web phải dễ sử dụng" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot3-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 35,
    type: "yes_no",
    text: "Bạn đang thêm văn bản thay thế (Alt Text) vào hình ảnh trên trang web của mình. Với mỗi loại thông tin sau đây, hãy chọn Có nếu thấy cần thêm thông tin đó vào văn bản thay thế hoặc Không nếu không cần.",
    statements: [
      { text: "Bản quyền hình ảnh", correct: "False" },
      { text: "Mô tả ngắn về hình ảnh", correct: "True" },
      { text: "Bối cảnh và chỉ tiết liên quan đến mục đích của hình ảnh", correct: "True" }
    ]
  },
  {
    id: "lv3-ot3-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Nếu một người dùng có nhiều dữ liệu để hiển thị thì ứng dụng nào là phù hợp nhất để họ sử dụng? (Chọn 2)",
    options: [
      { key: "A", text: "Excel" },
      { key: "B", text: "Teams" },
      { key: "C", text: "Access" },
      { key: "D", text: "Google Docs" },
      { key: "E", text: "PowerPoint" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot3-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây được biết đến với việc sử dụng phông chữ Serif? (Chọn 2)",
    options: [
      { key: "A", text: "Phương tiện truyền thông xã hội (Social Media)" },
      { key: "B", text: "Báo (Newspaper)" },
      { key: "C", text: "Đề mục và tiêu đề (Heading and Title)" },
      { key: "D", text: "Sách (Book)" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot3-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Bạn thiết kế một trang web cho trường học để theo dõi sự tham gia của sinh viên vào các câu lạc bộ. Bạn tổ chức một buổi kiểm thử khả năng sử dụng để tìm hiểu xem sinh viên sử dụng trang web thành thạo đến đâu. Bạn nên thực hiện hai hành động nào để đảm bảo nhận được dữ liệu kiểm thử chất lượng? (Chọn 2)",
    options: [
      { key: "A", text: "Hướng dẫn sinh viên cách sử dụng trang web" },
      { key: "B", text: "Cho sinh viên biết lý do nhà trường yêu cầu bạn tạo trang web" },
      { key: "C", text: "Lắng nghe sinh viên và ghi lại bất kỳ câu hỏi nào của họ về cách sử dụng trang web" },
      { key: "D", text: "Theo dõi các sinh viên sử dụng trang web và lưu ý xem họ gặp vấn đề gì không" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot3-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Đối tượng nào sau đây chủ yếu sử dụng văn bản thay thế (Alternative Text)?",
    options: [
      { key: "A", text: "Người khiếm thính" },
      { key: "B", text: "Những người có trở ngại về lời nói" },
      { key: "C", text: "Những người không biết đọc" },
      { key: "D", text: "Người khiếm thị" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot3-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT3",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Sử dụng _____________ có thể giúp những người bị mù màu phân biệt giữa các thành phần biểu đồ khác nhau.",
    options: [
      { key: "A", text: "Bright Colors" },
      { key: "B", text: "Textures" },
      { key: "C", text: "Small Text" },
      { key: "D", text: "Numbers" }
    ],
    correctKeys: ["B"]
  },

  // Dữ liệu câu hỏi Level 3 — LV3_OT4 (id: "lv3-ot4-01" -> "lv3-ot4-40", language: "vi", levelId: "level-3", subsetId: "OT3")

  {
    id: "lv3-ot4-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây giúp chỉnh sửa video trên iPhone? (Chọn 3)",
    options: [
      { key: "A", text: "Thêm bộ lọc (Adding Filters)" },
      { key: "B", text: "Viền (Edging)" },
      { key: "C", text: "Điều chỉnh độ sáng (Adjusting Brightness)" },
      { key: "D", text: "Cắt (Trimming)" },
      { key: "E", text: "Điêu khắc (Sculpting)" }
    ],
    correctKeys: ["A", "C", "D"]
  },
  {
    id: "lv3-ot4-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Câu hỏi nào tốt nhất để một người đặt ra khi xác định mục đích của dự án của họ?",
    options: [
      { key: "A", text: "Bạn muốn người khác biết hoặc đạt được điều gì từ thông tin bạn chia sẻ?" },
      { key: "B", text: "Các số liệu và thông tin nhân khẩu học (Demographics) của khán giả như thế nào?" },
      { key: "C", text: "Bạn nên sử dụng cài đặt trước nào?" },
      { key: "D", text: "Khách hàng phải trả bao nhiêu cho dự án?" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 3,
    type: "matching",
    text: "Bạn cần tạo nội dung cho một trang web. Bạn cần tuân thủ các tiêu chuẩn về khả năng tiếp cận. Hoàn thành các câu dưới đây bằng cách lựa chọn tùy chọn đúng từ mỗi danh sách thả xuống.",
    pairs: [
      { left: "Kiểu phông chữ ưa chuộng là ________", right: "Sans-serif" },
      { left: "Bạn cần duy trì ____________ giữa màu chữ và màu nền", right: "độ tương phản cao" },
      { left: "Kích thước phông chữ được khuyến nghị tối thiểu cho văn bản nội dung của trang web là __________________", right: "12 point/16 pixel" }
    ]
  },
  {
    id: "lv3-ot4-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Trong tiết khoa học, bạn cần phân tích các bảng số liệu. Bạn nên sử dụng ứng dụng phần mềm nào sau đây?",
    options: [
      { key: "A", text: "Adobe InDesign" },
      { key: "B", text: "Intuit QuickBooks" },
      { key: "C", text: "Microsoft PowerPoint" },
      { key: "D", text: "Google Sheets" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot4-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 5,
    type: "matching",
    text: "Bạn hãy nối mỗi ứng dụng được liệt kê trong danh sách ở cột bên phải với loại nội dung tương ứng của nó ở cột bên trái.",
    pairs: [
      { left: "Microsoft PowerPoint", right: "Bản trình chiếu trực quan, sinh động tự động chuyển tiếp từ chủ đề này sang chủ đề khác trên máy tính mà không cần bất cứ người nào điều khiển" },
      { left: "Microsoft Word", right: "Bản đề xuất dự án bao gồm nhiều trang với mục lục và các chỉ mục được tạo tự động" },
      { left: "Microsoft Excel", right: "Bạn thực hiện các thao tác trên một tập hợp dữ liệu lớn bằng cách sử dụng các công thức" }
    ]
  },
  {
    id: "lv3-ot4-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Bạn đã chụp bức ảnh sân trước của mình và có một con sóc cáu kỉnh đang ngồi trên bãi cỏ mà bạn muốn loại bỏ. Công cụ nào sau đây có thể giúp tự động loại bỏ con sóc và thay thế nhiều cỏ hơn trong bức ảnh?",
    options: [
      { key: "A", text: "Layer > New Fill Layer" },
      { key: "B", text: "Sử dụng Spot Healing Brush" },
      { key: "C", text: "Sử dụng Magic Wand" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot4-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Bạn đang chuẩn bị một bài thuyết trình về quá trình tăng dân số ở thành phố của bạn qua nhiều năm. Bạn cần trình bày hiệu quả sự gia tăng dân số theo thời gian. Hình thức hiển thị trực quan nào sau đây là hiệu quả nhất? (Chọn 2)",
    options: [
      { key: "A", text: "Biểu đồ dạng bản đồ (Map)" },
      { key: "B", text: "Biểu đồ thanh (Bar Chart)" },
      { key: "C", text: "Biểu đồ tròn (Pie Chart)" },
      { key: "D", text: "Biểu đồ đường (Line Chart)" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot4-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 8,
    type: "matching",
    text: "Nối từng loại phương tiện kỹ thuật số trong danh sách ở cột bên phải tương ứng với mục tiêu giao tiếp kỹ thuật số trong danh sách ở cột bên trái.",
    pairs: [
      { left: "Video", right: "Trình diễn vũ đạo mới cho đội múa của trường" },
      { left: "Mạng xã hội", right: "Công khai xác nhận chất lượng sản phẩm yêu thích của bạn" },
      { left: "Âm thanh", right: "Tạo một khóa học để mọi người có thể nghe trong lúc họ di chuyển" }
    ]
  },
  {
    id: "lv3-ot4-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 9,
    type: "yes_no",
    text: "Bạn đang tạo một trang Web dễ dàng tiếp cận. Bạn cần xác định các tiêu chuẩn thực tiễn tốt nhất giúp người khiếm thị có thể truy cập trang web. Với mỗi hành động thiết kế sau đây, hãy chọn Có nếu đó là một tiêu chuẩn thực tiễn tốt nhất. Ngược lại, hãy chọn Không.",
    statements: [
      { text: "Sử dụng màu sắc tương phản", correct: "True" },
      { text: "Sử dụng họa tiết (Texture) để thể hiện độ tương phản", correct: "True" },
      { text: "Sử dụng màu sắc để truyền tải thông tin", correct: "False" },
      { text: "Sử dụng bảng màu đơn sắc", correct: "True" }
    ]
  },
  {
    id: "lv3-ot4-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây là cách chỉnh sửa video được sử dụng để biến đổi video với mục đích thay đổi ý nghĩa gốc của nội dung? (Chọn 2)",
    options: [
      { key: "A", text: "Ghi công cho những người xuất hiện trong video và người quay phim trong phần cuối của video" },
      { key: "B", text: "Chỉnh sửa bằng cách ghép nhiều phần nhỏ của các video khác nhau lại với nhau" },
      { key: "C", text: "Ở cuối video, hiển thị các siêu liên kết đến các nguồn đáng tin cậy để ủng hộ, tăng thêm độ tin cậy cho thông điệp của video" },
      { key: "D", text: "Hiển thị một đoạn clip tóm tắt của một đoạn video dài hơn" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot4-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 11,
    type: "matching",
    text: "Nối từng loại biểu đồ trong danh sách ở cột bên phải với mục tiêu hiển thị trực quan tương ứng của nó ở cột bên trái.",
    pairs: [
      { left: "Biểu đồ đường (Line Graph)", right: "Hiển thị cách một hoặc nhiều chuỗi dữ liệu (Data series) thay đổi theo thời gian" },
      { left: "Biểu đồ tròn (Pie Chart)", right: "Minh họa các mối quan hệ từng phần (Part to whole relation) đơn giản trong một tập dữ liệu nhỏ" },
      { left: "Biểu đồ phân tán (Scatter Plot Chart)", right: "Cho thấy mối tương quan và sự phân bổ của một lượng lớn dữ liệu" }
    ]
  },
  {
    id: "lv3-ot4-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 12,
    type: "matching",
    text: "Bạn muốn tạo một ứng dụng trò chơi trên điện thoại di động. Thứ tự các bước để tạo một ứng dụng trò chơi là gì? Đặt các hành động theo đúng thứ tự.",
    pairs: [
      { left: "Biến ý tưởng trò chơi của bạn thành một câu chuyện bằng cách trả lời các câu hỏi về nhân vật của bạn", right: "Bước 1" },
      { left: "Lên kế hoạch để trò chơi trở nên hấp dẫn", right: "Bước 2" },
      { left: "Thiết kế tác phẩm nghệ thuật tuyệt đẹp", right: "Bước 3" },
      { left: "Tích hợp chiến lược kiếm tiền", right: "Bước 4" },
      { left: "Chọn nền tảng ngôn ngữ lập trình để viết mã", right: "Bước 5" },
      { left: "Chọn lập trình viên phù hợp", right: "Bước 6" }
    ]
  },
  {
    id: "lv3-ot4-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 13,
    type: "multiple_choice",
    text: "(*) Bạn đang bắt đầu mở một cửa hàng bánh tại nhà. Bạn lên kế hoạch tạo một trang Web để khách hàng có thể đặt các đơn hàng giao tận nơi và các đơn hàng đến cửa hàng để lấy. Lý do nào sau đây mà bạn nên tạo một bản mẫu (Prototype) cho biểu mẫu đặt hàng của mình? (Chọn 2)",
    options: [
      { key: "A", text: "Để kiểm nghiệm xem giải pháp đó có hiệu quả hay không" },
      { key: "B", text: "Để quảng cáo về cửa hàng của mình" },
      { key: "C", text: "Để tìm ra những sai sót trong thiết kế của bạn" },
      { key: "D", text: "Để cho phép khách hàng đặt hàng trước khi bắt đầu ra mắt trang Web" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot4-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Các cá nhân nên làm gì để tạo ra một cộng đồng học tập và hiểu biết an toàn?",
    options: [
      { key: "A", text: "Gửi những thông điệp gây tổn thương cho những người không đồng ý về một chủ đề" },
      { key: "B", text: "Lắng nghe ý kiến của người khác" },
      { key: "C", text: "Chỉ giao tiếp với những người cùng chí hướng" },
      { key: "D", text: "Bỏ qua các ý kiến khác nhau" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot4-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Những cách nào sau đây để một công ty có thể chuyển tiếp thông tin kỹ thuật số đến khách hàng của họ? (Chọn 3)",
    options: [
      { key: "A", text: "Phone Calls" },
      { key: "B", text: "Instant Messaging" },
      { key: "C", text: "Video Conferencing" },
      { key: "D", text: "Emails" },
      { key: "E", text: "Mails" }
    ],
    correctKeys: ["B", "C", "D"]
  },
  {
    id: "lv3-ot4-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Điều nào nên tránh trong giao tiếp chuyên nghiệp? (Chọn 3)",
    options: [
      { key: "A", text: "Sử dụng phần mềm chuyển lời nói thành văn bản" },
      { key: "B", text: "Các từ viết tắt" },
      { key: "C", text: "Đúng chính tả" },
      { key: "D", text: "Đúng ngữ pháp" },
      { key: "E", text: "Biểu tượng cảm xúc" }
    ],
    correctKeys: ["B", "E", "A"]
  },
  {
    id: "lv3-ot4-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Bạn là thành viên của một nhóm sinh viên đang tạo một trang web cho một tổ chức tình nguyện địa phương. Sau cuộc gặp lần gần đây nhất của bạn với khách hàng, khách hàng đã nói với giáo viên của bạn rằng nhóm của bạn cần cải thiện kỹ năng giao tiếp. Tùy chọn nào sau đây là hành động mà bạn có thể thực hiện để cải thiện kỹ năng giao tiếp của mình? (Chọn 2)",
    options: [
      { key: "A", text: "Khi khách hàng đặt câu hỏi, hãy tóm tắt lại câu hỏi trước khi bạn trả lời" },
      { key: "B", text: "Khi nói chuyện với khách hàng, hãy nói với giọng điệu tích cực, tôn trọng" },
      { key: "C", text: "Để một thành viên khác trong nhóm tiếp quản việc giao tiếp trong cuộc họp tiếp theo" },
      { key: "D", text: "Nhắn tin cho khách hàng để xin lỗi vì kỹ năng giao tiếp kém" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-ot4-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Một Resort trong rừng đã được đặt hết phòng cho kì nghỉ mùa thu, nhưng một tuần trước một vụ cháy rừng đã xảy ra trong khu vực, làm hư hại và đóng cửa con đường dẫn đến Resort. Cách nào sau đây là tốt nhất để Resort chuyển tin tức về thiệt hại do hỏa hoạn cho khách hàng?",
    options: [
      { key: "A", text: "Gửi một Email chi tiết" },
      { key: "B", text: "Tổ chức hội nghị truyền hình" },
      { key: "C", text: "Gửi một lá thư" },
      { key: "D", text: "Gửi tin nhắn văn bản ngắn gọn" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào sau đây là ví dụ về phần mềm năng suất? (Chọn 2)",
    options: [
      { key: "A", text: "Microsoft Office" },
      { key: "B", text: "Google Workspace" },
      { key: "C", text: "Apple Store" },
      { key: "D", text: "Google Play" },
      { key: "E", text: "iHome" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "lv3-ot4-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Người dùng nên tự hỏi điều gì về tin nhắn của họ trước khi nó được gửi đi?",
    options: [
      { key: "A", text: "Người nhận có thể hiểu sai thông điệp không?" },
      { key: "B", text: "Tin nhắn có hài hước không?" },
      { key: "C", text: "Người nhận sẽ nhận thấy những từ sai chính tả?" },
      { key: "D", text: "Có bao nhiêu biểu tượng cảm xúc trong tin nhắn?" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 21,
    type: "yes_no",
    text: "Bạn được yêu cầu xử lý những đánh giá không hài lòng và tức giận từ khách hàng trực tuyến. Bạn cần xác định cách tùy chỉnh tin nhắn để gửi đến những khách hàng này. Với mỗi tuỳ chỉnh sau đây, hãy chọn Đúng nếu bạn nên thực hiện tuỳ chỉnh này, ngược lại hãy chọn Sai.",
    statements: [
      { text: "Đưa ra giải pháp cho các vấn đề mà khách hàng nêu lên", correct: "True" },
      { text: "Chỉ xin lỗi nếu khách hàng khiếu nại đúng", correct: "False" },
      { text: "Nói với những khách hàng không hài lòng rằng nhiều khách hàng khác đã đánh giá tích cực về công ty của bạn", correct: "False" }
    ]
  },
  {
    id: "lv3-ot4-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Gần đây, lớp của bạn đã hoàn thành các dự án nhóm. Bạn đang chuẩn bị một bài thuyết trình về dự án của nhóm mình. Nhóm của bạn sẽ trình bày trực tiếp bài thuyết trình và sẽ được phát trực tiếp cho những người xem trực tuyến. Bạn cần đảm bảo rằng khán giả trực tuyến có thể xem và nghe được bài thuyết trình của bạn. Tùy chọn nào sau đây là hành động làm tăng mức độ tương tác của khán giả trong buổi thuyết trình? (Chọn 2)",
    options: [
      { key: "A", text: "Đọc to, rõ ràng nội dung của từng trang chiếu trong bài thuyết trình" },
      { key: "B", text: "Nói với giọng đều đều nhẹ nhàng" },
      { key: "C", text: "Để các thành viên trong nhóm lần lượt trình bày thông tin" },
      { key: "D", text: "Khuyến khích tham gia bằng các cuộc thăm dò ý kiến hoặc các câu hỏi yêu cầu những người tham gia cần sử dụng tính năng giơ tay ảo" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot4-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Trường học của bạn chuẩn bị tổ chức một hội chợ khoa học ảo. Bạn là đại sứ sinh viên hỗ trợ điều phối hội chợ khoa học này. Bạn muốn đảm bảo rằng những người học tiếng Anh tham dự hội chợ khoa học cảm thấy được chào đón và sẽ được thông báo đầy đủ về chương trình khoa học của trường. Tùy chọn nào sau đây là hành động mà bạn có thể thực hiện để đảm bảo những người tham dự hội chợ khoa học ảo sẽ cảm thấy được chào đón và được thông báo đầy đủ thông tin? (Chọn 2)",
    options: [
      { key: "A", text: "Ngoài việc sử dụng ngôn ngữ, bạn nên sử dụng cử chỉ và thành phần đồ họa trực quan để trình bày các dự án hội chợ khoa học, giúp những người xem hiểu thông điệp mà không phụ thuộc vào ngôn ngữ" },
      { key: "B", text: "Trước tiên, trình bày các dự án hội chợ khoa học bằng tiếng Anh, sau đó trình bày dưới dạng văn bản sử dụng ngôn ngữ được sử dụng nhiều nhất" },
      { key: "C", text: "Sử dụng phần mềm để tạo và hiển thị phụ đề mở bằng ngôn ngữ của khán giả" },
      { key: "D", text: "Yêu cầu các thành viên trong gia đình phiên dịch tại nhà trong khi các dự án được trình bày" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot4-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Khi trình bày trong môi trường ảo với khán giả, người dùng nên làm gì?",
    options: [
      { key: "A", text: "Sử dụng GIF, biểu tượng cảm xúc và từ viết tắt trong bản trình chiếu" },
      { key: "B", text: "Khuyến khích tương tác từ khán giả" },
      { key: "C", text: "Đọc to từng trang trình chiếu" },
      { key: "D", text: "Bao gồm âm nhạc lớn trong bản trình chiếu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot4-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Người ta có thể làm gì để hiểu rõ nhất và thu hút đối tượng mục tiêu của họ? (Chọn 2)",
    options: [
      { key: "A", text: "Tìm hiểu về nhân khẩu học của họ" },
      { key: "B", text: "Nghiên cứu các đối tượng khác" },
      { key: "C", text: "Xác định giá trị của họ" },
      { key: "D", text: "Tìm hiểu về sở thích của họ" },
      { key: "E", text: "Bán thông tin của họ cho người mua bên thứ ba" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot4-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Những cách nào để xử lý các đánh giá tiêu cực trên trang web của công ty hoặc trang truyền thông xã hội? (Chọn 2)",
    options: [
      { key: "A", text: "Đề nghị rằng tình huống tiêu cực là lỗi của họ" },
      { key: "B", text: "Cung cấp cho họ thông tin liên hệ của công ty" },
      { key: "C", text: "Nói với họ rằng họ có thể đưa doanh nghiệp của mình đi nơi khác" },
      { key: "D", text: "Thừa nhận và xin lỗi về mối quan ngại được nêu trong bài đánh giá" },
      { key: "E", text: "Công khai tố cáo họ với tư cách là khách hàng" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot4-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Khi có điều gì đó không mong muốn phát sinh trong một công ty, tùy chọn nào nên được thực hiện trước khi liên hệ với các khách hàng bị ảnh hưởng?",
    options: [
      { key: "A", text: "Không có gì; khách hàng có quyền biết nếu có vấn đề ngay lập tức" },
      { key: "B", text: "Công ty sẽ mất nhiều tháng để xác định giải pháp tốt nhất" },
      { key: "C", text: "Công ty nên hiểu vấn đề và xác định giải pháp cho vấn đề" },
      { key: "D", text: "Công ty nên quyết định chỉ nhắn tin hoặc gọi điện cho khách hàng" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot4-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 28,
    type: "yes_no",
    text: "Với từng phát biểu về giao tiếp kỹ thuật số với khách hàng và đồng nghiệp, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Tránh đề cập trực tiếp mục đích của tin nhắn", correct: "False" },
      { text: "Sử dụng các biểu tượng đánh dấu đầu dòng hoặc đánh số đầu dòng cho danh sách để sắp xếp chỉ tiết trong nội dung thư điện tử", correct: "True" },
      { text: "Sử dụng các từ viết tắt và chữ viết tắt trong tất cả các thư để đảm bảo ngắn gọn", correct: "False" },
      { text: "Khi bạn cần khách hàng lựa chọn, hãy cung cấp nhiều lựa chọn để giảm thiểu việc trao đổi qua lại", correct: "True" }
    ]
  },
  {
    id: "lv3-ot4-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Tùy chọn nào sau đây có thể gây ra sự mơ hồ trong giao tiếp bằng văn bản? (Chọn 3)",
    options: [
      { key: "A", text: "Chính tả kém" },
      { key: "B", text: "Hướng dẫn rõ ràng" },
      { key: "C", text: "Dấu câu kém" },
      { key: "D", text: "Những tín hiệu phi ngôn ngữ không thể phủ nhận" },
      { key: "E", text: "Ngữ pháp kém" }
    ],
    correctKeys: ["A", "C", "E"]
  },
  {
    id: "lv3-ot4-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Để mở rộng sự hiểu biết và học hỏi lẫn nhau, mọi người tham gia vào một cuộc trò chuyện phải đồng ý về một chủ đề.",
    options: [
      { key: "A", text: "Đúng" },
      { key: "B", text: "Sai" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot4-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Đối tượng nào sau đây có thể hiểu rõ nhất về chữ viết tắt của Textspeak và GIF?",
    options: [
      { key: "A", text: "Cá nhân không có điện thoại thông minh" },
      { key: "B", text: "Thế hệ người cao tuổi" },
      { key: "C", text: "Thanh niên hiểu biết về công nghệ" },
      { key: "D", text: "Trẻ nhỏ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot4-32",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Dây an toàn của người đàn ông bị hỏng khi anh ta đang đu dây qua một khu rừng. Anh ấy bị thương nặng và công ty vận động viên trượt ván cần thông báo cho người thân trong liên hệ khẩn cấp (Emergency Contact) của anh ta. Làm thế nào để đại diện công ty truyền đạt thông tin cho người liên hệ khẩn cấp của người đàn ông?",
    options: [
      { key: "A", text: "Gọi điện thoại (Phone Calls)" },
      { key: "B", text: "Gửi tin nhắn văn bản (Text Messages)" },
      { key: "C", text: "Gửi thư điện tử (Emails)" },
      { key: "D", text: "Đăng bài lên mạng xã hội (Social Media Posts)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-33",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 33,
    type: "yes_no",
    text: "(*) Phân tích các phát biểu sau về việc làm và cách thức việc làm liên quan đến việc sử dụng và quyền riêng tư trên mạng xã hội. Với mỗi phát biểu, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Các công ty được phép giám sát các bài đăng trên mạng xã hội của bạn", correct: "True" },
      { text: "Bạn có thể bị sa thải vì những thông điệp đăng trên mạng xã hội vào thời gian rảnh", correct: "True" },
      { text: "Công ty có thể hạn chế những gì bạn đăng tải trên các tài khoản mạng xã hội cá nhân của mình", correct: "True" }
    ]
  },
  {
    id: "lv3-ot4-34",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 34,
    type: "multiple_choice",
    text: "Một nhân viên viết một thông điệp chính thức với định dạng chuyên nghiệp. Tin nhắn có nhiều khả năng sẽ được gửi cho ai nhất?",
    options: [
      { key: "A", text: "Giám đốc điều hành (CEO)" },
      { key: "B", text: "Một đồng nghiệp" },
      { key: "C", text: "Một người bạn" },
      { key: "D", text: "Cha mẹ" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-35",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Người đại diện của công ty nên hành động như thế nào khi thông báo tin xấu cho khách hàng? (Chọn 3)",
    options: [
      { key: "A", text: "Cảm thông" },
      { key: "B", text: "Không tức giận" },
      { key: "C", text: "Nói lớn tiếng" },
      { key: "D", text: "Trung thực" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot4-36",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Bạn Không thể gửi tập tin nào sau đây thông qua một nhà cung cấp email tiêu chuẩn như Gmail hay Yahoo?",
    options: [
      { key: "A", text: "Video dài 1 phút có độ phân giải 8K, định dạng AVI" },
      { key: "B", text: "Hình GIF động có độ phân giải 1080p với 30 khung hình" },
      { key: "C", text: "Tập tin văn bản thuần dài 400 trang" },
      { key: "D", text: "Podcast dài 5 phút có định dạng MP3" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot4-37",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 37,
    type: "yes_no",
    text: "Bạn thấy bạn cùng lớp đăng một số nội dung đáng ngờ trên một trang mạng xã hội. Với mỗi loại nội dung, hãy chọn Có nếu bạn cần báo cáo cho cơ quan hành pháp hoặc Không nếu không cần.",
    statements: [
      { text: "Bản sao của bài kiểm tra lịch sử ngày mai", correct: "False" },
      { text: "Khiếu nại về một giáo viên cụ thể", correct: "False" },
      { text: "De dọa bạo lực đối với các thành viên trong câu lạc bộ của trường", correct: "True" },
      { text: "Một hình ảnh đáng xấu hổ của bạn cùng lớp", correct: "True" }
    ]
  },
  {
    id: "lv3-ot4-38",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Lợi ích của việc sử dụng quy trình thiết kế tuần hoàn để tạo ra các sản phẩm kỹ thuật số là gì?",
    options: [
      { key: "A", text: "Cho phép bạn tuân theo một lịch trình nghiêm ngặt với thời hạn kết thúc rõ ràng" },
      { key: "B", text: "Cho phép bạn cung cấp sản phẩm cuối cùng nhanh nhất có thể với ít thay đổi" },
      { key: "C", text: "Cho phép bạn liên tục kiểm tra và cải tiến sản phẩm để đạt được kết quả tốt nhất có thể" },
      { key: "D", text: "Cho phép bạn làm việc độc lập mà không cần sự cộng tác" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot4-39",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 39,
    type: "matching",
    text: "Bạn cần lập kế hoạch cho một dự án sử dụng quy trình thiết kế tuần hoàn. Bạn nên hoàn thành các nhiệm vụ của dự án theo thứ tự.",
    pairs: [
      { left: "Xác định các yêu cầu của dự án", right: "Bước 1" },
      { left: "Tạo ra ý tưởng", right: "Bước 2" },
      { left: "Phát triển bản mẫu", right: "Bước 3" },
      { left: "Tinh chỉnh bản mẫu", right: "Bước 4" }
    ]
  },
  {
    id: "lv3-ot4-40",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT4",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Emma cần gửi nhắc nhở nhanh về bài tập về nhà cho nhóm học tập của mình. Phương pháp nào là phù hợp nhất?",
    options: [
      { key: "A", text: "Gọi điện cho từng người và nhắc nhở họ" },
      { key: "B", text: "Gửi tin nhắn ngắn cho nhóm để nhắc nhở về bài tập về nhà" },
      { key: "C", text: "Đăng lên trang Instagram của trường" },
      { key: "D", text: "Yêu cầu giáo viên gửi email nhắc nhở tới nhóm học tập của cô ấy" }
    ],
    correctKeys: ["B"]
  },

  {
    id: "lv3-ot5-01",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 1,
    type: "yes_no",
    text: "Bạn là thành viên của một nhóm sinh viên họp trực tuyến vào mỗi buổi sáng. Một trong những thành viên trong nhóm luôn im lặng khi họp trực tuyến. Thành viên trầm lặng thực hiện tốt với kỹ năng công nghệ xuất sắc. Với từng phát biểu về cách thức tương tác với những thành viên nhút nhát hoặc hướng nội, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Đưa email và tin nhắn vào kế hoạch công cụ liên lạc trong nhóm", correct: "True" },
      { text: "Tìm hiểu ý tưởng của người im lặng đó và đề nghị chia sẻ ý tưởng đó với cả nhóm", correct: "True" },
      { text: "Trong các cuộc họp trực tuyến, yêu cầu mọi người tắt tiếng, trừ người đang phát biểu", correct: "True" },
      { text: "Tránh nói về công việc của thành viên im lặng đó vì điều này gây sự chú ý không mong muốn", correct: "False" }
    ]
  },
  {
    id: "lv3-ot5-02",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Ứng dụng nào có khả năng chia sẻ màn hình? (Chọn 3)",
    options: [
      { key: "A", text: "Skype" },
      { key: "B", text: "Outlook" },
      { key: "C", text: "Microsoft Teams" },
      { key: "D", text: "TeamViewer" },
      { key: "E", text: "Skyview" }
    ],
    correctKeys: ["A", "C", "D"]
  },
  {
    id: "lv3-ot5-03",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Khi cộng tác trong một dự án, một nhóm có thể cần tạo dòng thời gian và theo dõi các nhiệm vụ được giao. Công cụ nào có tính năng quản lý lịch và công việc?",
    options: [
      { key: "A", text: "PowerPoint" },
      { key: "B", text: "Outlook" },
      { key: "C", text: "Word" },
      { key: "D", text: "Excel" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot5-04",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Đặc điểm của một thành viên nhóm có tinh thần xây dựng là gì? (Chọn 2)",
    options: [
      { key: "A", text: "Cứng rắn" },
      { key: "B", text: "Ngoan cố" },
      { key: "C", text: "Tự tin" },
      { key: "D", text: "Ham hiểu biết" }
    ],
    correctKeys: ["C", "D"]
  },
  {
    id: "lv3-ot5-05",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Bạn quản lý một nhóm dự án trong lớp thiết kế kỹ thuật số của mình. Bạn và các thành viên sẽ thực hiện dự án thiết kế cho một doanh nghiệp địa phương. Bạn sắp xếp một cuộc họp trực tuyến với chủ doanh nghiệp để thảo luận về dự án. Bạn cần đảm bảo rằng sau cuộc họp, chủ doanh nghiệp sẽ tự tin rằng nhóm của bạn có thể hoàn thành dự án thành công. Bạn nên thực hiện hành động nào sau đây? (Chọn 3)",
    options: [
      { key: "A", text: "Nói với khách hàng rằng bạn sẽ gửi email một bản đề xuất phác thảo bao gồm các thời hạn cuối cùng" },
      { key: "B", text: "Nói theo cách bình thường, thân mật đặt khách hàng vào một cuộc thảo luận mang tính thoải mái và khích lệ" },
      { key: "C", text: "Cùng khách hàng quyết định những hình thức giao tiếp kỹ thuật nào sẽ sử dụng trong suốt quá trình thực hiện dự án" },
      { key: "D", text: "Sau khi khách hàng trình bày ý tưởng, hãy diễn giải lại những gì họ đã nói" },
      { key: "E", text: "Thảo luận về mục tiêu nghề nghiệp của bạn trong lĩnh vực thiết kế kỹ thuật số" },
      { key: "F", text: "Có một cuộc thảo luận dài về các ứng dụng thiết kế mà bạn sẽ sử dụng" }
    ],
    correctKeys: ["A", "C", "D"]
  },
  {
    id: "lv3-ot5-06",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Những cách mà công ty có thể đảm bảo rằng tất cả các thành viên trong nhóm đều đóng góp vào một cuộc họp hoặc dự án? (Chọn 3)",
    options: [
      { key: "A", text: "Chỉ lắng nghe ý kiến của một số ít thành viên trong nhóm" },
      { key: "B", text: "Tạo một môi trường an toàn" },
      { key: "C", text: "Thúc đẩy sự tôn trọng đối với tất cả các thành viên trong nhóm" },
      { key: "D", text: "Đe dọa sa thải tất cả những người không đáp ứng thời hạn của họ" },
      { key: "E", text: "Giao tiếp và đáp ứng các mục tiêu và thời hạn của dự án" }
    ],
    correctKeys: ["B", "C", "E"]
  },
  {
    id: "lv3-ot5-07",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 7,
    type: "matching",
    text: "Ghép các bước trong chu trình quản lý dự án với mô tả của nó.",
    pairs: [
      { left: "Lập kế hoạch (Planning)", right: "Người quản lý dự án xác định chi phí, phạm vi và khung thời gian của một dự án" },
      { left: "Đóng (Close)", right: "Nhóm giao thành phẩm cho khách hàng và đánh giá dự án" },
      { left: "Thực hiện (Execution)", right: "Các chi tiết của một dự án được thực hiện để tạo ra các sản phẩm dự án" },
      { left: "Khởi tạo (Initiation)", right: "Người quản lý dự án quyết định có theo đuổi một dự án hay không" },
      { left: "Giám sát (Monitoring)", right: "Người quản lý dự án xác định bất kì vấn đề hoặc rủi ro nào xuất hiện trong quá trình đăng kí thực thi" }
    ]
  },
  {
    id: "lv3-ot5-08",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Có bao nhiêu bước trong chu trình quản lý dự án?",
    options: [
      { key: "A", text: "4" },
      { key: "B", text: "5" },
      { key: "C", text: "8" },
      { key: "D", text: "7" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot5-09",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 9,
    type: "matching",
    text: "Một công ty đang làm việc cùng nhau để giải quyết một vấn đề không mong muốn ảnh hưởng đến nhiều khách hàng của mình. Họ đang sử dụng các công cụ kỹ thuật số để luôn có tổ chức và giao tiếp. Ghép công cụ hoặc phần mềm kỹ thuật số với cách sử dụng tốt nhất có thể của nó trong quá trình cộng tác.",
    pairs: [
      { left: "Outlook", right: "Tạo dòng thời gian bằng cách sử dụng lịch và phân công và theo dõi nhiệm vụ" },
      { left: "Dropbox", right: "Lưu trữ tập tin ảnh và video để sử dụng trên phương tiện truyền thông xã hội" },
      { left: "Bảng tính Excel được đồng ủy quyền", right: "Liệt kê thông tin liên hệ của khách hàng ngày liên hệ và thông tin hoàn tiền" },
      { left: "OneNote", right: "Lưu trữ các bản cập nhật dự án và ghi chú cuộc họp" }
    ]
  },
  {
    id: "lv3-ot5-10",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Bạn đang cùng với các bạn học thực hiện một dự án nhóm. Chỉ còn ba ngày nữa là đến hạn phải hoàn thành cho phần công việc mà bạn phụ trách trong dự án. Bạn nhận thấy rằng, bạn cần thêm thời gian để hoàn thành phần công việc đó. Bạn có một cuộc họp trực tuyến với các bạn học vào ngày mai. Bạn nên làm gì?",
    options: [
      { key: "A", text: "Mô tả những phần việc bạn đã hoàn thành và yêu cầu các bạn khác hỗ trợ mình cho phần việc còn lại" },
      { key: "B", text: "Nói với cả nhóm rằng bạn đã phải đảm nhận quá nhiều việc" },
      { key: "C", text: "Giải thích tại sao bạn không đạt đúng tiến độ công việc" },
      { key: "D", text: "Chờ cho đến khi nào bạn đã hoàn thành phần việc của mình thì mới liên lạc với nhóm" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot5-11",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Các công ty nên tạo một hoặc nhiều quy trình ___________ được sử dụng để quản lý việc hoàn thành các dự án.",
    options: [
      { key: "A", text: "Theo chu kỳ (Cyclical)" },
      { key: "B", text: "Vô nghĩa (Nonsensical)" },
      { key: "C", text: "Có hạn (Finite)" },
      { key: "D", text: "U mê (Obtuse)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "lv3-ot5-12",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Bạn là một trưởng nhóm. Nhóm của bạn đang làm việc trên môi trường ảo. Bạn cần xây dựng niềm tin và cách thức giao tiếp giữa các thành viên trong khi tham gia họp trực tuyến. Bạn nên thực hiện hành động nào? (Chọn 2)",
    options: [
      { key: "A", text: "Bắt đầu mỗi cuộc họp bằng cách điểm danh từng thành viên trong nhóm" },
      { key: "B", text: "Cố làm người khác tôn trọng mình bằng cách che giấu các điểm yếu hoặc việc thiếu kiến thức của bản thân" },
      { key: "C", text: "Không tuân thủ chương trình họp, để nhóm có thể thảo luận tự phát" },
      { key: "D", text: "Yêu cầu các thành viên khác trong nhóm điều phối từng phân đoạn của cuộc họp" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot5-13",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 13,
    type: "yes_no",
    text: "Bạn là thành viên của một nhóm dự án. Bạn cần đóng góp ý kiến mang tính xây dựng cho cả nhóm. Với từng phát biểu sau đây, hãy chọn Đúng nếu điều này giúp đóng góp ý kiến mang tính xây dựng hoặc chọn Sai nếu không phải.",
    statements: [
      { text: "Hiểu mục tiêu cuối cùng của dự án và các bước để đạt được mục tiêu đó", correct: "True" },
      { text: "Hiểu rằng công việc, quyết định cũng như nỗ lực của bạn không ảnh hưởng đến nhóm", correct: "False" },
      { text: "Hiểu rõ vai trò của bạn và cách bạn có thể đóng góp tốt nhất vào thành công của cả nhóm", correct: "True" },
      { text: "Hiểu rằng bạn phải ngay lập tức lên tiếng và ngắt lời người đang trình bày ý kiến khi bạn không đồng ý với ý kiến đó", correct: "False" }
    ]
  },
  {
    id: "lv3-ot5-14",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Bạn bắt đầu kinh doanh nhỏ. Bạn và nhân viên của mình sẽ sử dụng bộ phần mềm cơ bản Microsoft Office để tăng năng suất làm việc. Bạn cần quyết định xem nên cài đặt các ứng dụng trên máy tính hay sử dụng phiên bản trực tuyến. Lợi ích của việc sử dụng ứng dụng trên máy tính so với sử dụng ứng dụng trên nền tảng điện toán đám mây là gì?",
    options: [
      { key: "A", text: "Phần mềm được cập nhật thường xuyên hơn" },
      { key: "B", text: "Chi phí trả trước thấp hơn" },
      { key: "C", text: "Phần mềm sử dụng ít dung lượng lưu trữ của ổ đĩa cứng hơn" },
      { key: "D", text: "Phần mềm không phụ thuộc vào kết nối Internet" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot5-15",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 15,
    type: "yes_no",
    text: "Nhóm của bạn đang phối hợp thực hiện một dự án nhóm trên môi trường ảo. Bạn muốn nhóm của mình và dự án thành công. Với từng phát biểu về các chiến lược để đạt được thành công cho nhóm làm việc trên môi trường ảo, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Yêu cầu các thành viên trong nhóm thu thập thông tin trong sổ ghi chép OneNote", correct: "True" },
      { text: "Tăng hiệu quả bằng cách chỉ sử dụng giao tiếp không đồng bộ", correct: "False" },
      { text: "Tạo bảng thảo luận nhóm dành cho các cuộc trò chuyện liên quan đến dự án", correct: "True" },
      { text: "Có một vị trí lưu trữ tập tin trung tâm mà tất cả các thành viên trong nhóm đều có thể truy cập", correct: "True" }
    ]
  },
  {
    id: "lv3-ot5-16",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 16,
    type: "multiple_choice",
    text: "Bạn là thành viên của một nhóm làm việc cùng nhau trong một dự án đầy thách thức. Nhóm họp trực tuyến một tuần/lần. Trong cuộc họp thứ hai, bạn thấy rằng hai trong số các thành viên của nhóm không quen sử dụng các tính năng của ứng dụng họp ảo. Tùy chọn nào sau đây là hành động hỗ trợ các thành viên trong nhóm của mình? (Chọn 2)",
    options: [
      { key: "A", text: "Gửi liên kết đến video đào tạo về các tính năng cho các thành viên trong nhóm" },
      { key: "B", text: "Khuyến khích mỗi thành viên trong nhóm tự luyện tập trước cuộc họp tiếp theo" },
      { key: "C", text: "Gửi email hướng dẫn từng bước sử dụng các tính năng của ứng dụng" },
      { key: "D", text: "Nhắc nhở các thành viên trong nhóm rằng họ phải học cách sử dụng các tính năng" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot5-17",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 17,
    type: "multiple_choice",
    text: "Trường của bạn yêu cầu bạn thiết kế một trang Web để theo dõi việc tham gia vào các câu lạc bộ của sinh viên. Bạn tập hợp các thành viên trong nhóm của mình để đưa ra các ý tưởng để giải quyết vấn đề trên. Hành động nào sau đây sẽ có ích cho quá trình hình thành ý tưởng? (Chọn 2)",
    options: [
      { key: "A", text: "Đặt giới hạn mỗi thành viên trong nhóm chỉ đưa ra một hoặc hai ý tưởng" },
      { key: "B", text: "Khuyến khích các ý tưởng táo bạo" },
      { key: "C", text: "Chỉ chia sẻ những ý tưởng mà bạn cảm thấy rất tự tin" },
      { key: "D", text: "Không chỉ trích các ý tưởng của những thành viên khác trong nhóm" }
    ],
    correctKeys: ["B", "D"]
  },
  {
    id: "lv3-ot5-18",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Nhóm của bạn vừa hoàn thành đánh giá khách hàng và khách hàng không hài lòng với sản phẩm. Họ đã yêu cầu nhiều thay đổi đối với sản phẩm để giải quyết các vấn đề, và họ cần sản phẩm được khắc phục càng sớm càng tốt. Bạn nên hoàn thành việc sửa đổi của họ như thế nào cho hiệu quả?",
    options: [
      { key: "A", text: "Phân công mọi nhiệm vụ cho toàn bộ nhóm để mọi người có thể cùng nhau thực hiện các nhiệm vụ còn lại" },
      { key: "B", text: "Phân công trách nhiệm để công việc được phân bổ đều cho các thành viên trong nhóm" },
      { key: "C", text: "Giao cùng một nhiệm vụ cho nhiều thành viên trong nhóm để tránh bỏ sót bất kỳ nhiệm vụ nào còn lại" },
      { key: "D", text: "Giao toàn bộ công việc cho thành viên có nhiều kinh nghiệm nhất trong nhóm để những thành viên còn lại có thể làm việc cho các dự án khác" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot5-19",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Nhóm của Sophia đang làm một dự án lớp học, nhưng các em không biết bắt đầu như thế nào. Cách tiếp cận tốt nhất để Sophia giúp nhóm xác định vấn đề là gì?",
    options: [
      { key: "A", text: "Hãy để một người quyết định cho nhóm" },
      { key: "B", text: "Yêu cầu mỗi người trong nhóm đưa ra ý kiến về cách bắt đầu" },
      { key: "C", text: "Bắt đầu làm việc độc lập cho đến khi nhóm quyết định phải làm gì" },
      { key: "D", text: "Đợi đến ngày hôm sau để xem có ai đưa ra ý tưởng nào không" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "lv3-ot5-20",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Những dấu hiệu tiềm ẩn của Virus là gì? (Chọn 3)",
    options: [
      { key: "A", text: "Có phần mềm không mong muốn được cài đặt trên máy tính" },
      { key: "B", text: "Ứng dụng thường xuyên gặp sự cố" },
      { key: "C", text: "Máy tính hoạt động bình thường" },
      { key: "D", text: "Máy tính bắt đầu hoạt động rất chậm" },
      { key: "E", text: "Các trang Web mong muốn tải lên nhanh chóng" }
    ],
    correctKeys: ["A", "B", "D"]
  },
  {
    id: "lv3-ot5-21",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Bạn nên quét Virus vì lý do nào? (Chọn 2)",
    options: [
      { key: "A", text: "Một chương trình bạn không khởi động mà tự vận hành" },
      { key: "B", text: "Quảng cáo bật lên xuất hiện trên một trang web" },
      { key: "C", text: "Bạn nhận được một email từ một cửa hàng trực tuyến sau khi đặt hàng ở đó" },
      { key: "D", text: "Máy tính của bạn bắt đầu chạy chậm hơn bình thường" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "lv3-ot5-22",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 22,
    type: "yes_no",
    text: "Bạn cần tối đa hoá quyền riêng tư trực tuyến của mình. Đối với mỗi hành động sau đây, bạn hãy chọn Có nếu hành động giúp tăng quyền riêng tư trực tuyến, ngược lại, hãy chọn Không.",
    statements: [
      { text: "Duy trì đăng nhập vào các trang web", correct: "False" },
      { text: "Xoá Cookie sau khi sử dụng trình duyệt web", correct: "True" },
      { text: "Sử dụng cùng một thông tin đăng nhập cho nhiều tài khoản khác nhau", correct: "False" },
      { text: "Mở tất cả các email để đảm bảo chúng không chứa phần mềm độc hại", correct: "False" }
    ]
  },
  {
    id: "lv3-ot5-23",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 23,
    type: "yes_no",
    text: "Với mỗi phương thức xác thực, hãy chọn Có nếu đó là một phần của phương thức xác thực đa yếu tố hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Các dữ liệu sinh trắc học như dấu vân tay của bạn", correct: "True" },
      { text: "Mã bảo mật ở mặt sau thẻ tín dụng", correct: "True" },
      { text: "Mã PIN được khởi tạo qua SMS mà bạn nhận được bằng tin nhắn văn bản", correct: "True" },
      { text: "Thông báo CAPTCHA kiểm tra xem người dùng là người thật hay Robot", correct: "False" }
    ]
  },
  {
    id: "lv3-ot5-24",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Hậu quả của việc đăng vị trí hiện tại của một người khi đang đi nghỉ dưỡng là gì? (Chọn 2)",
    options: [
      { key: "A", text: "Những người khác sẽ biết vị trí của người đăng bài" },
      { key: "B", text: "Những người khác sẽ nghĩ rằng người đăng bài đang ở nhà" },
      { key: "C", text: "Những người khác sẽ biết rằng nhà của người đăng bài đang bỏ trống" },
      { key: "D", text: "Những người khác sẽ đi nghỉ dưỡng" }
    ],
    correctKeys: ["A", "C"]
  },
  {
    id: "lv3-ot5-25",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Nếu một người dùng thường xuyên sử dụng Internet, họ nên quét Virus trên máy tính của mình bao lâu một lần?",
    options: [
      { key: "A", text: "Ít khi" },
      { key: "B", text: "Mỗi ngày" },
      { key: "C", text: "Hai đến ba lần mỗi tuần" },
      { key: "D", text: "Mỗi tháng một lần" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "lv3-ot5-26",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 26,
    type: "matching",
    text: "Ghép các tùy chọn quét Virus trên máy tính sử dụng hệ điều hành Windows 10 với các chức năng tương ứng:",
    pairs: [
      { left: "Quét toàn bộ (Full Scan)", right: "Quét kỹ toàn bộ để kiểm tra tất cả các tập tin và chương trình đang chạy trên đĩa cứng" },
      { left: "Quét tùy chỉnh (Custom Scan)", right: "Tùy chọn quét mà người dùng có thể chỉ định những tập tin và những vị trí mà họ muốn quét" },
      { left: "Quét nhanh (Quick scan)", right: "Quét nhanh để kiểm tra các thư mục nơi mà các virus thường ẩn nấp" },
      { left: "Quét ngoại tuyến của Windows Defender (Windows Defender Offline Scan)", right: "Tùy chọn quét được thiết kế để loại bỏ virus và phần mềm độc hại khó bị phát hiện" }
    ]
  },
  {
    id: "lv3-ot5-27",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Xác thực đa yếu tố (MFA) giúp cung cấp bảo mật bổ sung cho tài khoản bằng cách yêu cầu nhập hai hoặc nhiều thông tin đăng nhập khi đăng nhập. Đó là thông tin đăng nhập phổ biến nào? (Chọn 3)",
    options: [
      { key: "A", text: "Tên người dùng (Username)" },
      { key: "B", text: "Ngày (Date)" },
      { key: "C", text: "Mã PIN" },
      { key: "D", text: "Dấu vân tay (Fingerprint)" },
      { key: "E", text: "Mật khẩu (Password)" }
    ],
    correctKeys: ["C", "D", "E"]
  },
  {
    id: "lv3-ot5-28",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Một số tác động tâm lý và thể chất của việc sử dụng công nghệ kỹ thuật số là gì? (Chọn 3)",
    options: [
      { key: "A", text: "Trầm cảm" },
      { key: "B", text: "Ngủ không ngon" },
      { key: "C", text: "Sai tư thế" },
      { key: "D", text: "Cải thiện thính giác" },
      { key: "E", text: "Cải thiện tầm nhìn" }
    ],
    correctKeys: ["A", "B", "C"]
  },
  {
    id: "lv3-ot5-29",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Tùy chọn nào được đề xuất để hỗ trợ bạn tạo mật khẩu an toàn mà bạn có thể nhớ?",
    options: [
      { key: "A", text: "Sử dụng màu sắc và con vật yêu thích của bạn" },
      { key: "B", text: "Sử dụng tên hồ sơ mạng xã hội của bạn" },
      { key: "C", text: "Sử dụng tên có số ở cuối" },
      { key: "D", text: "Sử dụng một phần của cụm từ ngẫu nhiên" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot5-30",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Ứng dụng ngân hàng trực tuyến của Issac yêu cầu nhập mã từ điện thoại bên cạnh mật khẩu. Đây là ví dụ cho?",
    options: [
      { key: "A", text: "Nỗ lực lừa đảo" },
      { key: "B", text: "Lời nhắc đặt lại mật khẩu" },
      { key: "C", text: "Cookie của trang web" },
      { key: "D", text: "Xác thực đa nhân tố" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "lv3-ot5-31",
    language: "vi",
    levelId: "level-3",
    subsetId: "OT5",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Hai lựa chọn nào giúp bảo mật dữ liệu tại nơi làm việc? (Chọn 2 đáp án)",
    options: [
      { key: "A", text: "Sử dụng mật khẩu mạnh" },
      { key: "B", text: "Cho phép nhân viên chia sẻ máy tính" },
      { key: "C", text: "Báo cáo email đáng ngờ" },
      { key: "D", text: "Tắt máy tính vào ban đêm" }
    ],
    correctKeys: ["A", "C"]
  }

];
