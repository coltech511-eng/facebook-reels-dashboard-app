export type Page =
  | "dashboard"
  | "reels"
  | "collections"
  | "analytics"
  | "activity"
  | "settings";

export type ReelStatus = "active" | "paused" | "syncing";

export interface Reel {
  id: string;
  title: string;
  creator: string;
  handle: string;
  initials: string;
  avatarColor: string;
  thumbnail: string;
  url: string;
  category: string;
  collectionId: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  duration: string;
  status: ReelStatus;
  addedLabel: string;
  addedAt: string;
  isFavorite?: boolean;
  isNew?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  color: string;
  softColor: string;
  updated: string;
}

export const REELS_STORAGE_KEY = "reelly.reels.v1";

export const PHOTO = {
  fashion:
    "https://images.pexels.com/photos/38948856/pexels-photo-38948856.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  fashionAlt:
    "https://images.pexels.com/photos/16282825/pexels-photo-16282825.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  food:
    "https://images.pexels.com/photos/32698015/pexels-photo-32698015.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  travel:
    "https://images.pexels.com/photos/30979900/pexels-photo-30979900.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  cafe:
    "https://images.pexels.com/photos/38884681/pexels-photo-38884681.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  home:
    "https://images.pexels.com/photos/8680790/pexels-photo-8680790.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  fitness:
    "https://images.pexels.com/photos/7592374/pexels-photo-7592374.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  beauty:
    "https://images.pexels.com/photos/4612146/pexels-photo-4612146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  tech:
    "https://images.pexels.com/photos/5586316/pexels-photo-5586316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  craft:
    "https://images.pexels.com/photos/33878963/pexels-photo-33878963.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};

export const THUMBNAIL_OPTIONS = [
  PHOTO.fashion,
  PHOTO.food,
  PHOTO.travel,
  PHOTO.home,
  PHOTO.fitness,
  PHOTO.beauty,
  PHOTO.tech,
  PHOTO.craft,
];

export const COLLECTIONS: Collection[] = [
  {
    id: "summer",
    name: "Mùa hè 2026",
    description: "Thời trang & công nghệ",
    color: "#ED5A3A",
    softColor: "#FCEAE4",
    updated: "2 giờ trước",
  },
  {
    id: "vivi",
    name: "Vị Việt",
    description: "Ẩm thực và chuyện quê hương",
    color: "#D99A3E",
    softColor: "#FBF1DE",
    updated: "Hôm qua",
  },
  {
    id: "travel",
    name: "Đi để trở về",
    description: "Hành trình khắp Việt Nam",
    color: "#6085B1",
    softColor: "#EAF0F8",
    updated: "3 ngày trước",
  },
  {
    id: "home",
    name: "Tổ ấm nhỏ",
    description: "Nhà cửa, decor và thủ công",
    color: "#63927C",
    softColor: "#E8F2ED",
    updated: "4 ngày trước",
  },
  {
    id: "glow",
    name: "Glow together",
    description: "Chăm sóc da và sức khỏe",
    color: "#B7819B",
    softColor: "#F5EAF0",
    updated: "1 tuần trước",
  },
];

export const INITIAL_REELS: Reel[] = [
  {
    id: "reel-01",
    title: "5 cách phối đồ mùa hè cho nàng công sở",
    creator: "Linh Đan",
    handle: "linhdan.styles",
    initials: "LĐ",
    avatarColor: "#E9B9A8",
    thumbnail: PHOTO.fashion,
    url: "https://www.facebook.com/reel/264819375620114",
    category: "Thời trang",
    collectionId: "summer",
    views: 1240000,
    likes: 98400,
    comments: 1240,
    shares: 3600,
    duration: "0:42",
    status: "active",
    addedLabel: "Hôm nay, 09:24",
    addedAt: "2026-06-24T09:24:00",
    isFavorite: true,
  },
  {
    id: "reel-02",
    title: "Bún bò Huế chuẩn vị trong 30 phút",
    creator: "Hải Anh",
    handle: "haianh.eats",
    initials: "HA",
    avatarColor: "#D8C8A7",
    thumbnail: PHOTO.food,
    url: "https://www.facebook.com/reel/1946728462951073",
    category: "Ẩm thực",
    collectionId: "vivi",
    views: 328000,
    likes: 26700,
    comments: 842,
    shares: 1210,
    duration: "0:58",
    status: "active",
    addedLabel: "Hôm nay, 08:12",
    addedAt: "2026-06-24T08:12:00",
  },
  {
    id: "reel-03",
    title: "Đà Lạt 3N2Đ dưới 2 triệu từ Sài Gòn",
    creator: "Minh Quân",
    handle: "minhquan.travel",
    initials: "MQ",
    avatarColor: "#B5C8B3",
    thumbnail: PHOTO.travel,
    url: "https://www.facebook.com/reel/1257401938461028",
    category: "Du lịch",
    collectionId: "travel",
    views: 892000,
    likes: 71300,
    comments: 2100,
    shares: 5300,
    duration: "1:04",
    status: "active",
    addedLabel: "Hôm qua, 17:35",
    addedAt: "2026-06-23T17:35:00",
    isFavorite: true,
  },
  {
    id: "reel-04",
    title: "Căn hộ 45m² ấm áp nhờ 5 món nội thất này",
    creator: "Thảo Vy",
    handle: "thaovy.home",
    initials: "TV",
    avatarColor: "#C9B6A0",
    thumbnail: PHOTO.home,
    url: "https://www.facebook.com/reel/1036284516392417",
    category: "Nhà cửa",
    collectionId: "home",
    views: 156000,
    likes: 14200,
    comments: 402,
    shares: 610,
    duration: "0:36",
    status: "active",
    addedLabel: "Hôm qua, 11:20",
    addedAt: "2026-06-23T11:20:00",
  },
  {
    id: "reel-05",
    title: "Chuỗi 10 phút giãn cơ cho dân văn phòng",
    creator: "Gia Bảo",
    handle: "giabao.moves",
    initials: "GB",
    avatarColor: "#BCC7C4",
    thumbnail: PHOTO.fitness,
    url: "https://www.facebook.com/reel/992154863401735",
    category: "Sức khỏe",
    collectionId: "glow",
    views: 675000,
    likes: 48900,
    comments: 1560,
    shares: 3200,
    duration: "0:47",
    status: "active",
    addedLabel: "22/06, 19:04",
    addedAt: "2026-06-22T19:04:00",
  },
  {
    id: "reel-06",
    title: "Skincare tối giản cho da dầu mùa hè",
    creator: "Mai Anh",
    handle: "maianh.glow",
    initials: "MA",
    avatarColor: "#E5C1C3",
    thumbnail: PHOTO.beauty,
    url: "https://www.facebook.com/reel/1470285937109482",
    category: "Làm đẹp",
    collectionId: "glow",
    views: 1400000,
    likes: 112000,
    comments: 2800,
    shares: 6400,
    duration: "0:51",
    status: "active",
    addedLabel: "22/06, 14:28",
    addedAt: "2026-06-22T14:28:00",
    isFavorite: true,
  },
  {
    id: "reel-07",
    title: "Mẹo dùng iPhone mình ước biết sớm hơn",
    creator: "Đức Huy",
    handle: "duchuy.tech",
    initials: "ĐH",
    avatarColor: "#BFC9D6",
    thumbnail: PHOTO.tech,
    url: "https://www.facebook.com/reel/883047419280552",
    category: "Công nghệ",
    collectionId: "summer",
    views: 240000,
    likes: 19400,
    comments: 740,
    shares: 980,
    duration: "0:34",
    status: "paused",
    addedLabel: "20/06, 10:16",
    addedAt: "2026-06-20T10:16:00",
  },
  {
    id: "reel-08",
    title: "Chiếc bát gốm đầu tay: từ đất đến bàn ăn",
    creator: "Ngọc Hân",
    handle: "ngochan.craft",
    initials: "NH",
    avatarColor: "#D6C4AE",
    thumbnail: PHOTO.craft,
    url: "https://www.facebook.com/reel/631982054483610",
    category: "Thủ công",
    collectionId: "home",
    views: 490000,
    likes: 36800,
    comments: 1130,
    shares: 2200,
    duration: "0:45",
    status: "active",
    addedLabel: "19/06, 16:40",
    addedAt: "2026-06-19T16:40:00",
  },
];

export const CHART_DATA = {
  "7d": {
    label: "7 ngày qua",
    previousLabel: "7 ngày trước",
    labels: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
    views: [312000, 358000, 341000, 428000, 476000, 442000, 536000],
    interactions: [28400, 31200, 29800, 38400, 42700, 40100, 48600],
    previous: [286000, 330000, 315000, 392000, 439000, 406000, 501000],
  },
  "30d": {
    label: "30 ngày qua",
    previousLabel: "30 ngày trước",
    labels: ["01/06", "04/06", "07/06", "10/06", "13/06", "16/06", "19/06", "22/06", "24/06"],
    views: [218000, 284000, 268000, 352000, 398000, 376000, 469000, 512000, 566000],
    interactions: [19200, 24800, 23100, 30600, 35800, 33400, 41200, 45100, 49800],
    previous: [200000, 262000, 248000, 326000, 368000, 346000, 432000, 471000, 520000],
  },
  "90d": {
    label: "90 ngày qua",
    previousLabel: "90 ngày trước",
    labels: ["T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
    views: [146000, 178000, 212000, 196000, 258000, 284000, 312000, 296000, 368000, 412000],
    interactions: [12800, 15400, 18600, 17200, 22600, 24900, 27800, 26400, 33100, 37200],
    previous: [130000, 160000, 195000, 180000, 238000, 260000, 290000, 272000, 335000, 376000],
  },
} as const;

export type ChartRange = keyof typeof CHART_DATA;

export const ACTIVITY = [
  {
    id: "a1",
    person: "Minh Anh",
    initials: "MA",
    color: "#F3D5B5",
    action: "đã nhúng một reel mới vào",
    target: "Mùa hè 2026",
    time: "12 phút trước",
    type: "embed",
  },
  {
    id: "a2",
    person: "Hệ thống",
    initials: "RL",
    color: "#DDE7DC",
    action: "đã đồng bộ",
    target: "14 reel công khai",
    time: "2 giờ trước",
    type: "sync",
  },
  {
    id: "a3",
    person: "Thu Hà",
    initials: "TH",
    color: "#E8D4DD",
    action: "đã bình luận về",
    target: "Bún bò Huế chuẩn vị",
    time: "4 giờ trước",
    type: "comment",
  },
  {
    id: "a4",
    person: "Minh Anh",
    initials: "MA",
    color: "#F3D5B5",
    action: "đã chia sẻ bộ sưu tập",
    target: "Vị Việt",
    time: "Hôm qua",
    type: "share",
  },
];

export function formatCompact(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1).replace(".", ",")} Tr`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(value >= 100_000 ? 0 : 1).replace(".", ",")}K`;
  }
  return new Intl.NumberFormat("vi-VN").format(value);
}

export function formatFull(value: number): string {
  return new Intl.NumberFormat("vi-VN").format(value);
}

export function engagementRate(reel: Reel): number {
  if (!reel.views) return 0;
  return ((reel.likes + reel.comments + reel.shares) / reel.views) * 100;
}

export function makeEmbedCode(url: string, width = 400, height = 720): string {
  const pluginUrl = `https://www.facebook.com/plugins/video.php?height=${height}&href=${encodeURIComponent(url)}&show_text=false&width=${width}`;
  return `<iframe title="Facebook Reel" src="${pluginUrl}" width="${width}" height="${height}" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
}

export function isValidFacebookUrl(url: string): boolean {
  return /^(https?:\/\/)?(www\.|web\.|m\.)?(facebook\.com|fb\.watch)\/.+/i.test(url.trim());
}

export function relativeSyncLabel(): string {
  return "Vừa đồng bộ";
}
