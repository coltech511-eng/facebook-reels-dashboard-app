import { useCallback, useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { AddReelModal } from "./components/AddReelModal";
import type { NewReelInput } from "./components/AddReelModal";
import { ReelDetailDrawer } from "./components/ReelDetailDrawer";
import type { ReelAction } from "./components/ReelCard";
import { Dashboard } from "./pages/Dashboard";
import { Library } from "./pages/Library";
import { Collections } from "./pages/Collections";
import { Analytics } from "./pages/Analytics";
import { ActivityLog } from "./pages/ActivityLog";
import { Settings } from "./pages/Settings";
import type { Page, Reel } from "./data";
import {
  INITIAL_REELS,
  REELS_STORAGE_KEY,
  engagementRate,
  formatFull,
  makeEmbedCode,
} from "./data";

const AVATAR_COLORS = ["#E9B9A8", "#D8C8A7", "#B5C8B3", "#E5C1C3", "#BFC9D6", "#D6C4AE"];

function toInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "FB";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function toHandle(name: string): string {
  const normalized = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.|\.$/g, "");
  return normalized || "facebook.creator";
}

function loadReels(): Reel[] {
  try {
    const stored = window.localStorage.getItem(REELS_STORAGE_KEY);
    if (!stored) return INITIAL_REELS;
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_REELS;
    return parsed.map((reel: Reel) => ({
      ...reel,
      status: reel.status === "syncing" ? "active" : reel.status,
    }));
  } catch {
    return INITIAL_REELS;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [reels, setReels] = useState<Reel[]>(loadReels);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(reels));
    } catch {
      // Bộ nhớ cục bộ có thể bị chặn; ứng dụng vẫn hoạt động trong phiên hiện tại.
    }
  }, [reels]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const navigate = useCallback((page: Page) => {
    setActivePage(page);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openReel = useCallback((reel: Reel) => {
    setSelectedId(reel.id);
  }, []);

  const handleReelAction = useCallback(
    (reel: Reel, action: ReelAction) => {
      if (action === "open") {
        setSelectedId(reel.id);
        return;
      }

      if (action === "favorite") {
        setReels((current) =>
          current.map((item) =>
            item.id === reel.id ? { ...item, isFavorite: !item.isFavorite } : item,
          ),
        );
        showToast(reel.isFavorite ? "Đã bỏ lưu reel." : "Đã lưu reel vào mục yêu thích.");
        return;
      }

      if (action === "toggle") {
        const nextStatus = reel.status === "active" ? "paused" : "active";
        setReels((current) =>
          current.map((item) => (item.id === reel.id ? { ...item, status: nextStatus } : item)),
        );
        showToast(
          nextStatus === "active"
            ? "Reel đã được hiển thị trở lại."
            : "Đã tạm dừng hiển thị reel. Reel gốc không bị ảnh hưởng.",
        );
        return;
      }

      if (action === "copy") {
        const code = makeEmbedCode(reel.url);
        navigator.clipboard
          .writeText(code)
          .then(() => showToast("Đã sao chép mã nhúng reel."))
          .catch(() => showToast("Không thể sao chép mã nhúng. Hãy thử lại."));
        return;
      }

      if (action === "delete") {
        setReels((current) => current.filter((item) => item.id !== reel.id));
        setSelectedId(null);
        showToast(`Đã xoá “${reel.title}” khỏi thư viện.`);
      }
    },
    [showToast],
  );

  const handleAddReel = useCallback(
    (input: NewReelInput) => {
      const newId = `reel-${Date.now()}`;
      const newReel: Reel = {
        id: newId,
        title: input.title,
        creator: input.creator,
        handle: toHandle(input.creator),
        initials: toInitials(input.creator),
        avatarColor: AVATAR_COLORS[reels.length % AVATAR_COLORS.length],
        thumbnail: input.thumbnail,
        url: input.url,
        category: input.category,
        collectionId: input.collectionId,
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        duration: "0:45",
        status: input.active ? "syncing" : "paused",
        addedLabel: "Vừa xong",
        addedAt: new Date().toISOString(),
        isNew: true,
      };
      setReels((current) => [newReel, ...current]);
      setAddOpen(false);
      setActivePage("reels");
      showToast("Đã thêm reel vào thư viện. Đang lấy số liệu công khai...");

      window.setTimeout(() => {
        setReels((current) =>
          current.map((item) =>
            item.id === newId
              ? {
                  ...item,
                  status: item.status === "syncing" ? "active" : item.status,
                  views: 18400,
                  likes: 1260,
                  comments: 48,
                  shares: 76,
                }
              : item,
          ),
        );
      }, 2200);
    },
    [reels.length, showToast],
  );

  const handleExport = useCallback(() => {
    const header = [
      "Tiêu đề",
      "Người sáng tạo",
      "Danh mục",
      "Bộ sưu tập",
      "Lượt xem",
      "Cảm xúc",
      "Bình luận",
      "Chia sẻ",
      "Tỷ lệ tương tác (%)",
      "Trạng thái",
      "Liên kết",
    ].join(",");

    const rows = reels.map((reel) =>
      [
        `"${reel.title.replace(/"/g, '""')}"`,
        `"${reel.creator.replace(/"/g, '""')}"`,
        `"${reel.category}"`,
        `"${reel.collectionId}"`,
        reel.views,
        reel.likes,
        reel.comments,
        reel.shares,
        engagementRate(reel).toFixed(2),
        reel.status === "active" ? "Đang hiển thị" : "Tạm dừng",
        `"${reel.url}"`,
      ].join(","),
    );

    const blob = new Blob([`\uFEFF${header}\n${rows.join("\n")}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reelly-bao-cao-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Đã xuất báo cáo ${formatFull(reels.length)} reel.`);
  }, [reels, showToast]);

  const selectedReel = reels.find((reel) => reel.id === selectedId) ?? null;
  const collectionCount = new Set(reels.map((reel) => reel.collectionId)).size;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        reelCount={reels.length}
        collectionCount={collectionCount}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-col lg:pl-[256px]">
        <Header
          activePage={activePage}
          reels={reels}
          onMenu={() => setMobileSidebarOpen(true)}
          onOpenReel={openReel}
          onNavigate={navigate}
          onAddReel={() => setAddOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1560px] flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {activePage === "dashboard" && (
            <Dashboard
              reels={reels}
              onAddReel={() => setAddOpen(true)}
              onReelAction={handleReelAction}
              onNavigate={navigate}
              onExport={handleExport}
            />
          )}
          {activePage === "reels" && (
            <Library
              reels={reels}
              onAddReel={() => setAddOpen(true)}
              onReelAction={handleReelAction}
              onToast={showToast}
            />
          )}
          {activePage === "collections" && (
            <Collections
              reels={reels}
              onReelAction={handleReelAction}
              onAddReel={() => setAddOpen(true)}
              onToast={showToast}
            />
          )}
          {activePage === "analytics" && (
            <Analytics reels={reels} onReelAction={handleReelAction} onExport={handleExport} />
          )}
          {activePage === "activity" && <ActivityLog reels={reels} onToast={showToast} />}
          {activePage === "settings" && <Settings onToast={showToast} />}
        </main>

        <footer className="mx-auto flex w-full max-w-[1560px] flex-col items-center justify-between gap-2 border-t border-line/70 px-4 py-4 text-[8px] text-[#a09b91] sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Reelly · Nội dung công khai, kết nối an toàn.</p>
          <div className="flex items-center gap-3">
            <button className="transition hover:text-ink" onClick={() => navigate("settings")}>
              Quyền riêng tư
            </button>
            <span className="h-[3px] w-[3px] rounded-full bg-[#cbc6bc]" />
            <button className="transition hover:text-ink" onClick={() => navigate("settings")}>
              Điều khoản
            </button>
            <span className="h-[3px] w-[3px] rounded-full bg-[#cbc6bc]" />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" /> Mọi hệ thống hoạt động
            </span>
          </div>
        </footer>
      </div>

      <AddReelModal open={addOpen} onClose={() => setAddOpen(false)} onSubmit={handleAddReel} />

      <ReelDetailDrawer
        reel={selectedReel}
        onClose={() => setSelectedId(null)}
        onAction={handleReelAction}
        onToast={showToast}
        onAddReel={() => setAddOpen(true)}
      />

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-4 left-4 right-4 z-[100] flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#292720] px-3.5 py-3 text-white shadow-float sm:bottom-5 sm:left-auto sm:right-5 sm:w-auto sm:max-w-[390px]"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-white">
            <Check size={12} strokeWidth={3} />
          </span>
          <p className="flex-1 text-[9.5px] leading-relaxed text-white/90">{toast.message}</p>
          <button
            onClick={() => setToast(null)}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white/40 transition hover:bg-white/10 hover:text-white"
            aria-label="Đóng thông báo"
          >
            <X size={12} />
          </button>
        </div>
      )}
    </div>
  );
}
