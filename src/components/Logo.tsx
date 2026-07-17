export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative h-10 w-10 shrink-0">
        <img src="/logo.png" alt="GRA Group of Companies" className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display text-base font-extrabold tracking-tight ${light ? "text-white" : "text-brand-teal"}`}>
          GRA GROUP
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white/70" : "text-muted-foreground"}`}>
          Of Companies
        </span>
      </div>
    </div>
  );
}
