const actions = ["每日上新", "官方折扣", "潮流雪装", "人气榜单", "优质好品"];

export function QuickActions() {
  return (
    <div className="rounded-tokenLg bg-card px-3 py-5 shadow-card">
      <div className="grid grid-cols-5 gap-1">
        {actions.map((action, index) => (
          <div key={action} className="flex min-w-0 flex-col items-center">
            <span className={`quick-icon quick-icon-${index + 1}`} aria-hidden="true" />
            <span className="mt-2 whitespace-nowrap text-[16px] font-bold leading-6 text-primary">
              {action}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
