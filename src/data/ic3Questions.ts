import { QuestionType, MCQOption } from "../types";

export interface IC3Question {
  id: string;
  // levelId xác định cấp độ của câu hỏi:
  // GS6: "level-1" | "level-2" | "level-3"
  // SPARK: "spark-level-1" | "spark-level-2" | "spark-level-3"
  levelId: "level-1" | "level-2" | "level-3" | "spark-level-1" | "spark-level-2" | "spark-level-3" | string;
  
  // Thuộc chương trình nào: "gs6" (mặc định) hoặc "spark"
  program?: "gs6" | "spark";

  // Ngôn ngữ của câu hỏi: "vi" (Tiếng Việt - mặc định) hoặc "en" (Tiếng Anh)
  language?: "vi" | "en";

  // subsetId xác định đề thi hoặc chuyên mục cụ thể:
  // - "GM1": Đề GM1
  // - "GM2": Đề GM2
  // - "OT1": Đề OT1
  // - "OT2": Đề OT2
  // - "OT3": Đề OT3
  // - "OT4": Đề OT4
  // - "OT5": Đề OT5
  // (Đề "Tổng hợp FULL" sẽ tự động hiển thị tất cả các câu hỏi của cấp độ đó)
  subsetId: "GM1" | "GM2" | "OT1" | "OT2" | "OT3" | "OT4" | "OT5" | string;
  
  questionNumber?: number;
  type: QuestionType; // "multiple_choice" hoặc "yes_no" hoặc "matching"
  text: string;
  image?: string; // Hình ảnh câu hỏi đề bài minh họa (nếu có)
  // Cấu trúc mới cố định đáp án cho key: [ { key: "A", text: "..." } ]
  options?: Array<{ key: string; text: string }> | string[];

  // Custom column headers for TrueFalseTable (e.g. NHẬP / XUẤT, CÓ / KHÔNG, PHẦN MỀM ỨNG DỤNG / PHẦN MỀM HỆ THỐNG)
  trueColumnLabel?: string;
  falseColumnLabel?: string;
  columnLabels?: string[];

  // Dạng Đúng / Sai hoặc Bảng phân loại nhiều phát biểu
  statements?: {
    text: string;
    correct: "True" | "False" | "Google" | "Apple" | "Microsoft" | string;
  }[];
  correctAnswerText?: string; // Hiển thị lời giải / đáp án đúng (tùy chọn)
  correctKeys?: string[]; // Phím đáp án đúng (ví dụ: ["B"] cho trắc nghiệm, ["True"] hoặc ["False"] cho Đúng/Sai)
  pairs?: { 
    left: string; 
    right: string;
    leftImage?: string; // Hình ảnh gắn với vế trái (thuật ngữ/đối tượng)
    rightImage?: string; // Hình ảnh gắn với vế phải (định nghĩa/thẻ kéo thả)
  }[]; // Cấu trúc ghép nối nếu có
  explanation?: string; // Lời giải thích / chú giải
  order?: number; // Thứ tự câu hỏi do Admin thiết lập
  isCustom?: boolean; // Đánh dấu câu hỏi tự tạo
}

/**
 * Chuẩn hóa danh sách phương án trắc nghiệm về dạng chuẩn [ { key: "A", text: "..." } ]
 * Đảm bảo tương thích ngược tuyệt đối với cả dữ liệu string[] cũ và object { key, text } mới.
 */
export function normalizeMCQOptions(
  options?: Array<{ key: string; text: string }> | string[]
): Array<{ key: string; text: string }> {
  if (!options || !Array.isArray(options)) return [];
  return options.map((opt, idx) => {
    if (typeof opt === "object" && opt !== null && "key" in opt) {
      return {
        key: String(opt.key || String.fromCharCode(65 + idx)).trim().toUpperCase(),
        text: String(opt.text || "").replace(/^[A-J][\.\:\)]\s*/i, "").trim()
      };
    }
    const str = typeof opt === "string" ? opt : String(opt);
    const match = str.match(/^([A-J])[\.\:\)]\s*(.*)$/i);
    if (match) {
      return {
        key: match[1].toUpperCase(),
        text: match[2].trim()
      };
    }
    return {
      key: String.fromCharCode(65 + idx),
      text: str.trim()
    };
  });
}

import { GS6_LEVEL1 } from "./gs6_lv1";
import { GS6_LEVEL2 } from "./gs6_lv2";
import { GS6_LEVEL3 } from "./gs6_lv3";
import { GS6_LEVEL3_EN } from "./gs6_lv3_en";
import { SPARK_LEVEL1 } from "./spark_lv1";
import { SPARK_LEVEL2 } from "./spark_lv2";
import { SPARK_LEVEL3 } from "./spark_lv3";


const withDefaultLanguage = (questions: IC3Question[], fallback: "vi" | "en" = "vi"): IC3Question[] =>
  questions.map((q) => (q.language ? q : { ...q, language: fallback }));

const deduplicateQuestionIds = (questions: IC3Question[]): IC3Question[] => {
  const usedIds = new Set<string>();
  return questions.map((q) => {
    const lang = q.language || "vi";
    let candidateId = q.id;
    if (usedIds.has(candidateId)) {
      const langSuffixed = `${q.id}-${lang}`;
      if (!usedIds.has(langSuffixed)) {
        candidateId = langSuffixed;
      } else {
        let counter = 2;
        while (usedIds.has(`${q.id}-${lang}-${counter}`)) {
          counter++;
        }
        candidateId = `${q.id}-${lang}-${counter}`;
      }
    }
    usedIds.add(candidateId);
    return candidateId === q.id ? q : { ...q, id: candidateId };
  });
};

export const IC3_QUESTIONS: IC3Question[] = deduplicateQuestionIds([

  ...withDefaultLanguage(GS6_LEVEL1, "vi"),
  ...withDefaultLanguage(GS6_LEVEL2, "vi"),
  ...withDefaultLanguage(GS6_LEVEL3, "vi"),
  ...withDefaultLanguage(SPARK_LEVEL1, "vi"),
  ...withDefaultLanguage(SPARK_LEVEL2, "vi"),
  ...withDefaultLanguage(SPARK_LEVEL3, "vi"),
  ...GS6_LEVEL3_EN,

  // ==========================================
  // LEVEL 1: MÁY TÍNH CƠ BẢN (level-1)
  // ==========================================
  {
    id: "l1-matching-q1",
    levelId: "level-1",
    language: "vi",
    subsetId: "GM1",
    questionNumber: 1,
    type: "matching",
    text: "Hãy thực hiện ghép nối hoặc kéo thả các thuật ngữ công nghệ sau đây:",
    pairs: [
      { left: "Open Source", right: "Bất kỳ ai cũng có thể lấy mã nguồn và sửa đổi phần mềm miễn phí" },
      { left: "Boot", right: "Quá trình khởi động một hệ điều hành. Trong quá trình này, hệ điều hành tải tất cả các trình điều khiển phần mềm cho phép các thành phần phần cứng của máy tính giao tiếp với nhau" },
      { left: "Driver", right: "Một chương trình phần mềm nhỏ cho phép hệ điều hành và thiết bị giao tiếp với nhau" },
      { left: "Access Token", right: "Chứa thông tin xác thực bảo mật cho một phiên đăng nhập và xác định người dùng, các nhóm của người dùng và các đặc quyền của người dùng" },
      { left: "Daemon", right: "Bắt đầu thời gian khởi động và chạy như một quy trình nền để hỗ trợ đa nhiệm" }
    ]
  }, 
  // ==========================================
  // LEVEL 3: 
  // ==========================================


]);
