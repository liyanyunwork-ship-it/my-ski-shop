export function StatusBar() {
  return (
    <div className="flex h-16 items-center justify-between px-11 pt-2 text-[22px] font-semibold">
      <span>19:02</span>
      <div className="flex items-center gap-2 text-primary" aria-hidden="true">
        <span className="signal-bars">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="wifi-mark" />
        <span className="battery-mark" />
      </div>
    </div>
  );
}
