const items = [
  { label: "首页", active: false, icon: "home" },
  { label: "商城", active: true, icon: "bag" },
  { label: "我的", active: false, icon: "user" },
  { label: "发现", active: false, icon: "compass" },
  { label: "购物车", active: false, icon: "cart" },
];

export function BottomNav() {
  return (
    <footer className="fixed bottom-0 left-1/2 z-40 w-full max-w-[750px] -translate-x-1/2 bg-card/95 px-8 pb-5 pt-4 shadow-[0_-12px_24px_rgba(22,19,0,0.06)] backdrop-blur">
      <div className="grid grid-cols-5 items-end gap-3">
        {items.map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center gap-1 text-[16px] font-bold ${
              item.active ? "text-primary" : "text-tertiary"
            }`}
          >
            <NavIcon name={item.icon} active={item.active} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
    </footer>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const fill = active ? "#ffdd00" : "none";
  const stroke = "#161300";

  if (name === "home") {
    return (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill={fill} aria-hidden="true">
        <path d="M5 14.5 16 5l11 9.5v11a2 2 0 0 1-2 2h-6.5v-7h-5v7H7a2 2 0 0 1-2-2z" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "bag") {
    return (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill={fill} aria-hidden="true">
        <path d="M8 11h16l-1.4 15H9.4z" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M12 11c0-3 1.5-5 4-5s4 2 4 5" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "cart") {
    return (
      <svg className="h-8 w-8" viewBox="0 0 32 32" fill={fill} aria-hidden="true">
        <path d="M6 7h3l2.2 12.5H24l2-8.5H11" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="13" cy="25" r="1.8" fill={stroke} />
        <circle cx="23" cy="25" r="1.8" fill={stroke} />
      </svg>
    );
  }

  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" fill={fill} aria-hidden="true">
      <circle cx="16" cy="16" r="10" stroke={stroke} strokeWidth="3" />
      <circle cx={name === "compass" ? "18" : "16"} cy={name === "compass" ? "14" : "16"} r="2.5" fill={stroke} />
    </svg>
  );
}
