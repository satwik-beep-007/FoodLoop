export function FreshBadge() {
  return (
    <span className="absolute top-2 left-2 bg-white text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-sm border border-emerald-100">
      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
        <circle cx="5" cy="5" r="4" fill="#dc2626" />
        <path d="M3 5.5l1.5 1.5 3-3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      FRESH
    </span>
  );
}
