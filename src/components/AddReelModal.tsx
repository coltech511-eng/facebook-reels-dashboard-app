import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  Globe2,
  Link2,
  Loader2,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { COLLECTIONS, PHOTO, isValidFacebookUrl } from "../data";
import { cn } from "../utils/cn";

export interface NewReelInput {
  url: string;
  title: string;
  creator: string;
  category: string;
  collectionId: string;
  thumbnail: string;
  active: boolean;
}

interface AddReelModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewReelInput) => void;
}

const categories = [
  { name: "Thời trang", image: PHOTO.fashion, collection: "summer" },
  { name: "Ẩm thực", image: PHOTO.food, collection: "vivi" },
  { name: "Du lịch", image: PHOTO.travel, collection: "travel" },
  { name: "Nhà cửa", image: PHOTO.home, collection: "home" },
  { name: "Sức khỏe", image: PHOTO.fitness, collection: "glow" },
  { name: "Làm đẹp", image: PHOTO.beauty, collection: "glow" },
  { name: "Công nghệ", image: PHOTO.tech, collection: "summer" },
  { name: "Thủ công", image: PHOTO.craft, collection: "home" },
];

const coverOptions = [
  PHOTO.fashion,
  PHOTO.food,
  PHOTO.travel,
  PHOTO.home,
  PHOTO.fitness,
  PHOTO.beauty,
  PHOTO.tech,
  PHOTO.craft,
];

function extractUrl(input: string): string {
  const trimmed = input.trim();
  if (trimmed.startsWith("<")) {
    const match = trimmed.match(/href=["']([^"']+)["']/i);
    if (match?.[1]) {
      try {
        return decodeURIComponent(match[1]);
      } catch {
        return match[1];
      }
    }
  }
  if (/^(www\.|web\.|m\.)?(facebook\.com|fb\.watch)\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function formatPreviewUrl(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace("www.", "")}${parsed.pathname.slice(0, 32)}${parsed.pathname.length > 32 ? "…" : ""}`;
  } catch {
    return url.slice(0, 42);
  }
}

export function AddReelModal({ open, onClose, onSubmit }: AddReelModalProps) {
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [creator, setCreator] = useState("");
  const [category, setCategory] = useState("Thời trang");
  const [collectionId, setCollectionId] = useState("summer");
  const [cover, setCover] = useState(PHOTO.fashion);
  const [active, setActive] = useState(true);
  const [attempted, setAttempted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const resolvedUrl = useMemo(() => extractUrl(link), [link]);
  const valid = isValidFacebookUrl(resolvedUrl);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      document.body.style.overflow = original;
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setLink("");
      setTitle("");
      setCreator("");
      setCategory("Thời trang");
      setCollectionId("summer");
      setCover(PHOTO.fashion);
      setActive(true);
      setAttempted(false);
      setLoading(false);
      setAdvanced(false);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open && !loading) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, loading, onClose]);

  if (!open) return null;

  const selectCategory = (name: string) => {
    setCategory(name);
    const next = categories.find((item) => item.name === name);
    if (next) {
      setCover(next.image);
      setCollectionId(next.collection);
    }
  };

  const handleSubmit = () => {
    setAttempted(true);
    if (!valid || loading) return;
    setLoading(true);
    window.setTimeout(() => {
      onSubmit({
        url: resolvedUrl,
        title: title.trim() || `Reel ${category.toLowerCase()} mới`,
        creator: creator.trim() || "Nguồn Facebook",
        category,
        collectionId,
        thumbnail: cover,
        active,
      });
      setLoading(false);
    }, 650);
  };

  return (
    <div
      className="animate-fade fixed inset-0 z-[80] flex items-end justify-center bg-ink/35 p-0 backdrop-blur-[3px] sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onClose();
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-reel-title"
        className="animate-scale-in flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-[24px] border border-white/50 bg-paper shadow-float sm:max-h-[90vh] sm:max-w-[590px] sm:rounded-[22px]"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-coral-soft text-coral-dark">
              <Link2 size={19} strokeWidth={2} />
            </span>
            <div>
              <h2
                id="add-reel-title"
                className="text-[15px] font-bold tracking-[-0.35px] text-ink"
              >
                Nhúng một reel Facebook
              </h2>
              <p className="mt-0.5 text-[9.5px] text-muted">
                Thêm nội dung công khai vào không gian Mộc Studio.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#8f8a81] transition hover:bg-cream hover:text-ink disabled:opacity-50"
            aria-label="Đóng"
          >
            <X size={17} />
          </button>
        </div>

        <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          <div className="mb-1 flex items-center justify-between">
            <label
              htmlFor="facebook-reel-url"
              className="text-[10px] font-semibold text-[#4e4a43]"
            >
              Liên kết reel công khai <span className="ml-0.5 text-coral">*</span>
            </label>
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[8px] font-medium text-[#8d887f] ring-1 ring-line">
              Bước 1/1
            </span>
          </div>
          <div
            className={cn(
              "flex min-h-[42px] items-center gap-2 rounded-[11px] border bg-white px-3 transition",
              valid
                ? "border-[#bcd4c5] shadow-[0_0_0_3px_rgba(100,139,118,0.07)]"
                : attempted
                  ? "border-[#e6a28f] shadow-[0_0_0_3px_rgba(236,90,60,0.06)]"
                  : "border-line focus-within:border-[#cec8bc] focus-within:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]",
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                valid ? "bg-[#608bb1]" : "bg-[#1877F2]",
              )}
            >
              f
            </span>
            <input
              ref={inputRef}
              id="facebook-reel-url"
              value={link}
              onChange={(event) => {
                setLink(event.target.value);
                setAttempted(false);
              }}
              onBlur={() => link.trim() && setAttempted(true)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="facebook.com/reel/… hoặc dán mã nhúng"
              className="h-10 w-full bg-transparent text-[10.5px] text-ink outline-none placeholder:text-[#aaa59c]"
              aria-describedby="url-help"
            />
            {valid && (
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                <Check size={10} strokeWidth={3} />
              </span>
            )}
            {!valid && link.trim() && attempted && (
              <AlertCircle size={14} className="shrink-0 text-coral" />
            )}
          </div>
          {!valid && link.trim() && attempted ? (
            <p className="mt-1.5 flex items-center gap-1 text-[8.5px] font-medium text-[#c15340]">
              <AlertCircle size={9} /> Liên kết chưa hợp lệ. Dùng đường dẫn facebook.com/reel/…
            </p>
          ) : valid ? (
            <p className="mt-1.5 flex items-center gap-1 text-[8.5px] font-medium text-sage">
              <Globe2 size={9} /> Đã nhận diện reel công khai · {formatPreviewUrl(resolvedUrl)}
            </p>
          ) : (
            <p id="url-help" className="mt-1.5 text-[8.5px] leading-relaxed text-[#a09b91]">
              Hỗ trợ facebook.com/reel, /videos và mã nhúng iframe do Facebook cung cấp.
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="reel-title" className="text-[9.5px] font-semibold text-[#57534c]">
                Tiêu đề hiển thị
              </label>
              <input
                id="reel-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Reel mới từ Facebook"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] text-ink outline-none transition placeholder:text-[#aaa59c] focus:border-[#cec8bc] focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
              />
            </div>
            <div>
              <label htmlFor="reel-creator" className="text-[9.5px] font-semibold text-[#57534c]">
                Người sáng tạo <span className="font-normal text-[#aaa59c]">(không bắt buộc)</span>
              </label>
              <input
                id="reel-creator"
                value={creator}
                onChange={(event) => setCreator(event.target.value)}
                placeholder="Nguồn Facebook"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] text-ink outline-none transition placeholder:text-[#aaa59c] focus:border-[#cec8bc] focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
              />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="reel-category" className="text-[9.5px] font-semibold text-[#57534c]">
                Danh mục
              </label>
              <div className="relative mt-1.5">
                <select
                  id="reel-category"
                  value={category}
                  onChange={(event) => selectCategory(event.target.value)}
                  className="h-10 w-full appearance-none rounded-[10px] border border-line bg-white px-3 pr-8 text-[10.5px] font-medium text-ink outline-none transition focus:border-[#cec8bc]"
                >
                  {categories.map((item) => (
                    <option key={item.name}>{item.name}</option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="reel-collection"
                className="text-[9.5px] font-semibold text-[#57534c]"
              >
                Bộ sưu tập
              </label>
              <div className="relative mt-1.5">
                <select
                  id="reel-collection"
                  value={collectionId}
                  onChange={(event) => setCollectionId(event.target.value)}
                  className="h-10 w-full appearance-none rounded-[10px] border border-line bg-white px-3 pr-8 text-[10.5px] font-medium text-ink outline-none transition focus:border-[#cec8bc]"
                >
                  {COLLECTIONS.map((collection) => (
                    <option key={collection.id} value={collection.id}>
                      {collection.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <label className="text-[9.5px] font-semibold text-[#57534c]">Ảnh bìa hiển thị</label>
              <span className="flex items-center gap-1 text-[8px] text-[#a09b91]">
                <Sparkles size={8} className="text-butter" /> Tự động gợi ý theo danh mục
              </span>
            </div>
            <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
              {coverOptions.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setCover(image)}
                  className={cn(
                    "relative h-[58px] w-[43px] shrink-0 overflow-hidden rounded-[7px] border-2 transition",
                    cover === image
                      ? "border-coral ring-2 ring-coral/15"
                      : "border-transparent opacity-65 hover:opacity-100",
                  )}
                  aria-label={`Chọn ảnh bìa ${index + 1}`}
                  aria-pressed={cover === image}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                  {cover === image && (
                    <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-coral text-white">
                      <Check size={8} strokeWidth={3} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3.5 rounded-xl border border-line bg-white">
            <button
              onClick={() => setAdvanced((value) => !value)}
              className="flex w-full items-center justify-between px-3 py-2.5 text-left"
              aria-expanded={advanced}
            >
              <span className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#66625a]">
                <Eye size={11} className="text-muted" />
                Tuỳ chọn hiển thị
              </span>
              <ChevronDown
                size={12}
                className={cn("text-muted transition", advanced && "rotate-180")}
              />
            </button>
            {advanced && (
              <div className="animate-fade border-t border-line px-3 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[9.5px] font-medium text-[#57534c]">
                      Hiển thị reel ngay
                    </p>
                    <p className="mt-0.5 text-[8px] text-[#9c978d]">
                      Reel sẽ xuất hiện trên mọi vị trí đã nhúng.
                    </p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={active}
                    onClick={() => setActive((value) => !value)}
                    className={cn(
                      "relative h-[21px] w-[36px] shrink-0 rounded-full transition-colors",
                      active ? "bg-sage" : "bg-[#ddd8ce]",
                    )}
                    aria-label="Hiển thị reel ngay"
                  >
                    <span
                      className={cn(
                        "absolute top-[3px] h-[15px] w-[15px] rounded-full bg-white shadow-sm transition-transform",
                        active ? "translate-x-[18px]" : "translate-x-[3px]",
                      )}
                    />
                  </button>
                </div>
                <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-[#f7f4ee] px-2.5 py-2">
                  <Lock size={10} className="mt-0.5 shrink-0 text-[#8f8a81]" />
                  <p className="text-[8px] leading-relaxed text-[#858077]">
                    Chỉ reel ở chế độ <strong className="font-semibold">công khai</strong> mới có
                    thể nhúng. Reelly không yêu cầu quyền truy cập tài khoản Facebook.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#eadfcd] bg-[#fbf5e9] px-3 py-2.5">
            <Globe2 size={14} className="shrink-0 text-[#b48039]" />
            <p className="text-[8.5px] leading-relaxed text-[#806e52]">
              Mã nhúng sử dụng Facebook Plugin chính thức. Kích thước hiển thị có thể chỉnh lại
              trong chi tiết từng reel.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-[#faf8f4] px-5 py-3.5 sm:px-6">
          <button
            onClick={onClose}
            disabled={loading}
            className="h-9 rounded-[9px] border border-line bg-white px-4 text-[10px] font-semibold text-[#6b675f] transition hover:border-[#d7d1c5] hover:text-ink disabled:opacity-50"
          >
            Huỷ
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden text-[8px] text-[#a19c92] sm:block">
              {valid ? "Sẵn sàng nhúng" : "Cần liên kết hợp lệ"}
            </span>
            <button
              onClick={handleSubmit}
              disabled={loading || (attempted && !valid)}
              className={cn(
                "flex h-9 min-w-[128px] items-center justify-center gap-1.5 rounded-[9px] px-4 text-[10px] font-semibold text-white shadow-sm transition",
                loading || (attempted && !valid)
                  ? "cursor-not-allowed bg-[#b9b4aa]"
                  : "bg-coral hover:bg-coral-dark",
              )}
            >
              {loading ? (
                <>
                  <Loader2 size={13} className="animate-spin" /> Đang nhúng...
                </>
              ) : (
                <>
                  Nhúng reel
                  <ArrowRight size={13} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
