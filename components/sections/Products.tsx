"use client";
import { useState, useRef, useEffect } from "react";
import { PRODUCTS } from "@/lib/data";
import { useTilt } from "@/lib/hooks";

const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  Bestseller: { bg: "var(--forest)",                                    color: "#fff" },
  New:        { bg: "linear-gradient(135deg,#5a7a52,#404E3B)",          color: "#fff" },
  Sale:       { bg: "linear-gradient(135deg,#e07050,#b85030)",          color: "#fff" },
  Clinical:   { bg: "linear-gradient(135deg,var(--sage),var(--forest))", color: "#fff" },
};

function ProductCard({ p }: { p: typeof PRODUCTS[0] }) {
  const [wish, setWish]   = useState(false);
  const [added, setAdded] = useState(false);
  const [vis, setVis]     = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { ref: tiltRef, onMouseMove, onMouseLeave: tiltLeave } = useTilt(7);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVis(true), p.delay * 80); obs.disconnect(); }
    }, { threshold:.1, rootMargin:"0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [p.delay]);

  const doCart = () => { setAdded(true); setTimeout(() => setAdded(false), 1800); };
  const badge  = BADGE_STYLES[p.badge] ?? BADGE_STYLES.New;

  return (
    <div
      ref={el => { (ref as any).current = el; (tiltRef as any).current = el; }}
      onMouseMove={onMouseMove}
      onMouseLeave={tiltLeave}
      className="rounded-[18px] overflow-hidden cursor-pointer border"
      style={{
        background: "rgba(255,255,255,.65)",
        borderColor: "rgba(123,150,105,.14)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 2px 14px rgba(64,78,59,.05)",
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .65s cubic-bezier(.22,1,.36,1) ${p.delay*.08}s, transform .65s cubic-bezier(.22,1,.36,1) ${p.delay*.08}s, box-shadow .35s`,
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 22px 52px rgba(64,78,59,.15),0 0 0 1px rgba(123,150,105,.2)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 14px rgba(64,78,59,.05)"; }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden group" style={{ height: 280, background: "#f0f4ee" }}>
        <img
          src={p.img}
          alt={p.name}
          className="w-full h-full object-cover object-center transition-transform duration-600 group-hover:scale-[1.07]"
          style={{ filter: "brightness(.96) saturate(.95)" }}
        />
        {/* Subtle green overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ background: "linear-gradient(180deg,transparent 60%,rgba(64,78,59,.15) 100%)" }} />

        {/* Badge */}
        <span className="absolute top-[.85rem] left-[.85rem] z-[2] text-[.58rem] font-bold tracking-[.1em] uppercase px-[.75rem] py-[.26rem] rounded-full"
          style={{ background: badge.bg, color: badge.color, boxShadow: "0 2px 10px rgba(0,0,0,.2)" }}>
          {p.badge}
        </span>

        {/* Wishlist */}
        <button
          onClick={e => { e.stopPropagation(); setWish(w => !w); }}
          className="absolute top-[.85rem] right-[.85rem] z-[2] w-8 h-8 rounded-full grid place-items-center text-[.92rem] transition-all duration-200"
          style={{ background:"rgba(255,255,255,.92)", color: wish?"#e06b6b":"var(--text-dim)", backdropFilter:"blur(4px)", boxShadow:"0 2px 8px rgba(0,0,0,.1)" }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.2)"}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"}
        >
          {wish ? "♥" : "♡"}
        </button>

        {/* Category chip */}
        <span className="absolute bottom-[.85rem] left-[.85rem] z-[2] text-[.56rem] font-semibold tracking-[.1em] uppercase px-[.7rem] py-[.22rem] rounded-full"
          style={{ background:"rgba(232,237,234,.9)", border:"1px solid rgba(123,150,105,.25)", color:"var(--forest)", backdropFilter:"blur(4px)" }}>
          {p.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 pb-[1.3rem]">
        <div className="text-[.62rem] font-semibold tracking-[.1em] uppercase mb-1" style={{ color:"var(--text-dim)" }}>
          OrthoGrip Pro Series
        </div>
        <div className="font-display text-[1rem] font-bold uppercase leading-[1.1] mb-[.6rem]" style={{ color:"var(--dark)" }}>
          {p.name}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[1rem] font-bold" style={{ color:"var(--forest)" }}>{p.price}</span>
            {p.oldPrice && <span className="text-[.75rem] line-through" style={{ color:"var(--text-dim)" }}>{p.oldPrice}</span>}
          </div>
          <button
            onClick={doCart}
            className="w-8 h-8 rounded-full grid place-items-center text-white text-[1rem] font-bold transition-all duration-280"
            style={{
              background: added ? "var(--sage)" : "var(--dark)",
              boxShadow: added ? "0 0 14px rgba(123,150,105,.5)" : "none",
            }}
            onMouseEnter={e => { if (!added) { const b = e.currentTarget as HTMLButtonElement; b.style.background="var(--sage)"; b.style.boxShadow="0 0 14px rgba(123,150,105,.5)"; } }}
            onMouseLeave={e => { if (!added) { const b = e.currentTarget as HTMLButtonElement; b.style.background="var(--dark)"; b.style.boxShadow="none"; } }}
          >
            {added ? "✓" : "›"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const hRef = useRef<HTMLDivElement>(null);
  const [hVis, setHVis] = useState(false);

  useEffect(() => {
    const el = hRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHVis(true); obs.disconnect(); } }, { threshold:.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="products" className="px-11 py-[5.5rem]" style={{ background:"var(--bg)" }}>
      {/* Header */}
      <div ref={hRef} className="flex items-end justify-between mb-12"
        style={{ opacity:hVis?1:0, transform:hVis?"translateY(0)":"translateY(36px)", transition:"all .75s cubic-bezier(.22,1,.36,1)" }}>
        <div>
          <span className="block text-[.65rem] font-semibold tracking-[.18em] uppercase mb-2" style={{ color:"var(--sage)" }}>Our Products</span>
          <h2 className="font-display font-bold uppercase leading-[.95] tracking-[-0.02em]"
            style={{ fontSize:"clamp(2.2rem,4.5vw,4rem)", color:"var(--dark)" }}>
            SHOP BY <span style={{ color:"var(--sage)" }}>CONDITION</span><br />
            OR <span className="text-stroke">BODY PART</span>
          </h2>
        </div>
        <div className="text-right">
          <p className="text-[.82rem] font-light leading-[1.75] max-w-[240px]" style={{ color:"var(--text-muted)" }}>
            FDA cleared devices. Clinically proven to reduce pain and accelerate recovery.
          </p>
          <button
            className="inline-flex items-center gap-2 mt-3 text-[.68rem] font-semibold tracking-[.1em] uppercase rounded-full px-4 py-[.42rem] border transition-all duration-250"
            style={{ color:"var(--sage)", borderColor:"rgba(123,150,105,.35)" }}
            onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="rgba(123,150,105,.1)";b.style.borderColor="var(--sage)";b.style.color="var(--forest)"}}
            onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="";b.style.borderColor="rgba(123,150,105,.35)";b.style.color="var(--sage)"}}
          >
            View All Products →
          </button>
        </div>
      </div>

      {/* 4×2 Grid */}
      <div className="grid grid-cols-4 gap-[1.2rem]">
        {PRODUCTS.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
