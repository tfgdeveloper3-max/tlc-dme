"use client";
import { useShowBtt } from "@/lib/hooks";

export default function BackToTop() {
  const show = useShowBtt();
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-[500] w-11 h-11 rounded-full grid place-items-center text-white transition-all duration-300"
      style={{
        background: "var(--forest)",
        boxShadow: "0 4px 18px rgba(26,40,24,.3)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(16px)",
        pointerEvents: show ? "all" : "none",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.background = "var(--sage)";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 24px rgba(64,78,59,.4),0 0 16px rgba(123,150,105,.4)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.background = "var(--forest)";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 18px rgba(26,40,24,.3)";
      }}
    >
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
