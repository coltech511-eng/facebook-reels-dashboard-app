import { useState } from "react";
import {
  Bell,
  Check,
  ChevronRight,
  Globe2,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  LogOut,
  MonitorPlay,
  Save,
  Settings2,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import { Avatar } from "../components/ui";
import { cn } from "../utils/cn";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  );
}

type Tab = "profile" | "workspace" | "integration" | "notifications";

const tabs: { id: Tab; label: string; description: string; icon: typeof UserRound }[] = [
  { id: "profile", label: "Tài khoản", description: "Thông tin cá nhân", icon: UserRound },
  { id: "workspace", label: "Không gian làm việc", description: "Mộc Studio & thành viên", icon: Users },
  { id: "integration", label: "Kết nối Facebook", description: "Nguồn reel công khai", icon: Link2 },
  { id: "notifications", label: "Thông báo", description: "Email và hoạt động", icon: Bell },
];

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "relative h-[21px] w-[36px] shrink-0 rounded-full transition-colors",
        checked ? "bg-sage" : "bg-[#dcd7ce]",
      )}
      aria-label={label}
    >
      <span
        className={cn(
          "absolute top-[3px] h-[15px] w-[15px] rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-[18px]" : "translate-x-[3px]",
        )}
      />
    </button>
  );
}

export function Settings({ onToast }: { onToast: (message: string) => void }) {
  const [tab, setTab] = useState<Tab>("profile");
  const [name, setName] = useState("Minh Anh");
  const [email, setEmail] = useState("minhanh@mocstudio.vn");
  const [workspaceName, setWorkspaceName] = useState("Mộc Studio");
  const [embedWidth, setEmbedWidth] = useState(400);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [embedCaption, setEmbedCaption] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [notifications, setNotifications] = useState({
    sync: true,
    weekly: true,
    comments: false,
    product: true,
  });

  const save = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      onToast("Đã lưu thay đổi cài đặt.");
    }, 550);
  };

  return (
    <div className="animate-rise space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[1.4px] text-[#a09b91]">
              Quản lý
            </span>
            <span className="h-[3px] w-[3px] rounded-full bg-[#c0bbb1]" />
            <span className="text-[9px] text-[#8f8a81]">Cài đặt không gian và tài khoản</span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-[-1.1px] text-ink sm:text-[28px]">
            Cài đặt
          </h1>
          <p className="mt-1 text-[10.5px] text-[#7e7a71]">
            Quản lý cách Reelly kết nối và hiển thị nội dung của bạn.
          </p>
        </div>
        <button
          onClick={save}
          className="flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-ink px-3.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#34312a]"
        >
          {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
          {saving ? "Đang lưu..." : "Lưu thay đổi"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <aside className="rounded-[17px] border border-line bg-white p-2 xl:col-span-3">
          <div className="p-3">
            <div className="flex items-center gap-2.5">
              <Avatar initials="MA" color="#decfc0" size="md" />
              <div className="min-w-0">
                <p className="truncate text-[10.5px] font-semibold text-ink">{name}</p>
                <p className="mt-0.5 truncate text-[8px] text-[#9a958b]">Quản trị viên · Mộc Studio</p>
              </div>
            </div>
            <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-butter-soft px-2 py-0.5 text-[7.5px] font-semibold text-[#9a722b]">
              <Sparkles size={8} /> Gói Creator
            </span>
          </div>
          <div className="border-t border-line pt-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  "group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition",
                  tab === item.id ? "bg-[#f6f2ea] text-ink" : "text-[#77736a] hover:bg-[#faf8f3]",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg transition",
                    tab === item.id ? "bg-white text-coral shadow-sm" : "bg-[#f7f4ee] text-[#8f8a81]",
                  )}
                >
                  <item.icon size={13} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[9.5px] font-semibold">{item.label}</span>
                  <span className="mt-0.5 block truncate text-[7.5px] text-[#a09b91]">
                    {item.description}
                  </span>
                </span>
                <ChevronRight
                  size={11}
                  className={cn("shrink-0 text-[#b3aea4] transition", tab === item.id && "text-coral")}
                />
              </button>
            ))}
          </div>
          <div className="mt-2 border-t border-line p-2">
            <button className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[8.5px] font-medium text-[#9a7770] transition hover:bg-[#fdf2ee] hover:text-[#b84f3b]">
              <LogOut size={11} /> Đăng xuất
            </button>
          </div>
        </aside>

        <div className="space-y-3 xl:col-span-9">
          {tab === "profile" && (
            <div className="animate-fade space-y-3">
              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-[13px] font-semibold text-ink">Thông tin cá nhân</h2>
                    <p className="mt-0.5 text-[9px] text-[#918c83]">
                      Hiển thị với các thành viên trong không gian làm việc.
                    </p>
                  </div>
                  <Settings2 size={14} className="text-[#a09b91]" />
                </div>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative w-fit">
                    <Avatar initials="MA" color="#decfc0" size="lg" className="h-16 w-16 text-lg ring-4" />
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#8f8a81] shadow ring-1 ring-line">
                      <UserRound size={10} />
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-ink">Ảnh đại diện</p>
                    <p className="mt-0.5 text-[8px] text-[#9a958b]">JPG, PNG · Tối đa 2MB</p>
                    <div className="mt-2 flex gap-1.5">
                      <button className="h-7 rounded-lg border border-line bg-white px-2.5 text-[8px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3]">
                        Tải ảnh lên
                      </button>
                      <button className="h-7 rounded-lg px-2 text-[8px] font-medium text-[#a09b91] transition hover:text-[#b84f3b]">
                        Xoá
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Họ và tên
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] font-normal outline-none transition focus:border-[#cec8bc] focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
                    />
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Địa chỉ email
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] font-normal outline-none transition focus:border-[#cec8bc] focus:shadow-[0_0_0_3px_rgba(33,31,27,0.04)]"
                    />
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Vai trò
                    <input
                      value="Quản trị viên"
                      readOnly
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-[#f7f4ee] px-3 text-[10.5px] font-normal text-[#8f8a81]"
                    />
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Ngôn ngữ
                    <select className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-2.5 text-[10.5px] font-normal outline-none">
                      <option>Tiếng Việt</option>
                      <option>English</option>
                    </select>
                  </label>
                </div>
              </section>

              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-sage" />
                  <div>
                    <h2 className="text-[12px] font-semibold text-ink">Bảo mật</h2>
                    <p className="mt-0.5 text-[8.5px] text-[#918c83]">Bảo vệ tài khoản của bạn.</p>
                  </div>
                </div>
                <div className="mt-3 divide-y divide-[#f1ede5] rounded-xl border border-line">
                  {[
                    { icon: KeyRound, label: "Mật khẩu", value: "Cập nhật 2 tháng trước", action: "Đổi" },
                    { icon: ShieldCheck, label: "Xác thực 2 bước", value: "Đang bật", action: "Quản lý" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2.5 px-3 py-2.5">
                      <item.icon size={12} className="text-[#8f8a81]" />
                      <div className="flex-1">
                        <p className="text-[9px] font-medium text-[#57534c]">{item.label}</p>
                        <p className="mt-0.5 text-[7.5px] text-[#a09b91]">{item.value}</p>
                      </div>
                      <button className="h-7 rounded-md border border-line px-2 text-[8px] font-semibold text-[#6f6b63] transition hover:bg-cream">
                        {item.action}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === "workspace" && (
            <div className="animate-fade space-y-3">
              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <h2 className="text-[13px] font-semibold text-ink">Không gian làm việc</h2>
                <p className="mt-0.5 text-[9px] text-[#918c83]">
                  Cấu hình chung cho toàn bộ thành viên và mã nhúng.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Tên không gian
                    <input
                      value={workspaceName}
                      onChange={(event) => setWorkspaceName(event.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] font-normal outline-none focus:border-[#cec8bc]"
                    />
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Đường dẫn
                    <div className="mt-1.5 flex h-10 items-center rounded-[10px] border border-line bg-white px-3">
                      <span className="text-[10px] text-[#a09b91]">reelly.app/</span>
                      <span className="text-[10px] font-medium text-ink">moc-studio</span>
                    </div>
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Chiều rộng nhúng mặc định
                    <input
                      type="number"
                      value={embedWidth}
                      onChange={(event) => setEmbedWidth(Number(event.target.value))}
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[10.5px] font-normal outline-none focus:border-[#cec8bc]"
                    />
                  </label>
                  <label className="text-[9px] font-semibold text-[#57534c]">
                    Múi giờ
                    <select className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-white px-2.5 text-[10.5px] font-normal outline-none">
                      <option>Asia/Ho_Chi_Minh (GMT+7)</option>
                      <option>Asia/Tokyo (GMT+9)</option>
                    </select>
                  </label>
                </div>
              </section>
              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[12px] font-semibold text-ink">Thành viên</h2>
                    <p className="mt-0.5 text-[8.5px] text-[#918c83]">4 thành viên · 2 quản trị viên</p>
                  </div>
                  <button className="h-7 rounded-lg bg-ink px-2.5 text-[8px] font-semibold text-white">
                    Mời thành viên
                  </button>
                </div>
                <div className="mt-3 space-y-1.5">
                  {[
                    { initials: "MA", name: "Minh Anh", email: "minhanh@mocstudio.vn", role: "Quản trị viên", color: "#decfc0" },
                    { initials: "TH", name: "Thu Hà", email: "thuha@mocstudio.vn", role: "Biên tập viên", color: "#E8D4DD" },
                    { initials: "NH", name: "Ngọc Hân", email: "ngochan@mocstudio.vn", role: "Biên tập viên", color: "#E7DFD3" },
                  ].map((member) => (
                    <div key={member.email} className="flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-[#fbf8f2]">
                      <Avatar initials={member.initials} color={member.color} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] font-semibold text-ink">{member.name}</p>
                        <p className="mt-0.5 truncate text-[7.5px] text-[#a09b91]">{member.email}</p>
                      </div>
                      <span className="rounded-full bg-[#f6f2ea] px-2 py-0.5 text-[7.5px] font-medium text-[#77736a]">
                        {member.role}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === "integration" && (
            <div className="animate-fade space-y-3">
              <section className="overflow-hidden rounded-[17px] border border-line bg-white">
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-sm">
                      <FacebookIcon size={22} />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-[12px] font-semibold text-ink">Facebook Reels</h2>
                        <span className="flex items-center gap-1 rounded-full bg-sage-soft px-1.5 py-0.5 text-[7px] font-semibold text-sage">
                          <span className="h-1 w-1 rounded-full bg-sage" /> Đã kết nối
                        </span>
                      </div>
                      <p className="mt-1 text-[8.5px] text-[#918c83]">
                        Kết nối với @mocstudio · Quyền chỉ đọc nội dung công khai
                      </p>
                    </div>
                  </div>
                  <button className="h-8 rounded-lg border border-line px-2.5 text-[8.5px] font-semibold text-[#6f6b63] transition hover:border-[#d4cec2] hover:text-ink">
                    Quản lý quyền
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-3">
                  {[
                    { label: "Đồng bộ gần nhất", value: "Hôm nay, 10:24" },
                    { label: "Reel đã nhận", value: "128 reel" },
                    { label: "Tự động đồng bộ", value: "Mỗi 6 giờ" },
                  ].map((item) => (
                    <div key={item.label} className="bg-white px-4 py-3">
                      <p className="text-[7.5px] text-[#a09b91]">{item.label}</p>
                      <p className="mt-1 text-[9.5px] font-semibold text-[#4d4a43]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <MonitorPlay size={14} className="text-coral" />
                  <h2 className="text-[12px] font-semibold text-ink">Tùy chọn nhúng mặc định</h2>
                </div>
                <div className="mt-3 divide-y divide-[#f1ede5] rounded-xl border border-line">
                  {[
                    { title: "Hiển thị chú thích reel", description: "Tiêu đề và tên người sáng tạo dưới video.", checked: embedCaption, setter: setEmbedCaption },
                    { title: "Tự động phát", description: "Chỉ hoạt động khi trình duyệt cho phép.", checked: autoplay, setter: setAutoplay },
                    { title: "Chỉ hiển thị reel công khai", description: "Bắt buộc để tuân thủ chính sách Facebook.", checked: true, setter: null, locked: true },
                  ].map((option) => (
                    <div key={option.title} className="flex items-center gap-3 px-3 py-2.5">
                      <div className="flex-1">
                        <p className="flex items-center gap-1.5 text-[9px] font-medium text-[#57534c]">
                          {option.title}
                          {option.locked && <Lock size={8} className="text-[#a09b91]" />}
                        </p>
                        <p className="mt-0.5 text-[7.5px] text-[#a09b91]">{option.description}</p>
                      </div>
                      <Toggle
                        checked={option.checked}
                        onChange={() => option.setter?.((value) => !value)}
                        label={option.title}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#f8f5ee] p-3">
                  <Globe2 size={12} className="mt-0.5 shrink-0 text-sage" />
                  <p className="text-[8px] leading-relaxed text-[#8f8a81]">
                    Reelly sử dụng Facebook Plugin chính thức. Người xem thấy reel trực tiếp từ
                    Facebook, không cần tài khoản Reelly.
                  </p>
                </div>
              </section>

              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <h2 className="text-[12px] font-semibold text-ink">Kiểm tra kết nối</h2>
                <p className="mt-0.5 text-[8.5px] text-[#918c83]">
                  Xác minh quyền truy cập reel công khai.
                </p>
                <button
                  onClick={() => {
                    setSyncing(true);
                    window.setTimeout(() => {
                      setSyncing(false);
                      onToast("Kết nối Facebook hoạt động bình thường.");
                    }, 1000);
                  }}
                  disabled={syncing}
                  className="mt-3 flex h-8 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[8.5px] font-semibold text-[#625e56] transition hover:border-[#d5cfc3] disabled:opacity-60"
                >
                  {syncing ? <Loader2 size={11} className="animate-spin" /> : <Check size={11} />}
                  {syncing ? "Đang kiểm tra..." : "Chạy kiểm tra"}
                </button>
              </section>
            </div>
          )}

          {tab === "notifications" && (
            <div className="animate-fade space-y-3">
              <section className="rounded-[17px] border border-line bg-white p-4 sm:p-5">
                <h2 className="text-[13px] font-semibold text-ink">Thông báo qua email</h2>
                <p className="mt-0.5 text-[9px] text-[#918c83]">
                  Chọn những cập nhật bạn muốn nhận tại {email}.
                </p>
                <div className="mt-3 divide-y divide-[#f1ede5] rounded-xl border border-line">
                  {[
                    { key: "sync" as const, title: "Reel mới được đồng bộ", description: "Nhận thông báo khi có reel công khai mới." },
                    { key: "weekly" as const, title: "Báo cáo hiệu suất hàng tuần", description: "Tóm tắt lượt xem và tương tác mỗi thứ Hai." },
                    { key: "comments" as const, title: "Tương tác mới", description: "Cập nhật khi reel nhận nhiều bình luận." },
                    { key: "product" as const, title: "Tin tức sản phẩm", description: "Tính năng mới và mẹo sử dụng Reelly." },
                  ].map((option) => (
                    <div key={option.key} className="flex items-center gap-3 px-3 py-3">
                      <div className="flex-1">
                        <p className="text-[9px] font-medium text-[#57534c]">{option.title}</p>
                        <p className="mt-0.5 text-[7.5px] text-[#a09b91]">{option.description}</p>
                      </div>
                      <Toggle
                        checked={notifications[option.key]}
                        onChange={() =>
                          setNotifications((previous) => ({
                            ...previous,
                            [option.key]: !previous[option.key],
                          }))
                        }
                        label={option.title}
                      />
                    </div>
                  ))}
                </div>
              </section>
              <section className="flex items-start gap-2.5 rounded-[17px] border border-[#e9e2d5] bg-[#f1eadc] p-4">
                <Bell size={14} className="mt-0.5 shrink-0 text-[#a0855b]" />
                <div>
                  <p className="text-[9px] font-semibold text-[#6e6353]">Thông báo trong ứng dụng</p>
                  <p className="mt-0.5 text-[8px] leading-relaxed text-[#857965]">
                    Các cập nhật quan trọng về đồng bộ và quyền truy cập luôn được hiển thị ở biểu
                    tượng chuông để bạn không bỏ lỡ.
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
