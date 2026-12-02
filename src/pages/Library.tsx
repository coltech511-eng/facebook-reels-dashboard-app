import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  Bookmark,
  ChevronDown,
  Clapperboard,
  Grid2X2,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type { Reel } from "../data";
import { engagementRate } from "../data";
import { ReelCard } from "../components/ReelCard";
import type { ReelAction } from "../components/ReelCard";
import { cn } from "../utils/cn";

interface LibraryProps {
  reels: Reel[];
  onAddReel: () => void;
  onReelAction: (reel: Reel, action: ReelAction) => void;
  onToast: (message: string) => void;
}

const categories = [
  "Tất cả",
  "Thời trang",
  "Ẩm thực",
  "Du lịch",
  "Nhà cửa",
  "Sức khỏe",
  "Làm đẹp",
  "Công nghệ",
  "Thủ công",
];

type StatusFilter = "all" | "active" | "paused";
type SortMode = "newest" | "views" | "engagement" | "az";

export function Library({ reels, onAddReel, onReelAction, onToast }: LibraryProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sort, setSort] = useState<SortMode>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = reels.filter((reel) => {
      const matchesQuery =
        !q ||
        [reel.title, reel.creator, reel.handle, reel.category].some((value) =>
          value.toLowerCase().includes(q),
        );
      const matchesCategory = category === "Tất cả" || reel.category === category;
      const matchesStatus = status === "all" || reel.status === status;
      const matchesFavorite = !favoritesOnly || reel.isFavorite;
      return matchesQuery && matchesCategory && matchesStatus && matchesFavorite;
    });

    return [...result].sort((a, b) => {
      if (sort === "views") return b.views - a.views;
      if (sort === "engagement") return engagementRate(b) - engagementRate(a);
      if (sort === "az") return a.title.localeCompare(b.title, "vi");
      return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
    });
  }, [reels, query, category, status, favoritesOnly, sort]);

  const categoriesWithCount = categories.map((name) => ({
    name,
    count: name === "Tất cả" ? reels.length : reels.filter((reel) => reel.category === name).length,
  }));

  const hasFilters =
    query.trim() !== "" || category !== "Tất cả" || status !== "all" || favoritesOnly;

  const resetFilters = () => {
    setQuery("");
    setCategory("Tất cả");
    setStatus("all");
    setFavoritesOnly(false);
  };

  const copyCollectionCode = () => {
    const code = filtered
      .map(
        (reel) =>
          `<iframe src="https://www.facebook.com/plugins/video.php?height=720&href=${encodeURIComponent(reel.url)}&show_text=false&width=400" width="400" height="720" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>`,
      )
      .join("\n\n");
    navigator.clipboard
      .writeText(code)
      .then(() => onToast(`Đã sao chép mã nhúng của ${filtered.length} reel.`))
      .catch(() => onToast("Không thể sao chép. Hãy thử lại."));
  };

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              Nội dung
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="text-[9px] text-[#8f8a81]">Đồng bộ trực tiếp từ Facebook</span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            Thư viện Reels
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Tất cả reel công khai của bạn, được tổ chức trong một nơi.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyCollectionCode}
            className="hidden h-9 items-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[10px] font-semibold text-[#5f5b54] transition hover:border-[#d6d0c4] hover:text-ink sm:flex"
          >
            <ArrowDownToLine size={13} />
            Lấy mã nhúng
          </button>
          <button
            onClick={onAddReel}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-ink px-3.5 text-[10px] font-semibold text-white shadow-[0_2px_8px_rgba(33,31,27,0.14)] transition hover:bg-[#34312a] sm:flex-none"
          >
            <Plus size={14} strokeWidth={2.5} />
            Nhúng reel mới
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Tổng số reel", value: reels.length, hint: "trong thư viện" },
          {
            label: "Đang hiển thị",
            value: reels.filter((reel) => reel.status === "active").length,
            hint: "trên website",
          },
          {
            label: "Đã lưu",
            value: reels.filter((reel) => reel.isFavorite).length,
            hint: "reel yêu thích",
          },
          {
            label: "Bộ sưu tập",
            value: new Set(reels.map((reel) => reel.collectionId)).size,
            hint: "đang sử dụng",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-line bg-white px-3.5 py-3"
          >
            <div>
              <p className="text-[8.5px] font-medium text-[#89857c]">{item.label}</p>
              <p className="mt-1 text-[18px] font-bold leading-none tracking-[-0.6px] text-ink">
                {String(item.value).padStart(2, "0")}
              </p>
            </div>
            <span className="text-[7.5px] text-[#aaa59b]">{item.hint}</span>
          </div>
        ))}
      </div>

      <div className="rounded-[16px] border border-line bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9e998f]"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm theo tiêu đề, người sáng tạo hoặc danh mục..."
              className="h-9 w-full rounded-[9px] border border-line bg-[#fbfaf7] pl-8.5 pr-8 text-[10.5px] text-ink outline-none transition placeholder:text-[#a7a299] focus:border-[#cec8bc] focus:bg-white focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
              style={{ paddingLeft: 34 }}
              aria-label="Tìm trong thư viện reel"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9e998f] hover:text-ink"
                aria-label="Xoá tìm kiếm"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setFavoritesOnly((value) => !value)}
              className={cn(
                "flex h-9 items-center gap-1.5 rounded-[9px] border px-2.5 text-[9px] font-semibold transition",
                favoritesOnly
                  ? "border-coral/30 bg-coral-soft text-coral-dark"
                  : "border-line bg-white text-[#77736a] hover:border-[#d6d0c4] hover:text-ink",
              )}
              aria-pressed={favoritesOnly}
            >
              <Bookmark size={12} fill={favoritesOnly ? "currentColor" : "none"} />
              Đã lưu
            </button>

            <div className="flex h-9 items-center rounded-[9px] border border-line bg-[#fbfaf7] p-0.5">
              {(
                [
                  { key: "all", label: "Tất cả" },
                  { key: "active", label: "Hiển thị" },
                  { key: "paused", label: "Tạm dừng" },
                ] as { key: StatusFilter; label: string }[]
              ).map((option) => (
                <button
                  key={option.key}
                  onClick={() => setStatus(option.key)}
                  className={cn(
                    "h-7 rounded-[6px] px-2 text-[8.5px] font-semibold transition",
                    status === option.key
                      ? "bg-white text-ink shadow-[0_1px_2px_rgba(33,31,27,0.08)]"
                      : "text-[#969188] hover:text-ink",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={11}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8f8a81]"
              />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortMode)}
                className="h-9 appearance-none rounded-[9px] border border-line bg-white pl-7 pr-7 text-[9px] font-semibold text-[#6b675f] outline-none transition hover:border-[#d6d0c4]"
                aria-label="Sắp xếp reel"
              >
                <option value="newest">Mới nhất</option>
                <option value="views">Nhiều lượt xem</option>
                <option value="engagement">Tương tác cao</option>
                <option value="az">Tên A–Z</option>
              </select>
              <ChevronDown
                size={11}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#8f8a81]"
              />
            </div>

            <div className="ml-auto flex h-9 items-center rounded-[9px] border border-line bg-white p-0.5">
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-[6px] transition",
                  view === "grid"
                    ? "bg-[#f1ede5] text-ink"
                    : "text-[#9b968c] hover:text-ink",
                )}
                aria-label="Xem dạng lưới"
                aria-pressed={view === "grid"}
              >
                <Grid2X2 size={12} />
              </button>
              <button
                onClick={() => setView("list")}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-[6px] transition",
                  view === "list"
                    ? "bg-[#f1ede5] text-ink"
                    : "text-[#9b968c] hover:text-ink",
                )}
                aria-label="Xem dạng danh sách"
                aria-pressed={view === "list"}
              >
                <List size={13} />
              </button>
            </div>
          </div>
        </div>

        <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-[#f2eee6] pt-3">
          {categoriesWithCount.map((item) => (
            <button
              key={item.name}
              onClick={() => setCategory(item.name)}
              className={cn(
                "flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[8.5px] font-medium transition",
                category === item.name
                  ? "bg-ink text-white"
                  : "bg-[#f7f4ee] text-[#78746b] hover:bg-[#f0ece4] hover:text-ink",
              )}
            >
              {item.name}
              <span
                className={cn(
                  "rounded-full px-1 text-[7.5px] font-semibold",
                  category === item.name ? "bg-white/15 text-white/80" : "text-[#a29d93]",
                )}
              >
                {item.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-[10px] font-semibold text-[#5f5b54]">
            {filtered.length} reel
            <span className="ml-1 font-normal text-[#9a958b]">
              {hasFilters ? "phù hợp với bộ lọc" : "trong thư viện"}
            </span>
          </p>
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 rounded-full bg-[#ede8df] px-2 py-0.5 text-[8px] font-medium text-[#7a756d] transition hover:bg-[#e4ded4]"
            >
              <X size={8} /> Xoá bộ lọc
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles size={10} className="text-butter" />
          <p className="text-[8px] text-[#9a958b]">
            {reels.filter((reel) => reel.status === "syncing").length || "Tất cả"} reel đã đồng bộ
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[18px] border border-dashed border-[#d9d3c7] bg-white/60 px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2eee6] text-[#9a958b]">
            <Clapperboard size={21} />
          </span>
          <h3 className="mt-3 text-[13px] font-semibold text-ink">Chưa tìm thấy reel phù hợp</h3>
          <p className="mt-1 max-w-[300px] text-[9.5px] leading-relaxed text-muted">
            Thử thay đổi từ khoá hoặc bộ lọc, hay thêm một reel công khai mới vào thư viện.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={resetFilters}
              className="h-8 rounded-lg border border-line bg-white px-3 text-[9px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3]"
            >
              Xoá bộ lọc
            </button>
            <button
              onClick={onAddReel}
              className="flex h-8 items-center gap-1 rounded-lg bg-coral px-3 text-[9px] font-semibold text-white transition hover:bg-coral-dark"
            >
              <Plus size={11} /> Nhúng reel
            </button>
          </div>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filtered.map((reel, index) => (
            <div key={reel.id} className="animate-rise" style={{ animationDelay: `${index * 35}ms` }}>
              <ReelCard reel={reel} onAction={onReelAction} />
            </div>
          ))}
          <button
            onClick={onAddReel}
            className="group flex min-h-[300px] flex-col items-center justify-center rounded-[17px] border border-dashed border-[#d6d0c3] bg-white/45 p-5 text-center transition hover:border-coral/40 hover:bg-coral-soft/30"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-[#98938a] shadow-sm transition group-hover:border-coral/30 group-hover:text-coral">
              <Plus size={18} />
            </span>
            <span className="mt-3 text-[10.5px] font-semibold text-[#625e56] transition group-hover:text-ink">
              Nhúng reel mới
            </span>
            <span className="mt-1 max-w-[140px] text-[8px] leading-relaxed text-[#a09b91]">
              Dán liên kết Facebook công khai để bắt đầu
            </span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((reel, index) => (
            <div key={reel.id} className="animate-rise" style={{ animationDelay: `${index * 30}ms` }}>
              <ReelCard reel={reel} onAction={onReelAction} variant="list" />
            </div>
          ))}
          <button
            onClick={onAddReel}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#d6d0c3] bg-white/45 py-5 text-[9.5px] font-semibold text-[#8b867d] transition hover:border-coral/40 hover:text-coral"
          >
            <Plus size={13} /> Nhúng thêm reel công khai
          </button>
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-2 border-t border-line pt-3 sm:flex-row sm:items-center">
        <p className="text-[8px] text-[#a7a299]">
          Hiển thị {filtered.length} / {reels.length} reel · Cập nhật gần nhất{" "}
          {new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
        </p>
        <div className="flex items-center gap-1.5 text-[8px] text-[#9a958b]">
          <span className="flex h-1.5 w-1.5 rounded-full bg-sage" />
          Mọi reel đều ở chế độ công khai
        </div>
      </div>
    </div>
  );
}
