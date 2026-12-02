import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FolderHeart,
  FolderPlus,
  Images,
  MoreHorizontal,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import type { Collection, Reel } from "../data";
import { COLLECTIONS, formatCompact } from "../data";
import { ReelCard } from "../components/ReelCard";
import type { ReelAction } from "../components/ReelCard";
import { cn } from "../utils/cn";

interface CollectionsProps {
  reels: Reel[];
  onReelAction: (reel: Reel, action: ReelAction) => void;
  onAddReel: () => void;
  onToast: (message: string) => void;
}

const palette = ["#ED5A3A", "#D99A3E", "#6085B1", "#63927C", "#B7819B", "#8D7CA8"];
const coverChoices = [
  "https://images.pexels.com/photos/16282825/pexels-photo-16282825.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600",
  "https://images.pexels.com/photos/11043968/pexels-photo-11043968.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600",
  "https://images.pexels.com/photos/18054793/pexels-photo-18054793.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600",
  "https://images.pexels.com/photos/31034274/pexels-photo-31034274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600",
];

function CollectionCover({
  coverReels,
  fallbackIndex,
  color,
  softColor,
}: {
  coverReels: Reel[];
  fallbackIndex: number;
  color: string;
  softColor: string;
}) {
  const images = [
    ...coverReels.map((reel) => reel.thumbnail),
    ...coverChoices.slice(fallbackIndex % coverChoices.length),
  ].slice(0, 3);

  return (
    <div
      className="relative grid h-[154px] grid-cols-[1.72fr_1fr] gap-[3px] overflow-hidden rounded-[11px]"
      style={{ backgroundColor: softColor }}
    >
      <img src={images[0]} alt="" className="h-full w-full object-cover" />
      <div className="grid grid-rows-2 gap-[3px]">
        <img src={images[1]} alt="" className="h-full w-full object-cover" />
        <div className="relative h-full w-full overflow-hidden">
          <img src={images[2]} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-ink/30 backdrop-blur-[1px]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-ink">
              <ArrowRight size={11} />
            </span>
          </div>
        </div>
      </div>
      <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-[8px] font-semibold text-ink shadow-sm backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
        {coverReels.length} reel
      </span>
    </div>
  );
}

export function Collections({ reels, onReelAction, onAddReel, onToast }: CollectionsProps) {
  const [collections, setCollections] = useState<Collection[]>(COLLECTIONS);
  const [selectedId, setSelectedId] = useState(COLLECTIONS[0].id);
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(palette[0]);
  const [created, setCreated] = useState(false);
  const selectedSectionRef = useRef<HTMLDivElement>(null);
  const [shouldScroll, setShouldScroll] = useState(false);

  const withStats = useMemo(
    () =>
      collections.map((collection, index) => {
        const items = reels.filter((reel) => reel.collectionId === collection.id);
        return {
          ...collection,
          items,
          views: items.reduce((sum, reel) => sum + reel.views, 0),
          index,
        };
      }),
    [collections, reels],
  );

  const selected = withStats.find((collection) => collection.id === selectedId) ?? withStats[0];

  useEffect(() => {
    if (shouldScroll && selectedSectionRef.current) {
      selectedSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      setShouldScroll(false);
    }
  }, [shouldScroll]);

  const openCollection = (id: string) => {
    setSelectedId(id);
    setShouldScroll(true);
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    const id = `collection-${Date.now()}`;
    const newCollection: Collection = {
      id,
      name: name.trim(),
      description: description.trim() || "Bộ sưu tập nội dung mới",
      color,
      softColor: `${color}1a`,
      updated: "Vừa tạo",
    };
    setCollections((previous) => [...previous, newCollection]);
    setSelectedId(id);
    setCreateOpen(false);
    setName("");
    setDescription("");
    setColor(palette[0]);
    setCreated(true);
    onToast(`Đã tạo bộ sưu tập “${newCollection.name}”.`);
    window.setTimeout(() => setCreated(false), 2200);
  };

  const totalViews = reels.reduce((sum, reel) => sum + reel.views, 0);

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              Nội dung
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="text-[9px] text-[#8f8a81]">
              {collections.length} bộ sưu tập · {formatCompact(totalViews)} lượt xem
            </span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            Bộ sưu tập
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Gom nhóm những reel cùng câu chuyện, cùng chiến dịch.
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-ink px-3.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#34312a]"
        >
          <FolderPlus size={14} />
          Tạo bộ sưu tập
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[18px] border border-[#e9e2d5] bg-[#f0e8d9] p-4 sm:p-5">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -right-6 -top-10 h-36 w-36 rounded-full border-[25px] border-white/30" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#b0834c] shadow-sm">
              <Sparkles size={18} />
            </span>
            <div>
              <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                {collections.length} câu chuyện, một không gian
              </h2>
              <p className="mt-1 max-w-[560px] text-[9.5px] leading-relaxed text-[#77705f]">
                Bộ sưu tập giúp bạn nhúng cả nhóm reel bằng một mã duy nhất và theo dõi hiệu suất
                theo từng chiến dịch.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[9px] text-[#948a7a]">Tổng lượt xem</p>
              <p className="text-[18px] font-bold tracking-[-0.6px] text-ink">
                {formatCompact(totalViews)}
              </p>
            </div>
            <div className="h-8 w-px bg-[#dcd2c2]" />
            <div className="text-right">
              <p className="text-[9px] text-[#948a7a]">Reel đang chạy</p>
              <p className="text-[18px] font-bold tracking-[-0.6px] text-ink">
                {reels.filter((reel) => reel.status === "active").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {withStats.map((collection, index) => (
          <article
            key={collection.id}
            className={cn(
              "group animate-rise rounded-[17px] border bg-white p-[7px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(33,31,27,0.07)]",
              selectedId === collection.id
                ? "border-[#d8cbbb] shadow-[0_0_0_2px_rgba(217,154,62,0.08)]"
                : "border-line hover:border-[#dbd5c9]",
            )}
            style={{ animationDelay: `${index * 45}ms` }}
          >
            <button onClick={() => openCollection(collection.id)} className="block w-full text-left">
              <CollectionCover
                coverReels={collection.items}
                fallbackIndex={collection.index}
                color={collection.color}
                softColor={collection.softColor}
              />
            </button>
            <div className="px-1.5 pb-1.5 pt-3">
              <div className="flex items-start justify-between gap-2">
                <button
                  onClick={() => openCollection(collection.id)}
                  className="min-w-0 text-left"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-[2.5px]"
                      style={{ backgroundColor: collection.color }}
                    />
                    <h3 className="truncate text-[12.5px] font-semibold tracking-[-0.2px] text-ink transition group-hover:text-coral-dark">
                      {collection.name}
                    </h3>
                  </div>
                  <p className="mt-1 truncate text-[9px] text-[#918c83]">
                    {collection.description}
                  </p>
                </button>
                <button
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#aba69d] transition hover:bg-cream hover:text-ink"
                  aria-label={`Tuỳ chọn ${collection.name}`}
                  onClick={() => onToast("Tính năng chỉnh sửa bộ sưu tập sẽ sớm có mặt.")}
                >
                  <MoreHorizontal size={14} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#f1ede5] pt-2.5">
                <div className="flex items-center gap-3 text-[8.5px]">
                  <span className="flex items-center gap-1 text-[#8f8a81]">
                    <Images size={10} />
                    <strong className="font-semibold text-[#5e5a53]">{collection.items.length}</strong>{" "}
                    reel
                  </span>
                  <span className="text-[#b2ada3]">·</span>
                  <span className="text-[#8f8a81]">
                    <strong className="font-semibold text-[#5e5a53]">
                      {formatCompact(collection.views)}
                    </strong>{" "}
                    lượt xem
                  </span>
                </div>
                <button
                  onClick={() => openCollection(collection.id)}
                  className="flex items-center gap-1 text-[8.5px] font-semibold text-[#6f6b63] transition hover:text-coral-dark"
                >
                  Mở <ArrowRight size={9} />
                </button>
              </div>
            </div>
          </article>
        ))}

        <button
          onClick={() => setCreateOpen(true)}
          className="group flex min-h-[230px] flex-col items-center justify-center rounded-[17px] border border-dashed border-[#d6d0c3] bg-white/40 p-5 text-center transition hover:border-coral/40 hover:bg-coral-soft/25"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-[#9b968c] shadow-sm transition group-hover:border-coral/30 group-hover:text-coral">
            <FolderPlus size={17} />
          </span>
          <span className="mt-3 text-[10.5px] font-semibold text-[#625e56] group-hover:text-ink">
            Bộ sưu tập mới
          </span>
          <span className="mt-1 max-w-[180px] text-[8px] leading-relaxed text-[#a09b91]">
            Nhóm các reel theo chiến dịch, chủ đề hoặc khách hàng.
          </span>
        </button>
      </div>

      <div ref={selectedSectionRef} className="scroll-mt-24">
        {selected && (
          <>
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-[3px]"
                  style={{ backgroundColor: selected.color }}
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-[13px] font-semibold tracking-[-0.2px] text-ink">
                      {selected.name}
                    </h2>
                    {created && selected.id.startsWith("collection-") && (
                      <span className="flex items-center gap-1 rounded-full bg-sage-soft px-1.5 py-0.5 text-[7px] font-semibold text-sage">
                        <Check size={7} /> Đã tạo
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[9px] text-[#918c83]">
                    {selected.items.length} reel · {formatCompact(selected.views)} lượt xem · Cập
                    nhật {selected.updated.toLowerCase()}
                  </p>
                </div>
              </div>
              <button
                onClick={onAddReel}
                className="flex h-8 w-fit items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-[8.5px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3] hover:text-ink"
              >
                <Plus size={10} /> Thêm reel vào bộ sưu tập
              </button>
            </div>

            {selected.items.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {selected.items.map((reel) => (
                  <ReelCard key={reel.id} reel={reel} onAction={onReelAction} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#d6d0c3] bg-white/50 px-4 py-5">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: selected.softColor, color: selected.color }}
                  >
                    <FolderHeart size={17} />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold text-ink">
                      Bộ sưu tập đang chờ reel đầu tiên
                    </p>
                    <p className="mt-0.5 text-[8.5px] text-[#9a958b]">
                      Thêm một liên kết Facebook công khai để bắt đầu câu chuyện.
                    </p>
                  </div>
                </div>
                <button
                  onClick={onAddReel}
                  className="flex h-8 shrink-0 items-center gap-1 rounded-lg bg-coral px-2.5 text-[8.5px] font-semibold text-white transition hover:bg-coral-dark"
                >
                  Nhúng reel <ChevronRight size={10} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {createOpen && (
        <div
          className="animate-fade fixed inset-0 z-[75] flex items-end justify-center bg-ink/35 backdrop-blur-[2px] p-0 sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreateOpen(false);
          }}
        >
          <div className="animate-scale-in w-full rounded-t-[22px] border border-line bg-paper p-5 shadow-float sm:max-w-[420px] sm:rounded-[20px]">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[14px] font-bold tracking-[-0.3px] text-ink">
                  Tạo bộ sưu tập
                </h2>
                <p className="mt-0.5 text-[9px] text-muted">
                  Một không gian nhỏ cho ý tưởng lớn.
                </p>
              </div>
              <button
                onClick={() => setCreateOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition hover:bg-cream hover:text-ink"
                aria-label="Đóng"
              >
                <X size={15} />
              </button>
            </div>
            <div className="mt-4">
              <label htmlFor="collection-name" className="text-[9px] font-semibold text-[#57534c]">
                Tên bộ sưu tập
              </label>
              <input
                id="collection-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="VD: Chiến dịch hè 2026"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] outline-none transition placeholder:text-[#aaa59c] focus:border-[#cec8bc] focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
                autoFocus
              />
            </div>
            <div className="mt-3">
              <label htmlFor="collection-desc" className="text-[9px] font-semibold text-[#57534c]">
                Mô tả <span className="font-normal text-[#a7a299]">(không bắt buộc)</span>
              </label>
              <input
                id="collection-desc"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Bộ sưu tập này dành cho điều gì?"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] outline-none transition placeholder:text-[#aaa59c] focus:border-[#cec8bc]"
              />
            </div>
            <div className="mt-3">
              <p className="text-[9px] font-semibold text-[#57534c]">Màu nhận diện</p>
              <div className="mt-2 flex gap-2">
                {palette.map((option) => (
                  <button
                    key={option}
                    onClick={() => setColor(option)}
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full transition",
                      color === option ? "ring-2 ring-offset-2" : "opacity-75 hover:opacity-100",
                    )}
                    style={{ backgroundColor: option, color: "white" }}
                    aria-label={`Chọn màu ${option}`}
                    aria-pressed={color === option}
                  >
                    {color === option && <Check size={11} strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setCreateOpen(false)}
                className="h-9 rounded-lg border border-line bg-white px-3 text-[9.5px] font-semibold text-[#6b675f] transition hover:border-[#d5cfc3]"
              >
                Huỷ
              </button>
              <button
                onClick={handleCreate}
                disabled={!name.trim()}
                className={cn(
                  "flex h-9 items-center gap-1.5 rounded-lg px-3 text-[9.5px] font-semibold text-white transition",
                  name.trim() ? "bg-coral hover:bg-coral-dark" : "cursor-not-allowed bg-[#b9b4aa]",
                )}
              >
                <FolderPlus size={12} /> Tạo bộ sưu tập
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
