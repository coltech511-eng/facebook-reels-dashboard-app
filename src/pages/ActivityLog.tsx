import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  Check,
  Clapperboard,
  Clock3,
  FolderHeart,
  Loader2,
  MessageCircle,
  Play,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import type { Reel } from "../data";
import { ACTIVITY } from "../data";
import { Avatar } from "../components/ui";
import { cn } from "../utils/cn";

type LogType = "embed" | "sync" | "comment" | "share" | "update";

interface LogEntry {
  id: string;
  person: string;
  initials: string;
  color: string;
  action: string;
  target: string;
  time: string;
  group: string;
  type: LogType;
  detail: string;
}

const typeLabels: Record<LogType, { label: string; color: string; soft: string }> = {
  embed: { label: "Nhúng reel", color: "#B34832", soft: "#FCEAE4" },
  sync: { label: "Đồng bộ", color: "#587A65", soft: "#E9F1EC" },
  comment: { label: "Tương tác", color: "#496B94", soft: "#EAF0F7" },
  share: { label: "Chia sẻ", color: "#9A7328", soft: "#FBF1DE" },
  update: { label: "Cập nhật", color: "#826E91", soft: "#F4EAF0" },
};

const extras: LogEntry[] = [
  {
    id: "l1",
    person: "Hệ thống",
    initials: "RL",
    color: "#DDE7DC",
    action: "đã đồng bộ thành công",
    target: "14 reel công khai",
    time: "10:24",
    group: "Hôm nay",
    type: "sync",
    detail: "Tự động · Facebook Reels API",
  },
  {
    id: "l2",
    person: "Minh Anh",
    initials: "MA",
    color: "#F3D5B5",
    action: "đã tạo bộ sưu tập",
    target: "Mùa hè 2026",
    time: "09:08",
    group: "Hôm nay",
    type: "update",
    detail: "Bộ sưu tập · 12 reel",
  },
  {
    id: "l3",
    person: "Thu Hà",
    initials: "TH",
    color: "#E8D4DD",
    action: "đã cập nhật tiêu đề cho reel",
    target: "Đà Lạt 3N2Đ dưới 2 triệu",
    time: "08:42",
    group: "Hôm nay",
    type: "update",
    detail: "Chỉnh sửa nội dung hiển thị",
  },
  {
    id: "l4",
    person: "Hệ thống",
    initials: "RL",
    color: "#DDE7DC",
    action: "đã đồng bộ",
    target: "9 reel mới",
    time: "21:16",
    group: "Hôm qua",
    type: "sync",
    detail: "Tự động · Không có lỗi",
  },
  {
    id: "l5",
    person: "Minh Anh",
    initials: "MA",
    color: "#F3D5B5",
    action: "đã nhúng reel",
    target: "Skincare tối giản cho da dầu",
    time: "18:30",
    group: "Hôm qua",
    type: "embed",
    detail: "Vị trí · Trang chủ website",
  },
  {
    id: "l6",
    person: "Ngọc Hân",
    initials: "NH",
    color: "#E7DFD3",
    action: "đã mời",
    target: "Thu Hà vào Mộc Studio",
    time: "15:05",
    group: "Hôm qua",
    type: "update",
    detail: "Vai trò · Biên tập viên",
  },
  {
    id: "l7",
    person: "Thu Hà",
    initials: "TH",
    color: "#E8D4DD",
    action: "đã chia sẻ bộ sưu tập",
    target: "Vị Việt",
    time: "10:52",
    group: "Hôm qua",
    type: "share",
    detail: "Qua liên kết công khai",
  },
  {
    id: "l8",
    person: "Hệ thống",
    initials: "RL",
    color: "#DDE7DC",
    action: "đã tạm dừng hiển thị reel",
    target: "Mẹo dùng iPhone",
    time: "16:20",
    group: "20 tháng 6",
    type: "update",
    detail: "Lý do · Đang cập nhật nội dung",
  },
];

export function ActivityLog({ reels, onToast }: { reels: Reel[]; onToast: (message: string) => void }) {
  const [type, setType] = useState<LogType | "all">("all");
  const [query, setQuery] = useState("");
  const [autoSync, setAutoSync] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState("10:24, hôm nay");

  const entries: LogEntry[] = useMemo(
    () => [
      ...ACTIVITY.slice(0, 1).map((item) => ({
        id: item.id,
        person: item.person,
        initials: item.initials,
        color: item.color,
        action: item.action,
        target: item.target,
        time: "10:32",
        group: "Hôm nay",
        type: "embed" as LogType,
        detail: "Vị trí · Trang chủ website",
      })),
      ...extras,
      {
        id: "l9",
        person: "Thu Hà",
        initials: "TH",
        color: "#E8D4DD",
        action: "đã nhúng reel",
        target: "Căn hộ 45m² ấm áp",
        time: "14:12",
        group: "20 tháng 6",
        type: "embed",
        detail: "Vị trí · Trang bộ sưu tập",
      },
      {
        id: "l10",
        person: "Hệ thống",
        initials: "RL",
        color: "#DDE7DC",
        action: "đã phát hiện",
        target: "3 reel công khai mới",
        time: "09:00",
        group: "20 tháng 6",
        type: "sync",
        detail: "Tự động · Theo dõi người sáng tạo",
      },
      {
        id: "l11",
        person: "Ngọc Hân",
        initials: "NH",
        color: "#E7DFD3",
        action: "đã thêm ghi chú vào",
        target: "Chiếc bát gốm đầu tay",
        time: "08:15",
        group: "20 tháng 6",
        type: "update",
        detail: "Ghi chú · Ý tưởng nội dung tháng 7",
      },
    ],
    [],
  );

  const filtered = useMemo(
    () =>
      entries.filter((entry) => {
        const q = query.trim().toLowerCase();
        const matchesType = type === "all" || entry.type === type;
        const matchesQuery =
          !q ||
          [entry.person, entry.action, entry.target, entry.detail].some((value) =>
            value.toLowerCase().includes(q),
          );
        return matchesType && matchesQuery;
      }),
    [entries, type, query],
  );

  const groups = [...new Set(filtered.map((entry) => entry.group))];

  const handleSync = () => {
    if (syncing) return;
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setLastSync(`Vừa xong, ${new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}`);
      onToast("Đã đồng bộ 14 reel công khai mới nhất.");
    }, 1300);
  };

  const handleExport = () => {
    const header = "Thời gian,Người thực hiện,Hành động,Đối tượng,Loại\n";
    const rows = filtered
      .map((entry) => `${entry.group} ${entry.time},"${entry.person}","${entry.action}","${entry.target}",${entry.type}`)
      .join("\n");
    const blob = new Blob([`\uFEFF${header}${rows}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reelly-nhat-ky-hoat-dong.csv";
    link.click();
    URL.revokeObjectURL(url);
    onToast("Đã xuất nhật ký hoạt động.");
  };

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              Hoạt động
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="text-[9px] text-[#8f8a81]">Dấu vết của mọi thay đổi</span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            Nhật ký hoạt động
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Theo dõi ai đã thêm, sửa hay chia sẻ nội dung trong không gian làm việc.
          </p>
        </div>
        <button
          onClick={handleExport}
          className="flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[10px] font-semibold text-[#5f5b54] transition hover:border-[#d6d0c4] hover:text-ink"
        >
          <ArrowDownToLine size={13} />
          Xuất nhật ký
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="rounded-[17px] border border-line bg-white xl:col-span-8">
          <div className="flex flex-col gap-2.5 border-b border-line p-3 sm:flex-row sm:items-center sm:px-4">
            <div className="relative flex-1">
              <Search
                size={13}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9e998f]"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm hoạt động, người dùng..."
                className="h-8 w-full rounded-lg border border-line bg-[#fbfaf7] pl-8 pr-7 text-[9.5px] outline-none transition placeholder:text-[#aaa59c] focus:border-[#cec8bc] focus:bg-white"
                aria-label="Tìm hoạt động"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9e998f] hover:text-ink"
                  aria-label="Xoá tìm kiếm"
                >
                  <X size={11} />
                </button>
              )}
            </div>
            <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
              {(["all", "embed", "sync", "comment", "update"] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setType(option)}
                  className={cn(
                    "h-7 shrink-0 rounded-full px-2.5 text-[8px] font-semibold transition",
                    type === option
                      ? "bg-ink text-white"
                      : "bg-[#f7f4ee] text-[#7a756d] hover:bg-[#f0ece4]",
                  )}
                >
                  {option === "all" ? "Tất cả" : typeLabels[option].label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-16 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f2eee6] text-[#9a958b]">
                <Activity size={18} />
              </span>
              <p className="mt-3 text-[11px] font-semibold text-ink">Không có hoạt động phù hợp</p>
              <p className="mt-1 text-[8.5px] text-muted">Thử một từ khoá hoặc loại hoạt động khác.</p>
              <button
                onClick={() => {
                  setType("all");
                  setQuery("");
                }}
                className="mt-3 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[8.5px] font-semibold text-[#625e56]"
              >
                Xoá bộ lọc
              </button>
            </div>
          ) : (
            <div className="px-4 py-2 sm:px-5">
              {groups.map((group) => (
                <div key={group} className="relative">
                  <div className="sticky top-0 z-[1] flex items-center gap-2 bg-white/95 py-2.5 backdrop-blur-sm">
                    <span className="text-[8px] font-semibold uppercase tracking-[1px] text-[#9a958b]">
                      {group}
                    </span>
                    <span className="h-px flex-1 bg-[#f0ece4]" />
                  </div>
                  <div className="relative ml-[15px] border-l border-[#ece7dd] pb-1 pl-[21px]">
                    {filtered
                      .filter((entry) => entry.group === group)
                      .map((entry) => {
                        const meta = typeLabels[entry.type];
                        const icons = {
                          embed: Play,
                          sync: RefreshCw,
                          comment: MessageCircle,
                          share: Share2,
                          update: Clapperboard,
                        };
                        const Icon = icons[entry.type];
                        return (
                          <div key={entry.id} className="group relative pb-4">
                            <span
                              className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white"
                              style={{ backgroundColor: meta.soft, color: meta.color }}
                            >
                              <Icon size={7.5} strokeWidth={2.4} />
                            </span>
                            <div className="flex items-start gap-2">
                              <Avatar initials={entry.initials} color={entry.color} size="sm" />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-x-1 text-[9.5px] leading-relaxed text-[#78746b]">
                                  <strong className="font-semibold text-ink">{entry.person}</strong>
                                  <span>{entry.action}</span>
                                  <span className="font-medium text-[#4f4c46]">{entry.target}</span>
                                </div>
                                <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                                  <span
                                    className="rounded-full px-1.5 py-0.5 text-[7px] font-semibold"
                                    style={{ backgroundColor: meta.soft, color: meta.color }}
                                  >
                                    {meta.label}
                                  </span>
                                  <span className="text-[7.5px] text-[#aaa59b]">{entry.detail}</span>
                                </div>
                              </div>
                              <span className="shrink-0 text-[7.5px] text-[#a7a299]">{entry.time}</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
            <p className="text-[8px] text-[#a09b91]">
              {filtered.length} / {entries.length} hoạt động
            </p>
            <span className="flex items-center gap-1 text-[8px] text-sage">
              <Clock3 size={9} /> Lưu trữ 90 ngày
            </span>
          </div>
        </section>

        <aside className="space-y-3 xl:col-span-4">
          <div className="rounded-[17px] border border-line bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[12px] font-semibold tracking-[-0.2px] text-ink">
                  Đồng bộ Facebook
                </h2>
                <p className="mt-0.5 text-[8.5px] text-[#918c83]">Chỉ nội dung công khai</p>
              </div>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-coral-soft text-coral-dark">
                <RefreshCw size={12} />
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f8f5ee] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-sage" />
                <div>
                  <p className="text-[8.5px] font-semibold text-[#5f5b54]">Đang hoạt động</p>
                  <p className="mt-0.5 text-[7.5px] text-[#9a958b]">Lần cuối: {lastSync}</p>
                </div>
              </div>
              <button
                role="switch"
                aria-checked={autoSync}
                onClick={() => setAutoSync((value) => !value)}
                className={cn(
                  "relative h-[19px] w-[33px] shrink-0 rounded-full transition",
                  autoSync ? "bg-sage" : "bg-[#d8d3c9]",
                )}
                aria-label="Bật đồng bộ tự động"
              >
                <span
                  className={cn(
                    "absolute top-[3px] h-[13px] w-[13px] rounded-full bg-white shadow-sm transition-transform",
                    autoSync ? "translate-x-[17px]" : "translate-x-[3px]",
                  )}
                />
              </button>
            </div>
            <button
              onClick={handleSync}
              disabled={syncing}
              className="mt-2.5 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-ink text-[8.5px] font-semibold text-white transition hover:bg-[#34312a] disabled:opacity-70"
            >
              {syncing ? (
                <>
                  <Loader2 size={11} className="animate-spin" /> Đang đồng bộ...
                </>
              ) : (
                <>
                  <RefreshCw size={11} /> Đồng bộ ngay
                </>
              )}
            </button>
          </div>

          <div className="rounded-[17px] border border-line bg-white p-4">
            <h2 className="text-[12px] font-semibold tracking-[-0.2px] text-ink">
              Tóm tắt không gian
            </h2>
            <div className="mt-3 space-y-2">
              {[
                { icon: Clapperboard, label: "Reel trong thư viện", value: reels.length, color: "bg-coral-soft text-coral-dark" },
                { icon: FolderHeart, label: "Bộ sưu tập", value: new Set(reels.map((reel) => reel.collectionId)).size, color: "bg-butter-soft text-[#a5772d]" },
                { icon: UserPlus, label: "Thành viên", value: 4, color: "bg-blueprint-soft text-blueprint" },
                { icon: Sparkles, label: "Mã nhúng đang dùng", value: 7, color: "bg-sage-soft text-sage" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg", item.color)}>
                    <item.icon size={12} />
                  </span>
                  <span className="flex-1 text-[8.5px] text-[#77736a]">{item.label}</span>
                  <span className="text-[10px] font-bold text-ink">
                    {String(item.value).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[17px] border border-[#e9e2d5] bg-[#f1eadc] p-4">
            <div className="flex items-center gap-2">
              <Check size={13} className="text-sage" />
              <p className="text-[9px] font-semibold text-[#6e6353]">Quyền riêng tư được bảo vệ</p>
            </div>
            <p className="mt-1.5 text-[8px] leading-relaxed text-[#857965]">
              Reelly không lưu mật khẩu Facebook và chỉ truy cập reel công khai. Bạn có thể thu hồi
              quyền bất kỳ lúc nào trong phần cài đặt.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
