import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Eye,
  Heart,
  Layers3,
  MousePointerClick,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { ChartRange, Reel } from "../data";
import { CHART_DATA, engagementRate, formatCompact, formatFull } from "../data";
import { PerformanceChart } from "../components/PerformanceChart";
import type { ReelAction } from "../components/ReelCard";
import { StatusPill } from "../components/ui";
import { cn } from "../utils/cn";

interface AnalyticsProps {
  reels: Reel[];
  onReelAction: (reel: Reel, action: ReelAction) => void;
  onExport: () => void;
}

const categoryColors: Record<string, string> = {
  "Thời trang": "#EC5A3C",
  "Ẩm thực": "#D9A249",
  "Du lịch": "#5A7CA8",
  "Nhà cửa": "#648B76",
  "Sức khỏe": "#A5758C",
  "Làm đẹp": "#D38B9E",
  "Công nghệ": "#8D7CA8",
  "Thủ công": "#B08A64",
};

export function Analytics({ reels, onReelAction, onExport }: AnalyticsProps) {
  const [range, setRange] = useState<ChartRange>("30d");
  const [metric, setMetric] = useState<"views" | "interactions">("views");

  const totalViews = reels.reduce((sum, reel) => sum + reel.views, 0);
  const totalInteractions = reels.reduce(
    (sum, reel) => sum + reel.likes + reel.comments + reel.shares,
    0,
  );
  const avgViews = reels.length ? totalViews / reels.length : 0;
  const avgEngagement = reels.length
    ? reels.reduce((sum, reel) => sum + engagementRate(reel), 0) / reels.length
    : 0;

  const categoryStats = useMemo(() => {
    const grouped = new Map<string, { views: number; count: number }>();
    reels.forEach((reel) => {
      const current = grouped.get(reel.category) ?? { views: 0, count: 0 };
      grouped.set(reel.category, {
        views: current.views + reel.views,
        count: current.count + 1,
      });
    });
    return [...grouped.entries()]
      .map(([name, value]) => ({
        name,
        ...value,
        color: categoryColors[name] ?? "#9A958B",
      }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 6);
  }, [reels]);

  const maxCategoryViews = Math.max(...categoryStats.map((item) => item.views), 1);
  const sortedReels = [...reels].sort((a, b) => b.views - a.views);
  const data = CHART_DATA[range];
  const currentTotal = data.views.reduce((sum, value) => sum + value, 0);
  const previousTotal = data.previous.reduce((sum, value) => sum + value, 0);
  const delta = ((currentTotal - previousTotal) / previousTotal) * 100;
  const peakIndex = (data.views as readonly number[]).reduce(
    (best, value, index) => (value > data.views[best] ? index : best),
    0,
  );

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              Báo cáo hiệu suất
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="flex items-center gap-1 text-[9px] font-medium text-sage">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Đang cập nhật
            </span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            Phân tích
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Hiểu điều gì giữ người xem ở lại và điều gì tạo ra tương tác.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-none">
            <select
              value={range}
              onChange={(event) => setRange(event.target.value as ChartRange)}
              className="h-9 w-full appearance-none rounded-[10px] border border-line bg-white pl-3 pr-8 text-[10px] font-semibold text-[#5f5b54] outline-none transition hover:border-[#d6d0c4]"
              aria-label="Chọn khoảng thời gian"
            >
              <option value="7d">7 ngày qua</option>
              <option value="30d">30 ngày qua</option>
              <option value="90d">90 ngày qua</option>
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8f8a81]"
            />
          </div>
          <button
            onClick={onExport}
            className="flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[10px] font-semibold text-[#5f5b54] transition hover:border-[#d6d0c4] hover:text-ink"
          >
            <ArrowDownToLine size={13} />
            <span className="hidden sm:inline">Xuất CSV</span>
          </button>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Tổng lượt xem",
            value: formatCompact(totalViews),
            delta: "+8,5%",
            icon: Eye,
            bg: "bg-coral-soft",
            color: "text-coral-dark",
            note: "so với tháng trước",
          },
          {
            label: "Lượt xem trung bình",
            value: formatCompact(Math.round(avgViews)),
            delta: "+6,8%",
            icon: BarChart3,
            bg: "bg-blueprint-soft",
            color: "text-blueprint",
            note: "mỗi reel",
          },
          {
            label: "Tổng tương tác",
            value: formatCompact(totalInteractions),
            delta: "+8,2%",
            icon: Heart,
            bg: "bg-sage-soft",
            color: "text-sage",
            note: "so với tháng trước",
          },
          {
            label: "Tỷ lệ tương tác",
            value: `${avgEngagement.toFixed(1).replace(".", ",")}%`,
            delta: "+1,4%",
            icon: MousePointerClick,
            bg: "bg-butter-soft",
            color: "text-[#a5772d]",
            note: "so với tháng trước",
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-[16px] border border-line bg-white p-4">
            <div className="flex items-center justify-between">
              <span
                className={cn("flex h-7 w-7 items-center justify-center rounded-lg", stat.bg, stat.color)}
              >
                <stat.icon size={14} />
              </span>
              <span className="flex items-center gap-0.5 rounded-[4px] bg-sage-soft px-1 py-[1px] text-[8px] font-bold text-sage">
                <TrendingUp size={7.5} />
                {stat.delta}
              </span>
            </div>
            <p className="mt-3 text-[22px] font-bold leading-none tracking-[-0.9px] text-ink">
              {stat.value}
            </p>
            <div className="mt-2 flex items-center justify-between gap-1">
              <p className="text-[9px] font-medium text-[#7d786f]">{stat.label}</p>
              <p className="text-[7.5px] text-[#aaa59b]">{stat.note}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="rounded-[17px] border border-line bg-white p-4 sm:p-[18px] xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                Xu hướng hiệu suất
              </h2>
              <p className="mt-0.5 text-[9px] text-[#918c83]">
                {data.label} · So sánh với {data.previousLabel}
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-[#f6f3ed] p-1">
              {(["7d", "30d", "90d"] as ChartRange[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setRange(option)}
                  className={cn(
                    "rounded-[6px] px-2 py-1 text-[8px] font-semibold transition",
                    range === option
                      ? "bg-white text-ink shadow-sm"
                      : "text-[#918c82] hover:text-ink",
                  )}
                >
                  {option === "7d" ? "7 ngày" : option === "30d" ? "30 ngày" : "90 ngày"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <p className="text-[26px] font-bold leading-none tracking-[-1.2px] text-ink">
                  {formatFull(currentTotal)}
                </p>
                <span className="flex items-center gap-0.5 rounded-[4px] bg-sage-soft px-1.5 py-0.5 text-[8.5px] font-bold text-sage">
                  <TrendingUp size={8} /> +{delta.toFixed(1).replace(".", ",")}%
                </span>
              </div>
              <p className="mt-1 text-[8.5px] text-[#a09b91]">
                Tổng lượt xem trong {data.label.toLowerCase()}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 rounded-full bg-coral" />
                <span className="text-[8px] font-medium text-[#77736a]">Kỳ này</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 rounded-full border-t border-dashed border-[#bdb8ae]" />
                <span className="text-[8px] font-medium text-[#99948a]">Kỳ trước</span>
              </div>
              <select
                value={metric}
                onChange={(event) => setMetric(event.target.value as "views" | "interactions")}
                className="h-7 rounded-md border border-line bg-white px-2 text-[8px] font-semibold text-[#69655d] outline-none"
                aria-label="Chọn chỉ số"
              >
                <option value="views">Lượt xem</option>
                <option value="interactions">Tương tác</option>
              </select>
            </div>
          </div>

          <div className="mt-2">
            <PerformanceChart
              range={range}
              metric={metric}
              height={280}
              idPrefix="analytics"
              color={metric === "views" ? "#EC5A3C" : "#648B76"}
            />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#f1ede5] pt-3">
            <p className="text-[8.5px] text-[#9a958b]">
              Điểm cao nhất ghi nhận vào{" "}
              <span className="font-semibold text-[#5f5b54]">
                {data.labels[peakIndex]}
              </span>
            </p>
            <span className="flex items-center gap-1 text-[8.5px] font-medium text-sage">
              <ArrowUpRight size={10} /> Hiệu suất ổn định
            </span>
          </div>
        </section>

        <section className="flex flex-col rounded-[17px] border border-line bg-white p-4 sm:p-[18px] xl:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                Danh mục hiệu quả
              </h2>
              <p className="mt-0.5 text-[9px] text-[#918c83]">Theo tổng lượt xem</p>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f6f2ea] text-[#8f8a81]">
              <Layers3 size={12} />
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            {categoryStats.map((item, index) => {
              return (
                <div key={item.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#f7f4ee] text-[7.5px] font-bold text-[#8f8a81]">
                        {index + 1}
                      </span>
                      <span className="truncate text-[9.5px] font-medium text-[#5f5b54]">
                        {item.name}
                      </span>
                      <span className="text-[7.5px] text-[#ada89e]">{item.count} reel</span>
                    </div>
                    <span className="text-[9px] font-semibold text-ink">
                      {formatCompact(item.views)}
                    </span>
                  </div>
                  <div className="h-[5px] overflow-hidden rounded-full bg-[#f3efe7]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${Math.max((item.views / maxCategoryViews) * 100, 3)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto pt-4">
            <div className="rounded-xl border border-[#eadfcd] bg-[#fbf5e9] p-3">
              <div className="flex items-center gap-1.5">
                <Sparkles size={11} className="text-butter" />
                <p className="text-[9px] font-semibold text-[#6e5c41]">Gợi ý cho bạn</p>
              </div>
              <p className="mt-1 text-[8px] leading-relaxed text-[#8f8069]">
                {categoryStats[0]?.name ?? "Nội dung"} đang mang lại{" "}
                <strong className="font-semibold text-[#6e5c41]">
                  {Math.round(
                    ((categoryStats[0]?.views ?? 0) / Math.max(totalViews, 1)) * 100,
                  )}
                  %
                </strong>{" "}
                lượt xem. Hãy thử nhúng thêm 2–3 reel cùng chủ đề trong tuần này.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-[17px] border border-line bg-white">
        <div className="flex flex-col gap-2 border-b border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-[18px]">
          <div>
            <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
              Hiệu suất từng reel
            </h2>
            <p className="mt-0.5 text-[9px] text-[#918c83]">
              Xếp hạng theo tổng lượt xem · {reels.length} reel
            </p>
          </div>
          <button
            onClick={onExport}
            className="flex h-7 w-fit items-center gap-1 text-[8.5px] font-semibold text-[#6f6b63] transition hover:text-coral-dark"
          >
            Tải báo cáo đầy đủ <ArrowRight size={10} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-[#fbfaf7]">
                {[
                  { label: "Reel", className: "w-[38%]" },
                  { label: "Danh mục", className: "w-[13%]" },
                  { label: "Lượt xem", className: "w-[13%]" },
                  { label: "Tương tác", className: "w-[13%]" },
                  { label: "Tỷ lệ", className: "w-[10%]" },
                  { label: "Trạng thái", className: "w-[13%]" },
                ].map((head) => (
                  <th
                    key={head.label}
                    className={cn(
                      "px-4 py-2.5 text-[7.5px] font-semibold uppercase tracking-[0.8px] text-[#9d988e] first:pl-[18px]",
                      head.className,
                    )}
                  >
                    {head.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedReels.map((reel, index) => (
                <tr
                  key={reel.id}
                  onClick={() => onReelAction(reel, "open")}
                  className="group cursor-pointer border-b border-[#f2eee7] transition last:border-0 hover:bg-[#fbf8f2]"
                >
                  <td className="px-4 py-2.5 pl-[18px]">
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 shrink-0 text-[8.5px] font-semibold text-[#b2ada3]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="relative h-10 w-8 shrink-0 overflow-hidden rounded-[6px]">
                        <img src={reel.thumbnail} alt="" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 bg-ink/10" />
                      </div>
                      <div className="min-w-0">
                        <p className="max-w-[260px] truncate text-[9.5px] font-semibold text-[#413e38] transition group-hover:text-coral-dark">
                          {reel.title}
                        </p>
                        <p className="mt-0.5 text-[8px] text-[#a09b91]">@{reel.handle}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="flex w-fit items-center gap-1 rounded-md bg-[#f6f3ed] px-1.5 py-0.5 text-[8px] font-medium text-[#77736a]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: categoryColors[reel.category] ?? "#9A958B" }}
                      />
                      {reel.category}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[9px] font-semibold text-[#4d4a43]">
                    {formatCompact(reel.views)}
                  </td>
                  <td className="px-4 py-2.5 text-[9px] text-[#77736a]">
                    {formatCompact(reel.likes + reel.comments + reel.shares)}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-[9px] font-semibold text-sage">
                      {engagementRate(reel).toFixed(1).replace(".", ",")}%
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <StatusPill status={reel.status} short className="px-2 py-0.5 text-[7.5px]" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 sm:px-[18px]">
          <p className="text-[8px] text-[#a09b91]">
            Hiển thị {sortedReels.length} reel · Dữ liệu công khai từ Facebook
          </p>
          <span className="flex items-center gap-1 text-[8px] font-medium text-sage">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" /> Đã đồng bộ
          </span>
        </div>
      </section>
    </div>
  );
}
