import type { MouseEvent } from "react";
import {
  Bookmark,
  Copy,
  Eye,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pause,
  Play,
  Share2,
  Trash2,
} from "lucide-react";
import type { Reel } from "../data";
import { engagementRate, formatCompact } from "../data";
import { cn } from "../utils/cn";
import { StatusPill } from "./ui";

export type ReelAction = "open" | "favorite" | "toggle" | "copy" | "delete";

interface ReelCardProps {
  reel: Reel;
  onAction: (reel: Reel, action: ReelAction) => void;
  variant?: "grid" | "list";
  className?: string;
}

function CardMenu({
  reel,
  onAction,
}: {
  reel: Reel;
  onAction: (reel: Reel, action: ReelAction) => void;
}) {
  const run = (action: ReelAction) => {
    onAction(reel, action);
  };

  return (
    <details className="group/menu relative">
      <summary
        onClick={(event) => event.stopPropagation()}
        className="flex h-7 w-7 list-none items-center justify-center rounded-full text-[#8d887e] transition hover:bg-[#f2eee6] hover:text-ink [&::-webkit-details-marker]:hidden"
        aria-label="Tuỳ chọn cho reel"
      >
        <MoreHorizontal size={16} />
      </summary>
      <div className="animate-scale-in absolute bottom-[calc(100%+5px)] right-0 z-30 w-[178px] rounded-xl border border-line bg-white p-1.5 shadow-float">
        <button
          onClick={() => run("open")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[10px] font-medium text-[#514e47] transition hover:bg-cream"
        >
          <Eye size={12} className="text-muted" /> Xem chi tiết
        </button>
        <button
          onClick={() => run("copy")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[10px] font-medium text-[#514e47] transition hover:bg-cream"
        >
          <Copy size={12} className="text-muted" /> Sao chép mã nhúng
        </button>
        <button
          onClick={() => run("toggle")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[10px] font-medium text-[#514e47] transition hover:bg-cream"
        >
          {reel.status === "active" ? (
            <>
              <Pause size={12} className="text-muted" /> Tạm dừng hiển thị
            </>
          ) : (
            <>
              <Play size={12} className="text-muted" /> Kích hoạt lại
            </>
          )}
        </button>
        <div className="my-1 h-px bg-line" />
        <button
          onClick={() => run("delete")}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[10px] font-medium text-[#b84f3b] transition hover:bg-[#fdf0ec]"
        >
          <Trash2 size={12} /> Xoá khỏi thư viện
        </button>
      </div>
    </details>
  );
}

function Stats({ reel, small = false }: { reel: Reel; small?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center text-[#8b867d]",
        small ? "gap-2.5 text-[9px]" : "justify-between text-[9.5px]",
      )}
    >
      <span className="flex items-center gap-1">
        <Eye size={small ? 10 : 11} strokeWidth={1.8} />
        {formatCompact(reel.views)}
      </span>
      <span className="flex items-center gap-1">
        <Heart size={small ? 10 : 11} strokeWidth={1.8} />
        {formatCompact(reel.likes)}
      </span>
      <span className="flex items-center gap-1">
        <MessageCircle size={small ? 10 : 11} strokeWidth={1.8} />
        {formatCompact(reel.comments)}
      </span>
      {!small && (
        <span className="flex items-center gap-1">
          <Share2 size={11} strokeWidth={1.8} />
          {formatCompact(reel.shares)}
        </span>
      )}
    </div>
  );
}

export function ReelCard({ reel, onAction, variant = "grid", className }: ReelCardProps) {
  const toggleFavorite = (event: MouseEvent) => {
    event.stopPropagation();
    onAction(reel, "favorite");
  };

  if (variant === "list") {
    return (
      <article
        className={cn(
          "group flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 transition hover:border-[#dcd6ca] hover:shadow-soft sm:gap-4",
          className,
        )}
      >
        <button
          onClick={() => onAction(reel, "open")}
          className="relative h-[104px] w-[78px] shrink-0 overflow-hidden rounded-xl bg-[#eee9e0] sm:h-[112px] sm:w-[84px]"
          aria-label={`Xem reel ${reel.title}`}
        >
          <img
            src={reel.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 text-[8px] font-medium text-white/90">
            <Play size={8} fill="currentColor" />
            {reel.duration}
          </span>
        </button>
        <div className="min-w-0 flex-1 py-0.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-ink/70"
                style={{ backgroundColor: reel.avatarColor }}
              >
                {reel.initials}
              </span>
              <p className="truncate text-[10px] font-medium text-muted">
                {reel.creator} <span className="text-[#b3aea4]">· @{reel.handle}</span>
              </p>
            </div>
            <CardMenu reel={reel} onAction={onAction} />
          </div>
          <button
            onClick={() => onAction(reel, "open")}
            className="mt-1.5 block max-w-full truncate text-left text-[12.5px] font-semibold text-ink transition group-hover:text-coral-dark"
          >
            {reel.title}
          </button>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#f5f2ec] px-1.5 py-0.5 text-[8.5px] font-medium text-[#77736a]">
              {reel.category}
            </span>
            <span className="text-[8.5px] text-[#a19c92]">{reel.addedLabel}</span>
            <span className="text-[8.5px] font-medium text-sage">
              {engagementRate(reel).toFixed(1).replace(".", ",")}% tương tác
            </span>
          </div>
          <div className="mt-2 max-w-[280px]">
            <Stats reel={reel} small />
          </div>
        </div>
        <div className="hidden shrink-0 flex-col items-end gap-2 self-stretch py-0.5 sm:flex">
          <StatusPill status={reel.status} short />
          <button
            onClick={toggleFavorite}
            className={cn(
              "mt-auto rounded-full p-1.5 transition",
              reel.isFavorite ? "text-coral" : "text-[#b8b2a8] hover:text-ink",
            )}
            aria-label={reel.isFavorite ? "Bỏ lưu reel" : "Lưu reel"}
          >
            <Bookmark size={15} fill={reel.isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative rounded-[17px] border border-line bg-white p-[7px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcd6ca] hover:shadow-[0_12px_30px_rgba(33,31,27,0.08)]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[12px] bg-[#eee8de]">
        <button
          onClick={() => onAction(reel, "open")}
          className="block w-full text-left"
          aria-label={`Mở reel ${reel.title}`}
        >
          <div className="aspect-[4/4.55] w-full overflow-hidden">
            <img
              src={reel.thumbnail}
              alt={`Ảnh bìa reel: ${reel.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
            />
          </div>
          <span className="absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent via-40% to-ink/65" />
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-ink/55 px-2 py-[3px] text-[8px] font-semibold uppercase tracking-[1.1px] text-white backdrop-blur-sm">
            <Play size={7.5} fill="currentColor" />
            Reel
          </span>
          {reel.isNew && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-white px-2 py-[3px] text-[8px] font-bold uppercase tracking-[0.7px] text-coral-dark shadow-sm">
              Mới
            </span>
          )}
          <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/35 px-1.5 py-0.5 text-[8.5px] font-medium text-white backdrop-blur-sm">
            {reel.duration}
          </span>
          <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 text-[8.5px] font-medium text-white/90">
            <Eye size={10} strokeWidth={2} />
            {formatCompact(reel.views)}
          </span>
          {reel.status === "paused" && (
            <span className="absolute inset-0 flex items-center justify-center bg-ink/25">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur-sm">
                <Pause size={14} fill="currentColor" />
              </span>
            </span>
          )}
          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
            <span className="flex h-10 w-10 translate-y-1.5 items-center justify-center rounded-full bg-white/95 text-ink shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition duration-300 group-hover:translate-y-0">
              <Play size={15} fill="currentColor" className="ml-0.5" />
            </span>
          </span>
        </button>
        <button
          onClick={toggleFavorite}
          className={cn(
            "absolute right-2.5 top-[35px] flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition",
            reel.isFavorite
              ? "bg-white text-coral shadow-sm"
              : "bg-black/20 text-white/90 hover:bg-white hover:text-ink",
          )}
          aria-label={reel.isFavorite ? "Bỏ lưu reel" : "Lưu reel"}
        >
          <Bookmark size={13} fill={reel.isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="px-1.5 pb-1 pt-2.5">
        <div className="flex items-center justify-between gap-1">
          <button
            onClick={() => onAction(reel, "open")}
            className="flex min-w-0 items-center gap-1.5 text-left"
          >
            <span
              className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-ink/70"
              style={{ backgroundColor: reel.avatarColor }}
            >
              {reel.initials}
            </span>
            <span className="truncate text-[9.5px] font-medium text-[#78746b]">{reel.creator}</span>
          </button>
          <CardMenu reel={reel} onAction={onAction} />
        </div>

        <button
          onClick={() => onAction(reel, "open")}
          className="mt-1.5 line-clamp-2 min-h-[31px] text-left text-[11.5px] font-semibold leading-[1.4] tracking-[-0.1px] text-ink transition group-hover:text-coral-dark"
        >
          {reel.title}
        </button>

        <div className="mt-2.5 flex items-center justify-between border-t border-[#f1ede5] pt-2">
          {reel.status === "active" ? (
            <span className="flex items-center gap-1.5 text-[8.5px] font-medium text-[#7b776e]">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Đang hiển thị
            </span>
          ) : (
            <StatusPill status={reel.status} short className="px-2 py-0.5 text-[8px]" />
          )}
          <Stats reel={reel} small />
        </div>
      </div>
    </article>
  );
}
