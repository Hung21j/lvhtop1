import React, { useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Medal,
  Clock,
  CheckCircle2,
  ArrowLeft,
  RefreshCw,
  Search,
  Users,
  Award,
  ChevronRight,
  Target
} from "lucide-react";
import { motion } from "motion/react";
import { ExamHistoryItem, User } from "../types";
import { apiService } from "../services/apiService";

interface LeaderboardPageProps {
  currentUser: User;
  selectedProgram: "gs6" | "spark";
  selectedLanguage: "vi" | "en";
  selectedLevel: string;
  initialSubset?: string | null;
  onBack: () => void;
}

interface RankedEntry extends ExamHistoryItem {
  rank: number;
  attemptsCount: number;
}

const SUBSET_TABS = [
  { id: "ALL_SUBSETS", label: "Tất cả Subset" },
  { id: "GM1", label: "GM1" },
  { id: "GM2", label: "GM2" },
  { id: "OT1", label: "OT1" },
  { id: "OT2", label: "OT2" },
  { id: "OT3", label: "OT3" },
  { id: "OT4", label: "OT4" },
  { id: "OT5", label: "OT5" },
  { id: "FULL", label: "Tổng hợp FULL" },
  { id: "Thi thử", label: "Thi thử" }
];

const normalizeSubsetId = (rawSubset?: string | null): string => {
  const s = (rawSubset || "").trim();
  if (!s) return "FULL";
  const lower = s.toLowerCase();
  if (lower === "exam" || lower === "thi thử" || lower === "thi thu") return "Thi thử";
  if (lower === "full" || lower === "all" || lower === "tổng hợp full") return "FULL";
  const upper = s.toUpperCase();
  if (["GM1", "GM2", "OT1", "OT2", "OT3", "OT4", "OT5"].includes(upper)) return upper;
  return s;
};

const extractLevelNumber = (lvl: string): string => {
  const match = (lvl || "").match(/level\s*([123])/i) || (lvl || "").match(/([123])/);
  return match ? match[1] : "";
};

const formatDuration = (sec: number): string => {
  const safe = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

const formatShortDate = (iso: string): string => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
};

const compareAttempts = (a: ExamHistoryItem, b: ExamHistoryItem): number => {
  // 1. Tỉ lệ làm đúng cao nhất (scorePercent)
  if (b.scorePercent !== a.scorePercent) {
    return b.scorePercent - a.scorePercent;
  }
  // 2. Số câu đúng nhiều hơn
  if (b.correctCount !== a.correctCount) {
    return b.correctCount - a.correctCount;
  }
  // 3. Thời gian hoàn thành nhanh nhất (timeTaken nhỏ hơn)
  const timeA = typeof a.timeTaken === "number" && a.timeTaken >= 0 ? a.timeTaken : Number.MAX_SAFE_INTEGER;
  const timeB = typeof b.timeTaken === "number" && b.timeTaken >= 0 ? b.timeTaken : Number.MAX_SAFE_INTEGER;
  if (timeA !== timeB) {
    return timeA - timeB;
  }
  // 4. Đạt thành tích sớm hơn xếp trên
  return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
};

export default function LeaderboardPage({
  currentUser,
  selectedProgram,
  selectedLanguage,
  selectedLevel,
  initialSubset,
  onBack
}: LeaderboardPageProps) {
  const [examHistory, setExamHistory] = useState<ExamHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSubset, setActiveSubset] = useState<string>(() =>
    initialSubset ? normalizeSubsetId(initialSubset) : "ALL_SUBSETS"
  );
  const [modeFilter, setModeFilter] = useState<"all" | "testing" | "training">("all");
  const [bestOnlyPerStudent, setBestOnlyPerStudent] = useState(true);
  const [classFilter, setClassFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (initialSubset) {
      setActiveSubset(normalizeSubsetId(initialSubset));
    }
  }, [initialSubset]);

  const loadLeaderboard = async () => {
    setIsLoading(true);
    try {
      const data = await apiService.getExamHistory();
      setExamHistory(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("Could not load exam history for leaderboard:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  // Lọc dữ liệu lịch sử theo Program + Language + Level đang chọn
  const contextRecords = useMemo(() => {
    const targetIsSpark = selectedProgram === "spark";
    const targetLevelNum = extractLevelNumber(selectedLevel);

    return examHistory.filter((item) => {
      const itemLang = item.language || "vi";
      if (itemLang !== selectedLanguage) return false;

      const itemIsSpark = item.program
        ? item.program === "spark"
        : (item.level || "").toLowerCase().includes("spark");
      if (itemIsSpark !== targetIsSpark) return false;

      const itemLevelNum = extractLevelNumber(item.level);
      if (targetLevelNum && itemLevelNum) {
        if (itemLevelNum !== targetLevelNum) return false;
      } else if (item.level !== selectedLevel) {
        return false;
      }

      if (modeFilter !== "all" && item.mode !== modeFilter) return false;
      return true;
    });
  }, [examHistory, selectedProgram, selectedLanguage, selectedLevel, modeFilter]);

  const availableClasses = useMemo(() => {
    const set = new Set<string>();
    contextRecords.forEach((item) => {
      if (item.className && item.className.trim()) {
        set.add(item.className.trim());
      }
    });
    return Array.from(set).sort();
  }, [contextRecords]);

  // Xây dựng bảng xếp hạng đã sắp xếp cho từng subset
  const rankingsBySubset = useMemo<Map<string, RankedEntry[]>>(() => {
    const grouped = new Map<string, ExamHistoryItem[]>();

    contextRecords.forEach((item) => {
      if (classFilter !== "all") {
        if ((item.className || "").trim().toLowerCase() !== classFilter.toLowerCase()) {
          return;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const haystack = `${item.studentName || ""} ${item.username || ""} ${item.className || ""} ${item.school || ""}`.toLowerCase();
        if (!haystack.includes(q)) return;
      }

      const subKey = normalizeSubsetId(item.subset);
      const list = grouped.get(subKey) || [];
      list.push(item);
      grouped.set(subKey, list);
    });

    const rankedMap = new Map<string, RankedEntry[]>();

    grouped.forEach((items, subKey) => {
      if (bestOnlyPerStudent) {
        const byStudent = new Map<string, { best: ExamHistoryItem; count: number }>();
        items.forEach((item) => {
          const studentKey = (item.userId || item.username || item.studentName || item.id).toLowerCase();
          const existing = byStudent.get(studentKey);
          if (!existing) {
            byStudent.set(studentKey, { best: item, count: 1 });
          } else {
            const better = compareAttempts(item, existing.best) < 0 ? item : existing.best;
            byStudent.set(studentKey, { best: better, count: existing.count + 1 });
          }
        });

        const sorted = Array.from(byStudent.values())
          .sort((a, b) => compareAttempts(a.best, b.best))
          .map((entry, idx) => ({
            ...entry.best,
            rank: idx + 1,
            attemptsCount: entry.count
          }));
        rankedMap.set(subKey, sorted);
      } else {
        const sorted = [...items]
          .sort(compareAttempts)
          .map((item, idx) => ({
            ...item,
            rank: idx + 1,
            attemptsCount: 1
          }));
        rankedMap.set(subKey, sorted);
      }
    });

    return rankedMap;
  }, [contextRecords, classFilter, searchQuery, bestOnlyPerStudent]);

  const orderedSubsetKeys = useMemo(() => {
    const knownOrder = SUBSET_TABS.filter((t) => t.id !== "ALL_SUBSETS").map((t) => t.id);
    const extras = Array.from(rankingsBySubset.keys()).filter((k: string) => !knownOrder.includes(k));
    return [...knownOrder, ...extras];
  }, [rankingsBySubset]);

  const totalRankedCount = useMemo(() => {
    let total = 0;
    rankingsBySubset.forEach((arr) => {
      total += arr.length;
    });
    return total;
  }, [rankingsBySubset]);

  const isCurrentUserRow = (entry: ExamHistoryItem) =>
    (entry.userId && entry.userId === currentUser.id) ||
    (entry.username && entry.username.toLowerCase() === currentUser.username.toLowerCase());

  const activeSubsetEntries = activeSubset !== "ALL_SUBSETS"
    ? rankingsBySubset.get(activeSubset) || []
    : [];

  const currentUserBestInActiveSubset = useMemo(() => {
    if (activeSubset === "ALL_SUBSETS") return null;
    return activeSubsetEntries.find((e) => isCurrentUserRow(e)) || null;
  }, [activeSubset, activeSubsetEntries, currentUser.id, currentUser.username]);

  const getRankBadgeClasses = (rank: number) => {
    if (rank === 1) return "bg-amber-400/20 text-amber-300 border-amber-400/60";
    if (rank === 2) return "bg-slate-300/20 text-slate-200 border-slate-300/50";
    if (rank === 3) return "bg-orange-400/20 text-orange-300 border-orange-400/50";
    return "bg-white/[0.06] text-slate-300 border-white/15";
  };

  return (
    <div className="bg-transparent rounded-2xl overflow-hidden flex flex-col min-h-[540px] text-slate-100">
      {/* Top Header */}
      <div className="bg-white/[0.04] border-b border-white/10 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[var(--lamp-focus-glow)] border border-[var(--lamp-accent)]/40 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-[var(--lamp-accent)]" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg md:text-xl font-black tracking-tight text-white">
              Bảng Xếp Hạng Thành Tích
            </h2>
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-300 font-medium">
              <span className="font-semibold text-[var(--lamp-glow)]">
                {selectedProgram === "spark" ? "IC3 SPARK" : "IC3 GS6"}
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>{selectedLanguage === "en" ? "Tiếng Anh" : "Tiếng Việt"}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>{selectedLevel}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className="text-slate-400">Ưu tiên đúng nhiều nhất, thời gian nhanh nhất</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
          <button
            type="button"
            onClick={loadLeaderboard}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white text-xs font-bold font-mono transition active:scale-95 cursor-pointer min-h-[40px] disabled:opacity-50"
            title="Tải lại dữ liệu mới nhất"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[var(--lamp-accent)] ${isLoading ? "animate-spin" : ""}`} />
            <span>Làm mới</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="lamp-accent-btn flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase font-mono transition cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại chọn đề</span>
          </button>
        </div>
      </div>

      {/* Filters & Subset Navigation */}
      <div className="p-5 md:p-6 space-y-5 border-b border-white/10 bg-black/15">
        {/* Subset Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {SUBSET_TABS.map((tab) => {
            const count =
              tab.id === "ALL_SUBSETS"
                ? totalRankedCount
                : (rankingsBySubset.get(tab.id)?.length || 0);
            const isActive = activeSubset === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubset(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition flex items-center gap-2 cursor-pointer min-h-[40px] ${
                  isActive
                    ? "lamp-accent-btn font-black shadow-sm"
                    : "bg-white/[0.05] hover:bg-white/[0.10] text-slate-300 hover:text-white border border-white/10"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isActive ? "opacity-90" : "text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên học sinh, lớp, trường..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/12 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[var(--lamp-accent)] transition min-h-[40px]"
            />
          </div>

          {/* Class Filter */}
          <div className="md:col-span-3">
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#161b23] border border-white/12 text-xs text-slate-200 font-semibold focus:outline-none focus:border-[var(--lamp-accent)] transition min-h-[40px] cursor-pointer"
            >
              <option value="all">Tất cả lớp</option>
              {availableClasses.map((cls) => (
                <option key={cls} value={cls}>
                  Lớp {cls}
                </option>
              ))}
            </select>
          </div>

          {/* Mode Segmented Toggle */}
          <div className="md:col-span-3 flex items-center p-1 bg-white/[0.05] border border-white/10 rounded-xl">
            {(
              [
                { id: "all", label: "Tất cả" },
                { id: "testing", label: "Testing" },
                { id: "training", label: "Training" }
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModeFilter(m.id)}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  modeFilter === m.id
                    ? "bg-white/15 text-white shadow-xs"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Best per student toggle */}
          <div className="md:col-span-2 flex justify-end">
            <button
              type="button"
              onClick={() => setBestOnlyPerStudent((prev) => !prev)}
              className={`w-full py-2 px-3 rounded-xl text-xs font-mono font-bold border transition cursor-pointer min-h-[40px] ${
                bestOnlyPerStudent
                  ? "bg-[var(--lamp-focus-glow)] border-[var(--lamp-accent)]/50 text-[var(--lamp-glow)]"
                  : "bg-white/[0.05] border-white/12 text-slate-300 hover:text-white"
              }`}
              title="Lọc mỗi học sinh chỉ giữ 1 thành tích cao nhất ở mỗi subset"
            >
              {bestOnlyPerStudent ? "Top 1 / HS" : "Mọi lượt thi"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 md:p-6 flex-1 space-y-6">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-300">
            <div className="w-8 h-8 rounded-full border-3 border-white/15 border-t-[var(--lamp-accent)] animate-spin" />
            <span className="text-xs font-mono">Đang tổng hợp bảng xếp hạng...</span>
          </div>
        ) : activeSubset === "ALL_SUBSETS" ? (
          /* ================= VIEW 1: OVERVIEW BY EACH SUBSET ================= */
          (() => {
            const populatedSubsets = orderedSubsetKeys.filter(
              (k) => (rankingsBySubset.get(k)?.length || 0) > 0
            );

            if (populatedSubsets.length === 0) {
              return (
                <div className="py-14 px-6 text-center space-y-4 bg-white/[0.03] border border-white/10 rounded-2xl max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto text-slate-400">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-black text-white">
                      Chưa có dữ liệu xếp hạng cho cấp độ này
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      Hãy hoàn thành và nộp bài ở bất kỳ đề nào để trở thành người đầu tiên ghi tên lên bảng xếp hạng.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onBack}
                    className="lamp-accent-btn px-5 py-2.5 rounded-xl text-xs font-black uppercase font-mono cursor-pointer"
                  >
                    Bắt đầu làm bài ngay
                  </button>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {populatedSubsets.map((subKey) => {
                  const list = rankingsBySubset.get(subKey) || [];
                  const top5 = list.slice(0, 5);
                  const myEntry = list.find((e) => isCurrentUserRow(e));
                  const subLabel = subKey === "FULL" ? "Tổng hợp FULL" : subKey;

                  return (
                    <motion.div
                      key={subKey}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white/[0.04] border border-white/12 rounded-2xl overflow-hidden flex flex-col"
                    >
                      {/* Subset Header */}
                      <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-white/[0.03]">
                        <div className="space-y-0.5">
                          <h3 className="text-base font-black text-white tracking-tight">
                            {subLabel}
                          </h3>
                          <div className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[var(--lamp-accent)]" />
                            <span className="tabular-nums">{list.length} học sinh xếp hạng</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveSubset(subKey)}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-[var(--lamp-focus-glow)] border border-white/12 hover:border-[var(--lamp-accent)]/50 text-xs font-mono font-bold text-slate-200 hover:text-[var(--lamp-glow)] flex items-center gap-1 transition cursor-pointer"
                        >
                          <span>Chi tiết</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Top 5 Rows */}
                      <div className="divide-y divide-white/8 flex-1">
                        {top5.map((entry) => {
                          const isMe = isCurrentUserRow(entry);
                          return (
                            <div
                              key={entry.id}
                              className={`px-5 py-3 flex items-center justify-between gap-3 transition ${
                                isMe ? "bg-[var(--lamp-focus-glow)]" : "hover:bg-white/[0.03]"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`w-7 h-7 rounded-lg border text-xs font-black font-mono tabular-nums flex items-center justify-center shrink-0 ${getRankBadgeClasses(
                                    entry.rank
                                  )}`}
                                >
                                  {entry.rank}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-sm font-bold text-white truncate flex items-center gap-1.5">
                                    <span className="truncate">{entry.studentName}</span>
                                    {isMe && (
                                      <span className="text-[10px] font-mono font-black text-[var(--lamp-glow)]">
                                        (Bạn)
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-slate-400 truncate flex items-center gap-1.5">
                                    <span>{entry.className || "—"}</span>
                                    {entry.school && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="truncate">{entry.school}</span>
                                      </>
                                    )}
                                    {entry.attemptsCount > 1 && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="tabular-nums">{entry.attemptsCount} lượt</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="text-right shrink-0 space-y-0.5">
                                <div className="text-sm font-black font-mono tabular-nums text-emerald-300">
                                  {entry.correctCount}/{entry.totalCount}{" "}
                                  <span className="text-xs text-slate-300 font-bold">
                                    ({entry.scorePercent}%)
                                  </span>
                                </div>
                                <div className="text-xs font-mono tabular-nums text-slate-400 flex items-center justify-end gap-1">
                                  <Clock className="w-3 h-3 text-[var(--lamp-accent)]" />
                                  <span>{formatDuration(entry.timeTaken)}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Show user's own rank footer if outside Top 5 */}
                      {myEntry && myEntry.rank > 5 && (
                        <div className="px-5 py-2.5 border-t border-[var(--lamp-accent)]/30 bg-[var(--lamp-focus-glow)] flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-200 font-bold">
                            Hạng của bạn: <strong className="text-[var(--lamp-glow)]">#{myEntry.rank}</strong>
                          </span>
                          <span className="text-slate-200 tabular-nums">
                            {myEntry.correctCount}/{myEntry.totalCount} ({myEntry.scorePercent}%) · {formatDuration(myEntry.timeTaken)}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            );
          })()
        ) : (
          /* ================= VIEW 2: FULL RANKING FOR SELECTED SUBSET ================= */
          <div className="space-y-6">
            {/* Personal Best Banner */}
            {currentUserBestInActiveSubset && (
              <div className="bg-[var(--lamp-focus-glow)] border border-[var(--lamp-accent)]/40 rounded-2xl px-5 py-3.5 flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-[var(--lamp-accent)] shrink-0" />
                  <div className="text-xs sm:text-sm text-slate-100">
                    Thành tích của bạn ở{" "}
                    <strong className="text-white">
                      {activeSubset === "FULL" ? "Tổng hợp FULL" : activeSubset}
                    </strong>
                    : đang xếp hạng{" "}
                    <strong className="text-[var(--lamp-glow)] font-mono tabular-nums">
                      #{currentUserBestInActiveSubset.rank} / {activeSubsetEntries.length}
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm font-mono font-bold tabular-nums text-white">
                  <span className="text-emerald-300">
                    {currentUserBestInActiveSubset.correctCount}/{currentUserBestInActiveSubset.totalCount} ({currentUserBestInActiveSubset.scorePercent}%)
                  </span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className="flex items-center gap-1 text-slate-200">
                    <Clock className="w-3.5 h-3.5 text-[var(--lamp-accent)]" />
                    {formatDuration(currentUserBestInActiveSubset.timeTaken)}
                  </span>
                </div>
              </div>
            )}

            {activeSubsetEntries.length === 0 ? (
              <div className="py-14 px-6 text-center space-y-4 bg-white/[0.03] border border-white/10 rounded-2xl max-w-xl mx-auto">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto text-slate-400">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-white">
                    Chưa có kết quả cho đề {activeSubset === "FULL" ? "Tổng hợp FULL" : activeSubset}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Hoàn thành bài làm ở đề này để ghi nhận điểm số và thời gian nhanh nhất.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBack}
                  className="lamp-accent-btn px-5 py-2.5 rounded-xl text-xs font-black uppercase font-mono cursor-pointer"
                >
                  Quay lại làm bài
                </button>
              </div>
            ) : (
              <>
                {/* Top 3 Podium Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeSubsetEntries.slice(0, 3).map((entry) => {
                    const isFirst = entry.rank === 1;
                    const isSecond = entry.rank === 2;
                    const podiumStyle = isFirst
                      ? "border-amber-400/55 bg-amber-500/10"
                      : isSecond
                        ? "border-slate-300/40 bg-white/[0.05]"
                        : "border-orange-400/40 bg-orange-500/10";
                    const medalColor = isFirst
                      ? "text-amber-300"
                      : isSecond
                        ? "text-slate-200"
                        : "text-orange-300";

                    return (
                      <div
                        key={entry.id}
                        className={`rounded-2xl border p-5 space-y-3 ${podiumStyle}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className={`flex items-center gap-2 font-mono font-black text-sm ${medalColor}`}>
                            {isFirst ? <Trophy className="w-5 h-5" /> : <Medal className="w-5 h-5" />}
                            <span>HẠNG #{entry.rank}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-400 uppercase">
                            {entry.mode === "testing" ? "Testing" : "Training"}
                          </span>
                        </div>

                        <div className="space-y-0.5">
                          <div className="text-base font-black text-white truncate">
                            {entry.studentName}
                            {isCurrentUserRow(entry) && (
                              <span className="ml-1.5 text-xs font-mono text-[var(--lamp-glow)]">(Bạn)</span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {entry.className || "—"}
                            {entry.school ? ` · ${entry.school}` : ""}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono tabular-nums">
                          <span className="font-black text-emerald-300 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {entry.correctCount}/{entry.totalCount} ({entry.scorePercent}%)
                          </span>
                          <span className="font-bold text-slate-200 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[var(--lamp-accent)]" />
                            {formatDuration(entry.timeTaken)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Full Ranked Table */}
                <div className="bg-white/[0.03] border border-white/12 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm text-slate-200">
                      <thead className="bg-white/[0.05] text-[11px] font-black uppercase font-mono text-slate-400 border-b border-white/10">
                        <tr>
                          <th className="py-3 px-4 w-16">Hạng</th>
                          <th className="py-3 px-4">Học sinh</th>
                          <th className="py-3 px-4">Lớp / Trường</th>
                          <th className="py-3 px-4">Chế độ</th>
                          <th className="py-3 px-4">Kết quả đúng</th>
                          <th className="py-3 px-4">Thời gian</th>
                          <th className="py-3 px-4">Ngày nộp</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8">
                        {activeSubsetEntries.map((entry) => {
                          const isMe = isCurrentUserRow(entry);
                          return (
                            <tr
                              key={entry.id}
                              className={`transition ${
                                isMe
                                  ? "bg-[var(--lamp-focus-glow)]"
                                  : "hover:bg-white/[0.03]"
                              }`}
                            >
                              <td className="py-3 px-4">
                                <span
                                  className={`w-7 h-7 rounded-lg border text-xs font-black font-mono tabular-nums inline-flex items-center justify-center ${getRankBadgeClasses(
                                    entry.rank
                                  )}`}
                                >
                                  {entry.rank}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-bold text-white flex items-center gap-1.5">
                                  <span>{entry.studentName}</span>
                                  {isMe && (
                                    <span className="text-[11px] font-mono font-black text-[var(--lamp-glow)]">
                                      (Bạn)
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs font-mono text-slate-400">
                                  @{entry.username}
                                  {entry.attemptsCount > 1 && ` · ${entry.attemptsCount} lượt`}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-semibold text-slate-200">
                                  {entry.className || "—"}
                                </div>
                                <div className="text-xs text-slate-400">
                                  {entry.school || "—"}
                                </div>
                              </td>
                              <td className="py-3 px-4 font-mono text-xs uppercase text-slate-300">
                                {entry.mode === "testing" ? "Testing" : "Training"}
                              </td>
                              <td className="py-3 px-4 font-mono tabular-nums">
                                <span className="font-black text-emerald-300">
                                  {entry.correctCount}/{entry.totalCount}
                                </span>{" "}
                                <span className="text-xs text-slate-300 font-bold">
                                  ({entry.scorePercent}%)
                                </span>
                              </td>
                              <td className="py-3 px-4 font-mono font-bold tabular-nums text-white">
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5 text-[var(--lamp-accent)]" />
                                  {formatDuration(entry.timeTaken)}
                                </span>
                              </td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-400 tabular-nums">
                                {formatShortDate(entry.timestamp)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
