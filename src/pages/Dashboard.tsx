import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Clock3,
  Eye,
  FolderHeart,
  Heart,
  Layers3,
  MousePointerClick,
  Play,
  Plus,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { ChartRange, Page, Reel } from "../data";
import {
  ACTIVITY,
  CHART_DATA,
  COLLECTIONS,
  engagementRate,
  formatCompact,
  formatFull,
} from "../data";
import { PerformanceChart } from "../components/PerformanceChart";
import { ReelCard } from "../components/ReelCard";
import type { ReelAction } from "../components/ReelCard";
import { Avatar, StatusPill } from "../components/ui";
import { cn } from "../utils/cn";

interface DashboardProps {
  reels: Reel[];
  onAddReel: () => void;
  onReelAction: (reel: Reel, action: ReelAction) => void;
  onNavigate: (page: Page) => void;
  onExport: () => void;
}

function Sparkline({
  data,
  color = "#EC5A3C",
  fill = "#FBE9E3",
}: {
  data: number[];
  color?: string;
  fill?: string;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 96;
      const y = 28 - ((value - min) / Math.max(max - min, 1)) * 23;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 96 32" className="h-7 w-[82px] overflow-visible" aria-hidden="true">
      <polygon points={`0,32 ${points} 96,32`} fill={fill} opacity="0.7" />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatCard({
  label,
  value,
  suffix,
  delta,
  comparison,
  icon: Icon,
  iconClass,
  spark,
  sparkColor,
  sparkFill,
}: {
  label: string;
  value: string;
  suffix?: string;
  delta: string;
  comparison: string;
  icon: typeof Eye;
  iconClass: string;
  spark: number[];
  sparkColor?: string;
  sparkFill?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[17px] border border-line bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dbd5c9] hover:shadow-[0_10px_30px_rgba(33,31,27,0.06)] sm:p-[18px]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={cn("flex h-7 w-7 items-center justify-center rounded-[9px]", iconClass)}>
            <Icon size={14} strokeWidth={2} />
          </span>
          <p className="text-[10.5px] font-medium text-[#7d786f]">{label}</p>
        </div>
        <ArrowUpRight
          size={14}
          className="hidden translate-y-0.5 text-[#c5c0b6] opacity-0 transition group-hover:opacity-100 sm:block"
        />
      </div>
      <div className="mt-3.5 flex items-end justify-between gap-1">
        <div className="min-w-0">
          <p className="truncate text-[25px] font-bold leading-none tracking-[-1.2px] text-ink sm:text-[27px]">
            {value}
            {suffix && (
              <span className="ml-0.5 text-[14px] font-semibold tracking-[-0.4px] text-[#6f6b63]">
                {suffix}
              </span>
            )}
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="flex items-center gap-0.5 rounded-[4px] bg-sage-soft px-1 py-[1px] text-[8.5px] font-bold text-sage">
              <TrendingUp size={8} strokeWidth={2.5} />
              {delta}
            </span>
            <span className="truncate text-[8px] text-[#a19d94]">{comparison}</span>
          </div>
        </div>
        <span className="hidden shrink-0 sm:block">
          <Sparkline data={spark} color={sparkColor} fill={sparkFill} />
        </span>
      </div>
    </div>
  );
}

function CollectionBreakdown({
  reels,
  onNavigate,
}: {
  reels: Reel[];
  onNavigate: (page: Page) => void;
}) {
  const stats = COLLECTIONS.map((collection) => {
    const items = reels.filter((reel) => reel.collectionId === collection.id);
    return {
      ...collection,
      count: items.length,
      views: items.reduce((total, reel) => total + reel.views, 0),
    };
  })
    .filter((collection) => collection.views > 0)
    .sort((a, b) => b.views - a.views);

  const total = stats.reduce((sum, item) => sum + item.views, 0);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex h-full flex-col rounded-[17px] border border-line bg-white p-4 sm:p-[18px]">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">Phân bổ lượt xem</h2>
          <p className="mt-0.5 text-[9.5px] text-muted">Theo bộ sưu tập nội dung</p>
        </div>
        <button
          onClick={() => onNavigate("collections")}
          className="flex h-7 items-center gap-1 rounded-md border border-line px-2 text-[9px] font-semibold text-[#68645c] transition hover:bg-cream hover:text-ink"
        >
          Quản lý
          <ArrowRight size={10} />
        </button>
      </div>

      <div className="my-auto flex items-center justify-center gap-4 py-5 sm:gap-6">
        <div className="relative h-[126px] w-[126px] shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={radius} fill="none" stroke="#f3efe7" strokeWidth="13" />
            {stats.map((item) => {
              const fraction = total ? item.views / total : 0;
              const length = fraction * circumference;
              const dashOffset = -offset;
              offset += length;
              return (
                <circle
                  key={item.id}
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.max(length - 4, 1)} ${circumference}`}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700"
                >
                  <title>
                    {item.name}: {formatCompact(item.views)} lượt xem
                  </title>
                </circle>
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[18px] font-bold tracking-[-0.7px] text-ink">
              {formatCompact(total)}
            </span>
            <span className="mt-0.5 text-[8px] text-[#928d83]">lượt xem</span>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-[9px]">
          {stats.slice(0, 5).map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-[2.5px]"
                style={{ backgroundColor: item.color }}
              />
              <span className="min-w-0 flex-1 truncate text-[9.5px] font-medium text-[#5f5b54]">
                {item.name}
              </span>
              <span className="text-[9px] font-semibold text-ink">
                {total ? Math.round((item.views / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-[#f8f5ee] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-sage shadow-sm">
            <Layers3 size={11} />
          </span>
          <div>
            <p className="text-[9px] font-semibold text-ink">5 bộ sưu tập</p>
            <p className="text-[8px] text-muted">{reels.length} reel đang được quản lý</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate("collections")}
          className="text-[8.5px] font-semibold text-coral-dark hover:underline"
        >
          Xem tất cả →
        </button>
      </div>
    </div>
  );
}

function ActivityFeed({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const activityIcons = {
    embed: Play,
    sync: Sparkles,
    comment: MousePointerClick,
    share: FolderHeart,
  };

  return (
    <div className="flex h-full flex-col rounded-[17px] border border-line bg-white p-4 sm:p-[18px]">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">Hoạt động gần đây</h2>
        <span className="flex items-center gap-1 text-[8.5px] font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          Trực tiếp
        </span>
      </div>
      <div className="divide-y divide-[#f1ede5]">
        {ACTIVITY.map((item) => {
          const Icon = activityIcons[item.type as keyof typeof activityIcons] ?? Clock3;
          return (
            <div key={item.id} className="flex items-start gap-2.5 py-3">
              <div className="relative shrink-0">
                <Avatar initials={item.initials} color={item.color} size="sm" />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-[14px] w-[14px] items-center justify-center rounded-full bg-white text-[#818078] shadow-sm ring-1 ring-[#f1ede5]">
                  <Icon size={7.5} />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9.7px] leading-[1.55] text-[#77736a]">
                  <strong className="font-semibold text-ink">{item.person}</strong> {item.action}{" "}
                  <span className="font-medium text-[#4f4c46]">{item.target}</span>
                </p>
                <p className="mt-0.5 text-[8px] text-[#a09b91]">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => onNavigate("activity")}
        className="mt-auto flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-line text-[9px] font-semibold text-[#66625a] transition hover:bg-cream hover:text-ink"
      >
        Xem nhật ký đầy đủ
        <ArrowRight size={10} />
      </button>
    </div>
  );
}

export function Dashboard({
  reels,
  onAddReel,
  onReelAction,
  onNavigate,
  onExport,
}: DashboardProps) {
  const [range, setRange] = useState<ChartRange>("30d");
  const [metric, setMetric] = useState<"views" | "interactions">("views");

  const totalViews = reels.reduce((sum, reel) => sum + reel.views, 0);
  const totalInteractions = reels.reduce(
    (sum, reel) => sum + reel.likes + reel.comments + reel.shares,
    0,
  );
  const activeReels = reels.filter((reel) => reel.status === "active");
  const avgEngagement = activeReels.length
    ? activeReels.reduce((sum, reel) => sum + engagementRate(reel), 0) / activeReels.length
    : 0;
  const topReels = useMemo(
    () =>
      [...reels]
        .filter((reel) => reel.status === "active")
        .sort((a, b) => b.views - a.views)
        .slice(0, 3),
    [reels],
  );

  const currentChart = CHART_DATA[range];
  const chartValues: number[] = [...currentChart.views];
  const chartPrevious: number[] = [...currentChart.previous];
  const chartTotal = chartValues.reduce((sum, value) => sum + value, 0);
  const chartPrevTotal = chartPrevious.reduce((sum, value) => sum + value, 0);
  const chartDelta = ((chartTotal - chartPrevTotal) / chartPrevTotal) * 100;

  const today = new Date();
  const formattedDate = `Thứ ${["nhật", "hai", "ba", "tư", "năm", "sáu", "bảy"][today.getDay()]}, ${today.getDate()} tháng ${today.getMonth() + 1}`;
  const greetingHour = today.getHours();
  const greeting =
    greetingHour < 11 ? "Chào buổi sáng" : greetingHour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              {formattedDate}
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="flex items-center gap-1 text-[9px] font-medium text-sage">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Dữ liệu đã đồng bộ
            </span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            {greeting}, Minh Anh <span className="inline-block origin-bottom-right">👋</span>
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Đây là bức tranh tổng thể về những reel bạn đang lan toả.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onExport}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[10px] font-semibold text-[#5f5b54] transition hover:border-[#d6d0c4] hover:text-ink sm:flex-none"
          >
            <ArrowDownToLine size={13} />
            <span className="hidden xs:inline sm:inline">Xuất báo cáo</span>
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

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Chỉ số tổng quan">
        <StatCard
          label="Tổng lượt xem"
          value={formatCompact(totalViews)}
          delta="+12,5%"
          comparison="so với tháng trước"
          icon={Eye}
          iconClass="bg-coral-soft text-coral-dark"
          spark={[22, 26, 23, 30, 28, 36, 33, 42, 46]}
          sparkColor="#EC5A3C"
          sparkFill="#FBE9E3"
        />
        <StatCard
          label="Tổng tương tác"
          value={formatCompact(totalInteractions)}
          delta="+8,2%"
          comparison="so với tháng trước"
          icon={Heart}
          iconClass="bg-sage-soft text-sage"
          spark={[18, 24, 21, 26, 25, 30, 28, 35, 33]}
          sparkColor="#648B76"
          sparkFill="#E9F1EC"
        />
        <StatCard
          label="Reel đang hiển thị"
          value={String(activeReels.length).padStart(2, "0")}
          delta="+2"
          comparison="trong tuần này"
          icon={Clapperboard}
          iconClass="bg-blueprint-soft text-blueprint"
          spark={[14, 14, 16, 15, 19, 20, 21, 22, 24]}
          sparkColor="#5A7CA8"
          sparkFill="#EAF0F7"
        />
        <StatCard
          label="Tỷ lệ tương tác"
          value={avgEngagement.toFixed(1).replace(".", ",")}
          suffix="%"
          delta="+1,4%"
          comparison="so với tháng trước"
          icon={Users}
          iconClass="bg-butter-soft text-[#a5772d]"
          spark={[26, 24, 28, 25, 31, 29, 32, 30, 35]}
          sparkColor="#D9A249"
          sparkFill="#FBF1DE"
        />
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="rounded-[17px] border border-line bg-white p-4 sm:p-[18px] xl:col-span-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                  Hiệu suất nội dung
                </h2>
                <span className="rounded-full border border-line bg-[#faf8f3] px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.8px] text-[#918c82]">
                  Facebook Reels
                </span>
              </div>
              <p className="mt-0.5 text-[9.5px] text-muted">
                Theo dõi lượt xem và mức độ tương tác của các reel công khai.
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-[#f6f3ed] p-1">
              {(["7d", "30d", "90d"] as ChartRange[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setRange(option)}
                  className={cn(
                    "rounded-[6px] px-2.5 py-1 text-[8.5px] font-semibold transition",
                    range === option
                      ? "bg-white text-ink shadow-[0_1px_3px_rgba(33,31,27,0.08)]"
                      : "text-[#918c82] hover:text-ink",
                  )}
                >
                  {option === "7d" ? "7 ngày" : option === "30d" ? "30 ngày" : "90 ngày"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-end gap-2.5">
              <div>
                <p className="text-[24px] font-bold leading-none tracking-[-1.1px] text-ink">
                  {metric === "views" ? formatCompact(chartTotal) : formatCompact(chartTotal * 0.088)}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="flex items-center gap-0.5 rounded-[4px] bg-sage-soft px-1 py-[1px] text-[8px] font-bold text-sage">
                    <TrendingUp size={7.5} />
                    +{chartDelta.toFixed(1).replace(".", ",")}%
                  </span>
                  <span className="text-[8px] text-[#a19d94]">so với kỳ trước</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 rounded-full bg-coral" />
                <span className="text-[8.5px] font-medium text-[#77736a]">
                  {metric === "views" ? "Lượt xem" : "Tương tác"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-4 rounded-full border-t border-dashed border-[#bdb8ae]" />
                <span className="text-[8.5px] font-medium text-[#99948a]">Kỳ trước</span>
              </div>
              <div className="relative">
                <select
                  value={metric}
                  onChange={(event) =>
                    setMetric(event.target.value as "views" | "interactions")
                  }
                  className="h-7 appearance-none rounded-md border border-line bg-white pl-2 pr-6 text-[8.5px] font-semibold text-[#69655d] outline-none transition hover:border-[#d5cfc3]"
                  aria-label="Chọn chỉ số biểu đồ"
                >
                  <option value="views">Lượt xem</option>
                  <option value="interactions">Tương tác</option>
                </select>
                <ChevronDown
                  size={10}
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
          </div>

          <div className="mt-2">
            <PerformanceChart
              range={range}
              metric={metric}
              height={214}
              compact
              idPrefix="dashboard"
            />
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1ede5] pt-2.5">
            <p className="flex items-center gap-1.5 text-[8.5px] text-[#8f8a81]">
              <Sparkles size={10} className="text-butter" />
              <span className="font-medium text-[#5f5b54]">Reel về làm đẹp</span> đang dẫn đầu với
              26% tổng lượt xem.
            </p>
            <button
              onClick={() => onNavigate("analytics")}
              className="flex items-center gap-1 text-[8.5px] font-semibold text-coral-dark hover:underline"
            >
              Xem phân tích chi tiết <ArrowRight size={9} />
            </button>
          </div>
        </section>

        <div className="xl:col-span-4">
          <CollectionBreakdown reels={reels} onNavigate={onNavigate} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="xl:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                Reel nổi bật
              </h2>
              <p className="mt-0.5 text-[9px] text-muted">Nội dung có hiệu suất tốt nhất kỳ này</p>
            </div>
            <button
              onClick={() => onNavigate("reels")}
              className="flex items-center gap-1 text-[9px] font-semibold text-[#6f6b63] transition hover:text-ink"
            >
              Xem thư viện <ArrowRight size={10} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {topReels.map((reel, index) => (
              <div
                key={reel.id}
                className={index === 2 ? "col-span-2 sm:col-span-1" : undefined}
              >
                <ReelCard reel={reel} onAction={onReelAction} />
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                Nhịp hoạt động
              </h2>
              <p className="mt-0.5 text-[9px] text-muted">Cập nhật từ đội ngũ Mộc Studio</p>
            </div>
            <Avatar initials="MA" color="#decfc0" size="xs" />
          </div>
          <ActivityFeed onNavigate={onNavigate} />
        </section>
      </div>

      <div className="relative overflow-hidden rounded-[18px] border border-[#e9e2d5] bg-[#f1eadc] p-4 sm:p-5">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.28]" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-coral shadow-sm">
              <Sparkles size={18} />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                  Biến reel công khai thành một phần website của bạn
                </h3>
                <span className="hidden rounded-full bg-white/70 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider text-[#8a7d65] sm:inline">
                  Mẹo hay
                </span>
              </div>
              <p className="mt-1 max-w-[650px] text-[9.5px] leading-relaxed text-[#77705f]">
                Mọi reel công khai đều có thể nhúng bằng một dòng mã. Reelly giúp bạn quản lý, theo
                dõi và cập nhật chúng mà không cần chỉnh sửa website.
              </p>
            </div>
          </div>
          <button
            onClick={onAddReel}
            className="flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-[9.5px] font-semibold text-ink shadow-sm transition hover:shadow-md"
          >
            Nhúng reel đầu tiên
            <ArrowRight size={11} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pb-2 pt-0.5">
        <p className="text-[8.5px] text-[#a7a299]">
          Số liệu được đồng bộ lúc{" "}
          {new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })} ·{" "}
          {formatFull(reels.length)} reel công khai
        </p>
        <StatusPill status="active" short className="bg-transparent px-0 text-[8px]" />
      </div>
    </div>
  );
}
