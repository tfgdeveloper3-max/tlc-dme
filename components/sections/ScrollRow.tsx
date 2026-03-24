"use client";
import { SCROLL_ROW_WORDS } from "@/lib/data";

export default function ScrollRow() {
  return (
    <div className="overflow-hidden py-10 border-y" style={{ background:"var(--bg)", borderColor:"var(--border)" }}>
      <div className="flex gap-12 animate-scrollRow" style={{ width:"max-content" }}>
        {SCROLL_ROW_WORDS.map((w,i)=>(
          <span key={i}
            className="font-display font-bold uppercase whitespace-nowrap leading-none text-stroke-thin transition-colors duration-300 cursor-default select-none"
            style={{ fontSize:"clamp(3.5rem,9vw,8rem)", letterSpacing:"-.02em" }}
            onMouseEnter={e=>(e.currentTarget as HTMLSpanElement).style.color="rgba(123,150,105,.1)"}
            onMouseLeave={e=>(e.currentTarget as HTMLSpanElement).style.color=""}
          >{w}</span>
        ))}
      </div>
    </div>
  );
}
