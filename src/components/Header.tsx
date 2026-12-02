import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ChevronRight,
  CircleHelp,
  Command,
  Menu,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { Page, Reel } from "../data";
import { formatCompact } from "../data";
import { Avatar } from "./ui";
import { cn } from "../utils/cn";

const pageLabels: Record<Page, string> = {
  dashboard: "Tổng quan",
  reels: "Thư viện Reels",
  collections: "Bộ sưu tập",
  analytics: "Phân tích",
  activity: "Nhật ký hoạt động",
  settings: "Cài đặt",
};

interface HeaderProps {
  activePage: Page;
  reels: Reel[];
  onMenu: () => void;
  onOpenReel: (reel: Reel) => void;
  onNavigate: (page: Page) => void;
  onAddReel: () => void;
}

function SearchResults({
  query,
  reels,
  onOpenReel,
  onViewAll,
}: {
  query: string;
  reels: Reel[];
  onOpenReel: (reel: Reel) => void;
  onViewAll: () => void;
}) {
  const q = query.trim().toLowerCase();
  const matches = (q
    ? reels.filter((reel) =>
        [reel.title, reel.creator, reel.handle, reel.category].some((value) =>
          value.toLowerCase().includes(q),
        ),
      )
    : reels.slice(0, 3)
  ).slice(0, 5);

  return (
    <div className="animate-scale-in absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-float">
      <div className="flex items-center justify-between px-2.5 pb-1.5 pt-1">
        <p className="text-[9px] font-semibold uppercase tracking-[1.3px] text-[#9e9a90]">
          {q ? `${matches.length} kết quả phù hợp` : "Truy cập gần đây"}
        </p>
        {q && <span className="text-[9px] text-muted">Reel & người sáng tạo</span>}
      </div>
      {matches.length === 0 ? (
        <div className="px-3 py-8 text-center">
          <p className="text-[12px] font-semibold text-ink">Không tìm thấy reel nào</p>
          <p className="mt-1 text-[10px] text-muted">Thử tên người sáng tạo hoặc danh mục khác.</p>
        </div>
      ) : (
        <div className="space-y-0.5">
          {matches.map((reel) => (
            <button
              key={reel.id}
              onClick={() => onOpenReel(reel)}
              className="group flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition hover:bg-cream"
            >
              <img
                src={reel.thumbnail}
                alt=""
                className="h-10 w-8 shrink-0 rounded-[6px] object-cover"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-semibold text-ink">{reel.title}</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[9px] text-muted">
                  <span>@{reel.handle}</span>
                  <span className="h-[2.5px] w-[2.5px] rounded-full bg-[#bcb7ae]" />
                  <span>{formatCompact(reel.views)} lượt xem</span>
                </span>
              </span>
              <span className="rounded-md bg-[#f4f1ea] px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-muted">
                Reel
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="mt-1 border-t border-line pt-1.5">
        <button
          onClick={onViewAll}
          className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-[#5a574f] transition hover:bg-cream hover:text-ink"
        >
          Mở toàn bộ thư viện
          <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}

export function Header({
  activePage,
  reels,
  onMenu,
  onOpenReel,
  onNavigate,
  onAddReel,
}: HeaderProps) {
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery("");
    setSearchFocused(false);
    setMobileSearchOpen(false);
    setNotificationsOpen(false);
  }, [activePage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (window.innerWidth < 1024) {
          setMobileSearchOpen(true);
          setTimeout(() => mobileInputRef.current?.focus(), 50);
        } else {
          inputRef.current?.focus();
          setSearchFocused(true);
        }
      }
      if (event.key === "Escape") {
        setSearchFocused(false);
        setMobileSearchOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => mobileInputRef.current?.focus(), 80);
    } else if (!searchFocused) {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileSearchOpen, searchFocused]);

  const openResult = (reel: Reel) => {
    setSearchFocused(false);
    setMobileSearchOpen(false);
    setQuery("");
    onOpenReel(reel);
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur-md">
        <div className="flex h-[68px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            onClick={onMenu}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-ink lg:hidden"
            aria-label="Mở menu điều hướng"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-2 lg:hidden">
            <div className="relative flex h-6 w-6 items-center justify-center rounded-lg bg-ink">
              <span className="absolute h-3.5 w-3.5 rounded-full border border-white/90" />
              <span className="absolute h-1 w-1 rounded-full bg-coral" />
            </div>
            <span className="text-[16px] font-bold tracking-[-0.7px] text-ink">reelly</span>
          </div>

          <div className="hidden min-w-0 items-center gap-2 lg:flex">
            <span className="text-[11px] font-medium text-muted">Mộc Studio</span>
            <ChevronRight size={12} className="text-[#b3aea4]" />
            <span className="text-[11px] font-semibold text-ink">{pageLabels[activePage]}</span>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[380px] lg:block">
            <div
              className={cn(
                "flex h-9 items-center gap-2 rounded-[10px] border bg-white/75 px-3 transition",
                searchFocused
                  ? "border-[#d3cec3] bg-white shadow-[0_0_0_3px_rgba(236,90,60,0.06)]"
                  : "border-line hover:border-[#d8d2c6]",
              )}
            >
              <Search size={14} className="shrink-0 text-[#969188]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 150)}
                placeholder="Tìm reel, người sáng tạo..."
                className="h-full w-full border-0 bg-transparent text-[11px] text-ink outline-none placeholder:text-[#a7a299]"
                aria-label="Tìm kiếm reel"
              />
              {query ? (
                <button
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => setQuery("")}
                  className="text-muted hover:text-ink"
                  aria-label="Xoá tìm kiếm"
                >
                  <X size={12} />
                </button>
              ) : (
                <span className="flex shrink-0 items-center gap-0.5 rounded-[5px] border border-[#e5e0d6] bg-[#f7f4ee] px-1.5 py-0.5 text-[8px] font-medium text-[#99938a]">
                  <Command size={8} /> K
                </span>
              )}
            </div>
            {searchFocused && (
              <SearchResults
                query={query}
                reels={reels}
                onOpenReel={openResult}
                onViewAll={() => {
                  setSearchFocused(false);
                  onNavigate("reels");
                }}
              />
            )}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              onClick={() => {
                setMobileSearchOpen(true);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#77736a] transition hover:bg-white hover:text-ink lg:hidden"
              aria-label="Tìm kiếm"
            >
              <Search size={18} />
            </button>

            <button
              onClick={onAddReel}
              className="hidden h-9 items-center gap-1.5 rounded-[10px] bg-coral px-3.5 text-[11px] font-semibold text-white shadow-[0_2px_8px_rgba(236,90,60,0.2)] transition hover:bg-coral-dark sm:flex"
            >
              <Plus size={14} strokeWidth={2.5} />
              <span className="hidden md:inline">Nhúng reel</span>
            </button>

            <div className="mx-0.5 hidden h-5 w-px bg-line sm:block" />

            <button
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#77736a] transition hover:bg-white hover:text-ink sm:flex"
              aria-label="Trợ giúp"
              title="Trợ giúp & hướng dẫn"
            >
              <CircleHelp size={17} strokeWidth={1.8} />
            </button>

            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((value) => !value)}
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-full transition",
                  notificationsOpen
                    ? "bg-white text-ink shadow-sm"
                    : "text-[#77736a] hover:bg-white hover:text-ink",
                )}
                aria-label="Thông báo"
                aria-expanded={notificationsOpen}
              >
                <Bell size={17} strokeWidth={1.8} />
                <span className="absolute right-[9px] top-[8px] h-[5px] w-[5px] rounded-full bg-coral ring-2 ring-cream" />
              </button>
            </div>

            <button
              onClick={() => onNavigate("settings")}
              className="group ml-1 flex items-center gap-2 rounded-full p-0.5 pr-1 transition hover:bg-white sm:pr-2"
              aria-label="Mở cài đặt tài khoản"
            >
              <Avatar initials="MA" color="#decfc0" size="sm" className="ring-2 ring-white" />
              <span className="hidden text-[10px] font-semibold text-ink xl:block">Minh Anh</span>
            </button>
          </div>
        </div>
      </header>

      {notificationsOpen && (
        <>
          <button
            className="fixed inset-0 z-30 cursor-default"
            aria-label="Đóng thông báo"
            onClick={() => setNotificationsOpen(false)}
          />
          <div className="animate-scale-in fixed right-4 top-[60px] z-40 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-line bg-white shadow-float sm:right-6">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-[12px] font-semibold text-ink">Thông báo</p>
              <span className="rounded-full bg-coral-soft px-2 py-0.5 text-[9px] font-semibold text-coral-dark">
                2 mới
              </span>
            </div>
            <div className="p-1.5">
              <div className="flex gap-2.5 rounded-xl px-2.5 py-2.5 transition hover:bg-cream">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
                  <Bell size={12} />
                </span>
                <div>
                  <p className="text-[10.5px] leading-relaxed text-[#4d4a44]">
                    <strong className="font-semibold text-ink">14 reel mới</strong> vừa được đồng bộ
                    từ Facebook.
                  </p>
                  <p className="mt-1 text-[9px] text-muted">2 giờ trước</p>
                </div>
              </div>
              <div className="flex gap-2.5 rounded-xl px-2.5 py-2.5 transition hover:bg-cream">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-butter-soft text-butter">
                  <Bell size={12} />
                </span>
                <div>
                  <p className="text-[10.5px] leading-relaxed text-[#4d4a44]">
                    Bộ sưu tập <strong className="font-semibold text-ink">Mùa hè 2026</strong> đạt
                    1 triệu lượt xem.
                  </p>
                  <p className="mt-1 text-[9px] text-muted">Hôm qua</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setNotificationsOpen(false);
                onNavigate("activity");
              }}
              className="w-full border-t border-line py-2.5 text-[10px] font-semibold text-[#5a574f] transition hover:bg-cream hover:text-ink"
            >
              Xem toàn bộ hoạt động
            </button>
          </div>
        </>
      )}

      {mobileSearchOpen && (
        <div className="animate-fade fixed inset-0 z-[60] bg-cream lg:hidden">
          <div className="flex h-[68px] items-center gap-2 border-b border-line px-4">
            <div className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-line bg-white px-3">
              <Search size={16} className="text-muted" />
              <input
                ref={mobileInputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm reel, người sáng tạo..."
                className="w-full bg-transparent text-[12px] outline-none placeholder:text-[#a7a299]"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Xoá tìm kiếm">
                  <X size={14} className="text-muted" />
                </button>
              )}
            </div>
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="px-2 text-[11px] font-semibold text-ink"
            >
              Đóng
            </button>
          </div>
          <div className="p-4">
            <div className="relative">
              <SearchResults
                query={query}
                reels={reels}
                onOpenReel={openResult}
                onViewAll={() => {
                  setMobileSearchOpen(false);
                  onNavigate("reels");
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
