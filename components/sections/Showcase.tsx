"use client";
import { useState, useRef, useEffect } from "react";
import { SHOWCASE } from "@/lib/data";
import { useTilt } from "@/lib/hooks";

export default function Showcase() {
  const [added, setAdded] = useState(false);
  const { ref, onMouseMove, onMouseLeave } = useTilt(6);
  const secRef = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = secRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold:.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={secRef} id="showcase"
      className="flex flex-col items-center py-20 px-11 relative overflow-hidden"
      style={{ background:"var(--white)" }}
    >
      {/* Big scrolling bg text */}
      <div className="absolute top-1/2 left-1/2 pointer-events-none z-[1] animate-scrollRow whitespace-nowrap"
        style={{
          transform:"translate(-50%,-50%)",
          fontFamily:"'Space Grotesk',sans-serif",
          fontSize:"clamp(6rem,16vw,14rem)",
          fontWeight:700, textTransform:"uppercase", letterSpacing:"-.03em",
          color:"transparent", WebkitTextStroke:"1px rgba(123,150,105,.08)",
          width:"max-content",
        }}>
        RECOVER FASTER — MOVE BETTER — ORTHO CARE — RECOVER FASTER — MOVE BETTER — ORTHO CARE —&nbsp;
      </div>

      {/* Header */}
      <div className="relative z-[2] text-center mb-12"
        style={{ opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(36px)", transition:"all .75s cubic-bezier(.22,1,.36,1)" }}>
        <span className="block text-[.65rem] font-semibold tracking-[.18em] uppercase mb-2" style={{ color:"var(--sage)" }}>Featured Product</span>
        <h2 className="font-display font-bold uppercase leading-[.95] tracking-[-0.02em]"
          style={{ fontSize:"clamp(2.2rem,4.5vw,4rem)", color:"var(--dark)" }}>
          {SHOWCASE.headline[0]}<br />
          <span style={{ color:"var(--sage)" }}>{SHOWCASE.headline[1]}</span><br />
          <span className="text-stroke">{SHOWCASE.headline[2]}</span>
        </h2>
      </div>

      {/* Card */}
      <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
        className="relative z-[2] rounded-[26px] overflow-hidden"
        style={{
          width:"min(460px,90vw)",
          background:"linear-gradient(165deg,#2e4028 0%,#1c2418 100%)",
          boxShadow:"0 32px 80px rgba(0,0,0,.28),0 0 40px rgba(123,150,105,.12)",
          opacity:vis?1:0, transitionDelay:".12s",
          transition:"transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s, opacity .75s",
        }}
        onMouseEnter={e=>(e.currentTarget as HTMLDivElement).style.boxShadow="0 44px 100px rgba(0,0,0,.34),0 0 50px rgba(123,150,105,.18)"}
        onMouseLeave={e=>(e.currentTarget as HTMLDivElement).style.boxShadow="0 32px 80px rgba(0,0,0,.28),0 0 40px rgba(123,150,105,.12)"}
      >
        {/* Product image */}
        <div className="relative overflow-hidden" style={{ height:460 }}>
          <img
            src={SHOWCASE.img}
            alt={SHOWCASE.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
            style={{ filter:"brightness(.78) saturate(.9)" }}
          />
          {/* Green radial glow over image */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background:"radial-gradient(circle at 50% 35%,rgba(123,150,105,.18) 0%,transparent 65%)" }} />

          {/* Meta top */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-[2]">
            <div>
              <div className="font-display text-[.78rem] font-semibold tracking-[.15em] uppercase" style={{ color:"rgba(255,255,255,.9)" }}>{SHOWCASE.brand}</div>
              <div className="text-[.62rem] tracking-[.1em] uppercase mt-1" style={{ color:"rgba(186,200,177,.55)" }}>{SHOWCASE.seasonLabel}</div>
            </div>
            <span className="text-[.6rem] font-bold tracking-[.1em] uppercase px-3 py-1 rounded-full"
              style={{ background:"rgba(123,150,105,.3)", border:"1px solid rgba(186,200,177,.4)", color:"rgba(186,200,177,.9)", backdropFilter:"blur(8px)" }}>
              FDA Cleared
            </span>
          </div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
            style={{ background:"linear-gradient(0deg,rgba(28,40,24,.9) 0%,transparent 100%)" }} />
        </div>

        {/* Info */}
        <div className="p-7">
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="font-display text-[1.3rem] font-bold uppercase leading-[1.1]" style={{ color:"#fff" }}>{SHOWCASE.name}</div>
              <div className="text-[.68rem] tracking-[.06em] uppercase mt-1" style={{ color:"rgba(186,200,177,.55)" }}>{SHOWCASE.sub}</div>
            </div>
            <div className="text-right">
              <div className="font-display text-[1.5rem] font-bold" style={{ color:"var(--sage-light)" }}>{SHOWCASE.price}</div>
              {SHOWCASE.oldPrice && <div className="text-[.78rem] line-through" style={{ color:"rgba(186,200,177,.4)" }}>{SHOWCASE.oldPrice}</div>}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {SHOWCASE.tags.map(t => (
              <span key={t} className="text-[.6rem] font-medium tracking-[.08em] uppercase px-3 py-1 rounded-full"
                style={{ background:"rgba(255,255,255,.07)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(186,200,177,.65)" }}>
                {t}
              </span>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 2000); }}
            className="w-full py-[.9rem] rounded-[12px] font-display text-[.84rem] font-bold tracking-[.1em] uppercase text-white flex items-center justify-center gap-2 transition-all duration-300"
            style={{
              background: added ? "linear-gradient(135deg,#4a8040,#3a5830)" : "linear-gradient(135deg,#5a7a52,var(--forest))",
              boxShadow: "0 6px 22px rgba(64,78,59,.4)",
            }}
            onMouseEnter={e => { if (!added) (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = ""; }}
          >
            {added ? (
              <><svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg> Added to Cart!</>
            ) : (
              <><svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg> Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
