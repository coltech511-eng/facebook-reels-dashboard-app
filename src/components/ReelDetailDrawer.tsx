import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  Check,
  ChevronRight,
  CircleCheck,
  Clipboard,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Globe2,
  Heart,
  Info,
  Layers3,
  MessageCircle,
  Pause,
  Play,
  Plus,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import type { Reel } from "../data";
import { engagementRate, formatCompact, formatFull, makeEmbedCode } from "../data";
import type { ReelAction } from "./ReelCard";
import { cn } from "../utils/cn";
import { StatusPill } from "./ui";

interface ReelDetailDrawerProps {
  reel: Reel | null;
  onClose: () => void;
  onAction: (reel: Reel, action: ReelAction) => void;
  onToast: (message: string) => void;
  onAddReel: () => void;
}

const dailyBars = [38, 52, 45, 68, 59, 82, 74];

function FacebookIcon({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  );
}

export function ReelDetailDrawer({
  reel,
  onClose,
  onAction,
  onToast,
  onAddReel,
}: ReelDetailDrawerProps) {
  const [tab, setTab] = useState<"overview" | "embed">("overview");
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(720);
  const [copied, setCopied] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const codeRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!reel) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTab("overview");
    setCopied(false);
    setPreviewVisible(false);
    setConfirmDelete(false);
    return () => {
      document.body.style.overflow = original;
    };
  }, [reel]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!reel) return null;

  const embedCode = makeEmbedCode(reel.url, width, height);
  const rate = engagementRate(reel);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
    } catch {
      codeRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    onToast("Đã sao chép mã nhúng. Sẵn sàng dán vào website!");
    window.setTimeout(() => setCopied(false), 1800);
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(reel.url);
      onToast("Đã sao chép liên kết reel.");
    } catch {
      onToast("Không thể sao chép. Hãy thử lại.");
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label={`Chi tiết reel ${reel.title}`}>
      <button
        className="animate-fade absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Đóng chi tiết reel"
      />
      <div className="animate-slide-in relative flex h-full w-full max-w-[530px] flex-col border-l border-line bg-paper shadow-float">
        <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line px-4 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#77736a] transition hover:bg-white hover:text-ink"
              aria-label="Đóng"
            >
              <X size={17} />
            </button>
            <div className="h-4 w-px bg-line" />
            <span className="text-[11px] font-semibold text-ink">Chi tiết Reel</span>
            <StatusPill status={reel.status} className="ml-1 text-[8px]" />
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onAction(reel, "favorite")}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white",
                reel.isFavorite ? "text-coral" : "text-[#77736a]",
              )}
              aria-label={reel.isFavorite ? "Bỏ lưu reel" : "Lưu reel"}
            >
              <Bookmark size={15} fill={reel.isFavorite ? "currentColor" : "none"} />
            </button>
            <a
              href={reel.url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-[9px] font-semibold text-[#5f5b54] transition hover:border-[#d4cec2] hover:text-ink"
            >
              Facebook
              <ExternalLink size={10} />
            </a>
          </div>
        </div>

        <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
          <div className="p-4 sm:p-5">
            <div className="relative h-[208px] overflow-hidden rounded-[16px] bg-[#e8e0d4]">
              <img src={reel.thumbnail} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-ink/20" />
              <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[8px] font-semibold text-ink shadow-sm backdrop-blur">
                <Globe2 size={9} />
                Reel công khai
              </div>
              <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[8px] font-medium text-white backdrop-blur-sm">
                <Play size={8} fill="currentColor" /> {reel.duration}
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-ink/70 ring-2 ring-white/70"
                    style={{ backgroundColor: reel.avatarColor }}
                  >
                    {reel.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-white">{reel.creator}</p>
                    <p className="truncate text-[8px] text-white/65">@{reel.handle}</p>
                  </div>
                </div>
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-7 shrink-0 items-center gap-1 rounded-full bg-white px-2.5 text-[8.5px] font-semibold text-ink shadow-sm transition hover:bg-cream"
                >
                  <Play size={8} fill="currentColor" /> Xem reel
                </a>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-1.5">
                <span className="rounded-md bg-coral-soft px-1.5 py-0.5 text-[8px] font-semibold text-coral-dark">
                  {reel.category}
                </span>
                <span className="flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[8px] font-medium text-[#827d74] ring-1 ring-line">
                  <Layers3 size={8} />
                  {reel.collectionId === "summer"
                    ? "Mùa hè 2026"
                    : reel.collectionId === "vivi"
                      ? "Vị Việt"
                      : reel.collectionId === "travel"
                        ? "Đi để trở về"
                        : reel.collectionId === "home"
                          ? "Tổ ấm nhỏ"
                          : "Glow together"}
                </span>
              </div>
              <h2 className="mt-2 text-[17px] font-bold leading-snug tracking-[-0.5px] text-ink">
                {reel.title}
              </h2>
              <div className="mt-1 flex items-center gap-1.5 text-[8.5px] text-muted">
                <span>{reel.addedLabel}</span>
                <span className="h-[2.5px] w-[2.5px] rounded-full bg-[#bab5ab]" />
                <span className="flex items-center gap-0.5">
                  <CircleCheck size={9} className="text-sage" /> Đã xác minh công khai
                </span>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                onClick={copyCode}
                className="flex h-9 items-center justify-center gap-1.5 rounded-[9px] bg-coral text-[9.5px] font-semibold text-white shadow-sm transition hover:bg-coral-dark"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "Đã sao chép" : "Sao chép mã nhúng"}
              </button>
              <button
                onClick={() => onAction(reel, "toggle")}
                className="flex h-9 items-center justify-center gap-1.5 rounded-[9px] border border-line bg-white text-[9.5px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3] hover:text-ink"
              >
                {reel.status === "active" ? <Pause size={13} /> : <Play size={13} />}
                {reel.status === "active" ? "Tạm dừng" : "Kích hoạt"}
              </button>
            </div>

            <div className="mt-4 flex rounded-lg bg-[#f2eee6] p-1">
              <button
                onClick={() => setTab("overview")}
                className={cn(
                  "flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md text-[9.5px] font-semibold transition",
                  tab === "overview"
                    ? "bg-white text-ink shadow-sm"
                    : "text-[#8c877e] hover:text-ink",
                )}
              >
                <BarChart3 size={12} />
                Tổng quan
              </button>
              <button
                onClick={() => setTab("embed")}
                className={cn(
                  "flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md text-[9.5px] font-semibold transition",
                  tab === "embed" ? "bg-white text-ink shadow-sm" : "text-[#8c877e] hover:text-ink",
                )}
              >
                <Code2 size={12} />
                Mã nhúng
              </button>
            </div>

            {tab === "overview" ? (
              <div className="animate-fade">
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { label: "Lượt xem", value: formatCompact(reel.views), icon: Eye },
                    { label: "Cảm xúc", value: formatCompact(reel.likes), icon: Heart },
                    { label: "Bình luận", value: formatCompact(reel.comments), icon: MessageCircle },
                    { label: "Chia sẻ", value: formatCompact(reel.shares), icon: Share2 },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-line bg-white p-2.5">
                      <stat.icon size={11} className="text-[#98938a]" />
                      <p className="mt-1.5 text-[14px] font-bold leading-none tracking-[-0.4px] text-ink">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[7.5px] text-[#98938a]">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-line bg-white p-3.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[10px] font-semibold text-ink">Hiệu suất 7 ngày</h3>
                      <p className="mt-0.5 text-[8px] text-[#a09b91]">
                        Lượt xem theo ngày gần nhất
                      </p>
                    </div>
                    <span className="rounded-md bg-sage-soft px-1.5 py-0.5 text-[8px] font-bold text-sage">
                      ↑ {rate.toFixed(1).replace(".", ",")}%
                    </span>
                  </div>
                  <div className="mt-3 flex h-[66px] items-end gap-1.5">
                    {dailyBars.map((bar, index) => (
                      <div key={index} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
                        <div className="flex w-full flex-1 items-end">
                          <div
                            className={cn(
                              "w-full rounded-t-[3px] transition-all duration-500 group-hover:opacity-80",
                              index === dailyBars.length - 2 ? "bg-coral" : "bg-[#f2c4b6]",
                            )}
                            style={{ height: `${Math.round(bar * 0.55)}px` }}
                            title={`${["T2", "T3", "T4", "T5", "T6", "T7", "CN"][index]}: ${bar}%`}
                          />
                        </div>
                        <span className="text-[7px] text-[#aaa59b]">
                          {["T2", "T3", "T4", "T5", "T6", "T7", "CN"][index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white">
                  {[
                    {
                      label: "Tỷ lệ tương tác",
                      value: `${rate.toFixed(2).replace(".", ",")}%`,
                    },
                    { label: "Tổng tương tác", value: formatFull(reel.likes + reel.comments + reel.shares) },
                    { label: "Thời lượng", value: reel.duration },
                    { label: "Chế độ hiển thị", value: "Công khai" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between border-b border-[#f1ede5] px-3 py-2.5 text-[9px] last:border-0"
                    >
                      <span className="text-[#8c877e]">{row.label}</span>
                      <span className="font-semibold text-[#4d4a43]">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-line bg-white p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5 text-[8.5px] text-[#9a958b]">
                      <FacebookIcon size={10} className="shrink-0 text-[#1877F2]" />
                      <span className="truncate">{reel.url}</span>
                    </span>
                    <button
                      onClick={copyUrl}
                      className="flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[8px] font-semibold text-[#6f6b63] transition hover:bg-cream hover:text-ink"
                    >
                      <Clipboard size={9} />
                      Chép
                    </button>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 border-t border-[#f2eee6] pt-2">
                    <Info size={10} className="mt-0.5 shrink-0 text-[#9e998f]" />
                    <p className="text-[8px] leading-relaxed text-[#9a958b]">
                      Reelly chỉ hiển thị nội dung công khai qua Facebook Plugin chính thức. Bạn có
                      thể tạm dừng hiển thị mà không ảnh hưởng reel gốc.
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-[#f0e2d1] bg-[#fcf6ec] p-3">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-butter shadow-sm">
                      <AlertTriangle size={11} />
                    </div>
                    <div>
                      <p className="text-[9px] font-semibold text-[#6e5c41]">Chỉnh sửa nội dung</p>
                      <p className="mt-0.5 text-[8px] leading-relaxed text-[#8f8069]">
                        Tiêu đề và bộ sưu tập có thể chỉnh sửa bất kỳ lúc nào. Hình ảnh, lượt xem và
                        tương tác được đồng bộ từ Facebook.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-fade">
                <div className="mt-3 rounded-xl border border-line bg-white p-3.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-semibold text-ink">Tùy chỉnh mã nhúng</h3>
                    <span className="rounded-full bg-blueprint-soft px-2 py-0.5 text-[7px] font-semibold text-blueprint">
                      Facebook Plugin
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    {[
                      { label: "Dọc 9:16", width: 320, height: 568 },
                      { label: "Chuẩn", width: 400, height: 720 },
                      { label: "Lớn", width: 540, height: 960 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => {
                          setWidth(preset.width);
                          setHeight(preset.height);
                          setPreviewVisible(false);
                        }}
                        className={cn(
                          "flex-1 rounded-lg border px-1 py-1.5 text-[8px] font-semibold transition",
                          width === preset.width && height === preset.height
                            ? "border-coral bg-coral-soft text-coral-dark"
                            : "border-line text-[#8c877e] hover:border-[#d5cfc3]",
                        )}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <label className="text-[8px] text-[#9a958b]">
                      Chiều rộng (px)
                      <input
                        type="number"
                        min={200}
                        max={900}
                        value={width}
                        onChange={(event) => {
                          setWidth(Number(event.target.value));
                          setPreviewVisible(false);
                        }}
                        className="mt-1 h-8 w-full rounded-md border border-line bg-[#fcfbf8] px-2 text-[9.5px] font-medium text-ink outline-none focus:border-[#cec8bc]"
                      />
                    </label>
                    <label className="text-[8px] text-[#9a958b]">
                      Chiều cao (px)
                      <input
                        type="number"
                        min={300}
                        max={1200}
                        value={height}
                        onChange={(event) => {
                          setHeight(Number(event.target.value));
                          setPreviewVisible(false);
                        }}
                        className="mt-1 h-8 w-full rounded-md border border-line bg-[#fcfbf8] px-2 text-[9.5px] font-medium text-ink outline-none focus:border-[#cec8bc]"
                      />
                    </label>
                  </div>
                </div>

                <div className="mt-3 overflow-hidden rounded-xl border border-line bg-[#292720]">
                  <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                    <span className="flex items-center gap-1.5 text-[8px] font-medium text-white/50">
                      <Code2 size={10} /> HTML · iframe
                    </span>
                    <button
                      onClick={copyCode}
                      className="flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[8px] font-semibold text-white/85 transition hover:bg-white/20"
                    >
                      {copied ? <Check size={9} /> : <Copy size={9} />}
                      {copied ? "Đã chép" : "Sao chép"}
                    </button>
                  </div>
                  <textarea
                    ref={codeRef}
                    readOnly
                    value={embedCode}
                    className="thin-scrollbar block h-[118px] w-full resize-none bg-transparent px-3 py-2.5 font-mono text-[8px] leading-[1.65] text-[#d6ccb9] outline-none"
                    aria-label="Mã nhúng HTML"
                  />
                </div>

                <div className="mt-3 rounded-xl border border-line bg-white p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-[10px] font-semibold text-ink">Bản xem trước</h3>
                      <p className="mt-0.5 text-[8px] text-[#9e998f]">
                        Plugin chính thức · {width} × {height}px
                      </p>
                    </div>
                    <button
                      onClick={() => setPreviewVisible((value) => !value)}
                      className="flex h-7 items-center gap-1 rounded-md border border-line px-2 text-[8px] font-semibold text-[#625e56] transition hover:bg-cream"
                    >
                      {previewVisible ? "Ẩn" : "Tải bản xem trước"}
                      <ChevronRight
                        size={10}
                        className={cn("transition", previewVisible && "rotate-90")}
                      />
                    </button>
                  </div>
                  <div className="mt-2.5 overflow-hidden rounded-lg bg-[#f6f3ed]">
                    {previewVisible ? (
                      <div className="flex justify-center">
                        <iframe
                          title={`Bản xem trước Facebook reel ${reel.title}`}
                          src={`https://www.facebook.com/plugins/video.php?height=${height}&href=${encodeURIComponent(reel.url)}&show_text=false&width=${width}&t=0`}
                          width={Math.min(width, 420)}
                          height={Math.min(height, 480)}
                          style={{ border: "none", overflow: "hidden" }}
                          scrolling="no"
                          frameBorder="0"
                          allowFullScreen
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          className="max-w-full"
                        />
                      </div>
                    ) : (
                      <div className="flex h-[150px] flex-col items-center justify-center px-5 text-center">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#1877F2] shadow-sm">
                          <FacebookIcon size={17} />
                        </span>
                        <p className="mt-2 text-[9px] font-semibold text-[#5f5b54]">
                          Facebook Plugin chính thức
                        </p>
                        <p className="mt-1 max-w-[280px] text-[8px] leading-relaxed text-[#9a958b]">
                          Bấm tải bản xem trước để kiểm tra reel trước khi đặt mã lên website.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-blueprint/15 bg-blueprint-soft p-3">
                  <div className="flex items-start gap-2">
                    <Globe2 size={12} className="mt-0.5 shrink-0 text-blueprint" />
                    <p className="text-[8px] leading-relaxed text-[#5d7089]">
                      Mã nhúng hoạt động trên mọi website hỗ trợ iframe. Người xem vẫn cần kết nối
                      Internet và reel phải đang ở trạng thái công khai trên Facebook.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 border-t border-line bg-[#faf8f4] px-4 py-3 sm:px-5">
          {confirmDelete ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-[9px] font-medium text-[#8a6459]">Xoá reel khỏi thư viện?</p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="h-8 rounded-lg border border-line bg-white px-3 text-[9px] font-semibold text-[#6f6b63]"
                >
                  Giữ lại
                </button>
                <button
                  onClick={() => onAction(reel, "delete")}
                  className="h-8 rounded-lg bg-[#ba5641] px-3 text-[9px] font-semibold text-white transition hover:bg-[#a34431]"
                >
                  Xác nhận xoá
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => setConfirmDelete(true)}
                className="flex items-center gap-1.5 px-1 py-1 text-[9px] font-medium text-[#a07164] transition hover:text-[#b84f3b]"
              >
                <Trash2 size={11} />
                Xoá khỏi thư viện
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onClose();
                    onAddReel();
                  }}
                  className="flex h-8 items-center gap-1 rounded-lg border border-line bg-white px-2.5 text-[8.5px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3]"
                >
                  <Plus size={10} />
                  Nhúng thêm
                </button>
                <button
                  onClick={copyCode}
                  className="flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 text-[8.5px] font-semibold text-white transition hover:bg-[#35322b]"
                >
                  <Copy size={10} />
                  Lấy mã nhúng
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
