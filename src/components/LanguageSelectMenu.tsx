import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Globe, Languages, BookOpen } from "lucide-react";
import { User } from "../types";
import { IC3Question, IC3_QUESTIONS } from "../data/ic3Questions";
import UserDropdownMenu from "./UserDropdownMenu";
import LampAmbientBackground from "./LampAmbientBackground";
import { LampColor } from "../utils/lampTheme";

export type StudyLanguage = "vi" | "en";

interface LanguageSelectMenuProps {
  currentUser: User;
  selectedProgram: "gs6" | "spark";
  customQuestions?: IC3Question[];
  lampColor?: LampColor;
  onChangeLampColor?: (color: LampColor) => void;
  onSelectLanguage: (lang: StudyLanguage) => void;
  onBackToProgram: () => void;
  onLogout: () => void;
  onOpenChangePassword: () => void;
  onOpenAdmin?: () => void;
}

export default function LanguageSelectMenu({
  currentUser,
  selectedProgram,
  customQuestions = [],
  lampColor = "amber",
  onChangeLampColor,
  onSelectLanguage,
  onBackToProgram,
  onLogout,
  onOpenChangePassword,
  onOpenAdmin
}: LanguageSelectMenuProps) {
  const isSpark = selectedProgram === "spark";
  const programName = isSpark ? "IC3 SPARK" : "IC3 GS6";

  // Count available questions per language for the active program
  const programQuestions = React.useMemo(() => {
    const qMap = new Map<string, IC3Question>();
    IC3_QUESTIONS.forEach((q) => qMap.set(q.id, q));
    customQuestions.forEach((q) => qMap.set(q.id, q));
    return Array.from(qMap.values()).filter((q) => {
      const qIsSpark = q.program === "spark" || q.levelId.startsWith("spark-");
      return isSpark ? qIsSpark : !qIsSpark;
    });
  }, [customQuestions, isSpark]);

  const viCount = programQuestions.filter((q) => (q.language || "vi") === "vi").length;
  const enCount = programQuestions.filter((q) => (q.language || "vi") === "en").length;

  const languageCards: Array<{
    id: StudyLanguage;
    code: string;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    count: number;
    buttonLabel: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "vi",
      code: "VI",
      title: "Tiếng Việt",
      subtitle: "Vietnamese",
      description:
        "Ôn luyện hệ thống câu hỏi và bài thi thử đã được biên soạn bằng tiếng Việt dễ hiểu, bám sát cấu trúc Certiport.",
      highlights: [
        "Hiển thị đề bài và đáp án tiếng Việt chuẩn hóa",
        "Phù hợp ôn tập kiến thức nền tảng và luyện phản xạ nhanh"
      ],
      count: viCount,
      buttonLabel: "CHỌN TIẾNG VIỆT",
      icon: <BookOpen className="w-6 h-6 text-[var(--lamp-accent)]" />
    },
    {
      id: "en",
      code: "EN",
      title: "Tiếng Anh",
      subtitle: "English",
      description:
        "Luyện tập với bộ câu hỏi tiếng Anh nguyên bản chuẩn quốc tế Certiport để làm quen thuật ngữ tin học toàn cầu.",
      highlights: [
        "Hiển thị đề bài và đáp án tiếng Anh nguyên bản",
        "Làm quen chuẩn thuật ngữ thi chứng chỉ quốc tế"
      ],
      count: enCount,
      buttonLabel: "CHỌN TIẾNG ANH",
      icon: <Globe className="w-6 h-6 text-[var(--lamp-accent)]" />
    }
  ];

  return (
    <div
      className="lamp-inner-root min-h-screen flex items-center justify-center p-4 md:p-8 font-sans select-none"
      data-color={lampColor}
    >
      <LampAmbientBackground color={lampColor} />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="inner-foreground max-w-5xl w-full bg-[#12161c]/75 backdrop-blur-2xl border border-white/12 rounded-3xl p-6 md:p-10 space-y-8 shadow-[0_28px_70px_rgba(0,0,0,0.6)] relative"
      >
        {/* Subtle glowing accent bar */}
        <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-transparent via-[var(--lamp-accent)] to-transparent opacity-90" />

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-widest bg-[var(--lamp-focus-glow)] text-[var(--lamp-glow)] border border-[var(--lamp-accent)]/35 font-mono">
                BƯỚC 2: CHỌN NGÔN NGỮ • {programName}
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 font-semibold leading-relaxed">
              Xin chào <strong className="text-white font-black">{currentUser.name}</strong>
              {currentUser.className && (
                <>
                  {" "}
                  (Lớp <strong className="text-[var(--lamp-glow)] font-black">{currentUser.className}</strong>)
                </>
              )}
              {currentUser.school && (
                <>
                  {" "}
                  • <span className="text-slate-300 font-bold">{currentUser.school}</span>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
            <button
              type="button"
              onClick={onBackToProgram}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white text-xs font-bold font-mono transition active:scale-95 cursor-pointer min-h-[40px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[var(--lamp-accent)]" />
              <span>Đổi chương trình</span>
            </button>

            <UserDropdownMenu
              currentUser={currentUser}
              selectedProgram={selectedProgram}
              selectedLanguage={null}
              selectedLevel={null}
              lampColor={lampColor}
              onChangeLampColor={onChangeLampColor}
              onSwitchProgram={onBackToProgram}
              onChangePassword={onOpenChangePassword}
              onOpenAdmin={currentUser.role === "admin" ? onOpenAdmin : undefined}
              onLogout={onLogout}
            />
          </div>
        </div>

        {/* Section Intro */}
        <div className="space-y-1">
          <h2 className="text-lg md:text-xl font-black text-white flex items-center gap-2.5">
            <Languages className="w-5 h-5 text-[var(--lamp-accent)] shrink-0" />
            <span>Chọn ngôn ngữ hiển thị câu hỏi</span>
          </h2>

        </div>

        {/* Two Language Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {languageCards.map((lang) => (
            <motion.div
              key={lang.id}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.15 }}
              onClick={() => onSelectLanguage(lang.id)}
              className="group bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-[var(--lamp-accent)] rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all cursor-pointer shadow-[0_18px_40px_rgba(0,0,0,0.35)] hover:shadow-[0_22px_50px_var(--beam-color)] relative overflow-hidden"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--lamp-focus-glow)] border border-[var(--lamp-accent)]/40 flex items-center justify-center shrink-0">
                      {lang.icon}
                    </div>
                    <div>
                      <span className="text-[11px] font-black font-mono uppercase tracking-widest text-[var(--lamp-glow)] block">
                        {lang.subtitle}
                      </span>
                      <h3 className="text-xl font-black text-white group-hover:text-[var(--lamp-glow)] transition-colors">
                        {lang.title}
                      </h3>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 text-xs font-black font-mono rounded-lg bg-white/[0.06] border border-white/12 text-slate-200 shrink-0">
                    {lang.count} câu
                  </span>
                </div>

                {/*
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
                  {lang.description}
                </p> */}

                <ul className="space-y-2 pt-3 border-t border-white/10">
                  {lang.highlights.map((item, idx) => (
                    <li key={idx} className="text-xs md:text-sm text-slate-200 flex items-start gap-2.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--lamp-accent)] shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-auto">
                <button
                  type="button"
                  className="lamp-accent-btn w-full py-3.5 px-4 rounded-2xl text-xs md:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <span>{lang.buttonLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
