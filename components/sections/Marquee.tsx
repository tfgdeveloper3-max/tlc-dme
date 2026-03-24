// ── Marquee.tsx ──────────────────────────────────────────────────
"use client";
import { MARQUEE_ITEMS } from "@/lib/data";

export default function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="py-[1.1rem] overflow-hidden relative" style={{ background:"var(--forest)", boxShadow:"0 4px 24px rgba(64,78,59,.2)" }}>
      <div className="absolute top-0 bottom-0 left-0 w-24 pointer-events-none z-10"
        style={{ background:"linear-gradient(90deg,var(--forest),transparent)" }} />
      <div className="absolute top-0 bottom-0 right-0 w-24 pointer-events-none z-10"
        style={{ background:"linear-gradient(270deg,var(--forest),transparent)" }} />
      <div className="flex gap-11 animate-marquee" style={{ width:"max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 text-[.68rem] font-medium tracking-[.12em] uppercase whitespace-nowrap"
            style={{ color:"rgba(186,200,177,.65)" }}>
            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background:"var(--sage-light)", boxShadow:"0 0 6px rgba(186,200,177,.8)" }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
