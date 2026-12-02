import {
  Activity,
  ChartNoAxesCombined,
  ChevronDown,
  Clapperboard,
  FolderHeart,
  LayoutDashboard,
  Plus,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../utils/cn";
import type { Page } from "../data";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  reelCount: number;
  collectionCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

type NavItem = {
  page: Page;
  label: string;
  icon: LucideIcon;
  badge?: string;
};

const groups: { label: string; items: NavItem[] }[] = [
  {
    label: "Không gian làm việc",
    items: [
      { page: "dashboard", label: "Tổng quan", icon: LayoutDashboard },
      { page: "reels", label: "Thư viện Reels", icon: Clapperboard },
      { page: "collections", label: "Bộ sưu tập", icon: FolderHeart },
    ],
  },
  {
    label: "Theo dõi",
    items: [
      { page: "analytics", label: "Phân tích", icon: ChartNoAxesCombined },
      { page: "activity", label: "Nhật ký hoạt động", icon: Activity },
    ],
  },
];

function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-[12px] bg-ink shadow-[0_3px_10px_rgba(33,31,27,0.18)]">
        <span className="absolute h-5 w-5 rounded-full border-[1.8px] border-white/95" />
        <span className="absolute h-[7px] w-[7px] rounded-full bg-coral" />
        <span className="absolute right-[7px] top-[6px] h-[3px] w-[3px] rounded-full bg-white/65" />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-[22px] font-bold tracking-[-0.9px] text-ink">reelly</span>
        <span className="rounded-full bg-coral-soft px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.8px] text-coral-dark">
          beta
        </span>
      </div>
    </div>
  );
}

export function Sidebar({
  activePage,
  onNavigate,
  reelCount,
  collectionCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navigate = (page: Page) => {
    onNavigate(page);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <button
          className="animate-fade fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden"
          aria-label="Đóng thanh điều hướng"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[256px] flex-col border-r border-line bg-paper transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Điều hướng chính"
      >
        <div className="flex h-[74px] shrink-0 items-center justify-between px-6">
          <Brand />
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-muted hover:bg-cream lg:hidden"
            aria-label="Đóng menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="px-4 pb-1">
          <button className="group flex w-full items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 text-left shadow-[0_1px_2px_rgba(33,31,27,0.02)] transition hover:border-[#d8d2c6]">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#efe8dc] text-[11px] font-bold text-ink">
              M
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-semibold text-ink">Mộc Studio</span>
              <span className="block text-[9.5px] text-muted">Gói Creator</span>
            </span>
            <ChevronDown size={14} className="text-[#97928a] transition group-hover:text-ink" />
          </button>
        </div>

        <nav className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-5">
          {groups.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="mb-1.5 px-3 text-[9px] font-semibold uppercase tracking-[1.4px] text-[#aaa59b]">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.page;
                  const badge =
                    item.page === "reels"
                      ? String(reelCount)
                      : item.page === "collections"
                        ? String(collectionCount)
                        : item.badge;
                  return (
                    <button
                      key={item.page}
                      onClick={() => navigate(item.page)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex h-[40px] w-full items-center gap-3 rounded-xl px-3 text-[12.5px] transition-all",
                        active
                          ? "bg-white font-semibold text-ink shadow-[0_1px_3px_rgba(33,31,27,0.06)] ring-1 ring-line"
                          : "font-medium text-[#706d65] hover:bg-[#f2efe8] hover:text-ink",
                      )}
                    >
                      {active && (
                        <span className="absolute -left-3 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-coral" />
                      )}
                      <Icon
                        size={17}
                        strokeWidth={active ? 2.2 : 1.8}
                        className={active ? "text-coral" : "text-[#8e8a81] group-hover:text-ink"}
                      />
                      <span className="flex-1 text-left">{item.label}</span>
                      {badge && (
                        <span
                          className={cn(
                            "min-w-[20px] rounded-full px-1.5 py-0.5 text-center text-[9px] font-semibold",
                            active ? "bg-coral-soft text-coral-dark" : "bg-[#f0ede6] text-[#8d887f]",
                          )}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mb-1 px-3">
            <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[1.4px] text-[#aaa59b]">
              Quản lý
            </p>
          </div>
          <div className="space-y-0.5">
            <button
              onClick={() => navigate("settings")}
              className={cn(
                "group relative flex h-[40px] w-full items-center gap-3 rounded-xl px-3 text-[12.5px] transition-all",
                activePage === "settings"
                  ? "bg-white font-semibold text-ink shadow-[0_1px_3px_rgba(33,31,27,0.06)] ring-1 ring-line"
                  : "font-medium text-[#706d65] hover:bg-[#f2efe8] hover:text-ink",
              )}
            >
              {activePage === "settings" && (
                <span className="absolute -left-3 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-coral" />
              )}
              <Settings
                size={17}
                strokeWidth={activePage === "settings" ? 2.2 : 1.8}
                className={activePage === "settings" ? "text-coral" : "text-[#8e8a81]"}
              />
              Cài đặt
            </button>
          </div>
        </nav>

        <div className="shrink-0 px-3 pb-3">
          <div className="relative overflow-hidden rounded-[16px] bg-[#292720] p-4 text-white">
            <div className="pointer-events-none absolute -right-6 -top-5 h-24 w-24 rounded-full bg-coral/20 blur-xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-3 h-20 w-20 rounded-full bg-[#b3a177]/15 blur-lg" />
            <div className="relative">
              <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-[8px] bg-white/10 ring-1 ring-white/10">
                <Sparkles size={14} className="text-[#f4b88c]" />
              </div>
              <p className="text-[12px] font-semibold leading-snug">Nhúng reel không giới hạn</p>
              <p className="mt-1 text-[10px] leading-relaxed text-white/55">
                Nâng cấp Pro để mở khoá toàn bộ phân tích.
              </p>
              <button className="mt-3 flex h-7 items-center gap-1 rounded-md bg-white px-2.5 text-[10px] font-semibold text-ink transition hover:bg-cream">
                Khám phá Pro
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mx-3 mb-3 shrink-0 border-t border-line pt-3">
          <button
            onClick={() => navigate("settings")}
            className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition hover:bg-[#f2efe8]"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#decfc0] text-[10px] font-bold text-[#5d4d3e]">
              MA
              <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-[#5f9378] ring-2 ring-paper" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-semibold text-ink">Minh Anh</span>
              <span className="block truncate text-[9px] text-muted">Quản trị viên</span>
            </span>
            <ChevronDown size={13} className="text-[#99948b]" />
          </button>
        </div>
      </aside>
    </>
  );
}

export function MiniAddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-lg bg-coral px-3 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-coral-dark"
    >
      <Plus size={14} strokeWidth={2.5} />
      Nhúng reel
    </button>
  );
}
