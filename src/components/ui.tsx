import { cn } from "../utils/cn";
import type { ReelStatus } from "../data";

export function Avatar({
  initials,
  color = "#E9B9A8",
  size = "md",
  className,
}: {
  initials: string;
  color?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    xs: "h-6 w-6 text-[9px]",
    sm: "h-8 w-8 text-[10px]",
    md: "h-10 w-10 text-[11px]",
    lg: "h-12 w-12 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide text-ink/75 ring-2 ring-white",
        sizes[size],
        className,
      )}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

const statusMap: Record<ReelStatus, { label: string; className: string; dot: string }> = {
  active: {
    label: "Đang hiển thị",
    className: "bg-sage-soft text-[#476d59]",
    dot: "bg-sage",
  },
  paused: {
    label: "Tạm dừng",
    className: "bg-[#f1efe9] text-muted",
    dot: "bg-[#a8a297]",
  },
  syncing: {
    label: "Đang đồng bộ",
    className: "bg-butter-soft text-[#976a21]",
    dot: "bg-butter",
  },
};

export function StatusPill({
  status,
  short = false,
  className,
}: {
  status: ReelStatus;
  short?: boolean;
  className?: string;
}) {
  const s = statusMap[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap",
        s.className,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {short && status === "active" ? "Hoạt động" : s.label}
    </span>
  );
}

export function MetaDot() {
  return <span className="h-[3px] w-[3px] rounded-full bg-[#b9b4aa]" aria-hidden="true" />;
}

export function SkeletonLine({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-full bg-[#eeeae1]", className)} />;
}
