const tabs = ["推荐", "雪板", "头盔", "滑雪上衣", "滑雪裤", "护目镜", "滑雪配件"];

export function CategoryTabs() {
  return (
    <nav className="no-scrollbar mt-5 flex gap-8 overflow-x-auto px-5 text-[18px] text-secondary">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          className={`relative shrink-0 pb-4 ${index === 0 ? "text-[22px] font-extrabold text-primary" : ""}`}
        >
          {tab}
          {index === 0 && (
            <span className="absolute bottom-1 left-1 h-1 w-7 rounded-tokenMd bg-brand" />
          )}
        </button>
      ))}
    </nav>
  );
}
