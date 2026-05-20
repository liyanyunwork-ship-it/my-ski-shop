export function SearchBar() {
  return (
    <div className="px-5">
      <div className="flex h-[52px] items-center rounded-[26px] bg-card pl-4 pr-1.5 shadow-sm">
        <svg className="h-[26px] w-[26px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="m16.5 16.5 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
        </svg>
        <span className="ml-3 flex-1 text-[18px] text-secondary">滑雪板</span>
        <button className="h-11 rounded-[22px] bg-tag px-4 text-[16px] font-bold text-brand">
          搜索
        </button>
      </div>
    </div>
  );
}
