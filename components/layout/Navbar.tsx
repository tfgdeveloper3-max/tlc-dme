"use client";
import { useNavStuck } from "@/lib/hooks";
import { NAV_LEFT, NAV_RIGHT, BRAND } from "@/lib/data";

export default function Navbar() {
  const stuck = useNavStuck();

  const linkStyle = (base = {}) => ({
    fontSize: ".7rem", fontWeight: 500, letterSpacing: ".1em",
    textTransform: "uppercase" as const, color: "var(--text-muted)",
    textDecoration: "none", transition: "color .2s", ...base,
  });

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[400] h-[58px] flex items-center px-11 transition-all duration-400"
      style={{
        background: stuck ? "rgba(232,237,234,.95)" : "transparent",
        backdropFilter: stuck ? "blur(22px)" : "none",
        borderBottom: stuck ? "1px solid var(--border)" : "1px solid transparent",
        boxShadow: stuck ? "0 2px 24px rgba(64,78,59,.07)" : "none",
      }}
    >
      <div className="nav-sep-l" />
      <div className="nav-sep-r" />

      {/* Left links */}
      <div className="flex items-center gap-9 flex-1 relative z-10">
        {NAV_LEFT.map(l => (
          <a key={l} href="#" style={linkStyle()}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--dark)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
          >{l}</a>
        ))}
      </div>

      {/* Logo */}
      <a href="#"
        className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 z-10"
        style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--dark)", textDecoration: "none" }}
      >
        <span className="w-[6px] h-[6px] rounded-full animate-gemGlow" style={{ background: "var(--sage)" }} />
        {BRAND}
      </a>

      {/* Right links */}
      <div className="flex items-center gap-6 flex-1 justify-end relative z-10">
        {NAV_RIGHT.map(l => (
          <a key={l} href="#" style={linkStyle()}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--dark)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
          >{l}</a>
        ))}
        <button
          className="text-[.68rem] font-semibold tracking-[.1em] uppercase text-white rounded-full px-5 py-2 transition-all duration-250"
          style={{ background: "var(--dark)" }}
          onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "var(--forest)"; b.style.boxShadow = "0 0 16px rgba(64,78,59,.3)"; }}
          onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "var(--dark)"; b.style.boxShadow = "none"; }}
        >
          Shop Now
        </button>
        {/* Cart */}
        <button
          className="relative w-9 h-9 rounded-full grid place-items-center text-white transition-all duration-200"
          style={{ background: "var(--dark)" }}
          onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "var(--sage)"; b.style.boxShadow = "0 0 14px rgba(123,150,105,.4)"; }}
          onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "var(--dark)"; b.style.boxShadow = "none"; }}
        >
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[.58rem] font-bold grid place-items-center border-2" style={{ background: "var(--sage)", borderColor: "var(--bg)", color: "#fff" }}>0</span>
        </button>
      </div>
    </nav>
  );
}
