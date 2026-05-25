import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary glow">
        <span className="font-display text-base font-bold text-white">L</span>
        <span className="absolute inset-0 rounded-lg ring-1 ring-white/20" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        LY<span className="text-gradient">NS</span>
      </span>
    </Link>
  );
}
