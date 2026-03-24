"use client";
import { useRef, useEffect, useState } from "react";
import { COLLECTIONS } from "@/lib/data";
import { useTilt } from "@/lib/hooks";

function CollCard({ col, delay }: { col: typeof COLLECTIONS[0]; delay: number }) {
  const ref     = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const { ref: tiltRef, onMouseMove, onMouseLeave } = useTilt(7);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setVis(true), delay); obs.disconnect(); } },
      { threshold: .12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={el => { (ref as any).current = el; (tiltRef as any).current = el; }}
      onMouseMove={onMouseMove}
      onMouseLeave={e => { onMouseLeave(e); (e.currentTarget as HTMLDivElement).style.boxShadow = ""; }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 30px 70px rgba(0,0,0,.3),0 0 30px rgba(123,150,105,.12)"; }}
      className="relative rounded-[22px] overflow-hidden cursor-pointer group"
      style={{
        height: 600,
        background: "#1c2818",
        opacity: vis ? 1 : 0,
        transition: "transform .45s cubic-bezier(.22,1,.36,1), box-shadow .45s, opacity .7s",
      }}
    >
      {/* Real photo — scales on hover */}
      <img
        src={col.img}
        alt={col.title.join(" ")}
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.07]"
        style={{ filter: "brightness(.68) saturate(.88)" }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(0deg,rgba(0,0,0,.88) 0%,rgba(0,0,0,.12) 55%,transparent 100%)" }} />

      {/* Green tint line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] z-[5]"
        style={{ background: "linear-gradient(90deg,transparent,rgba(123,150,105,.6),transparent)", opacity: 0, transition: "opacity .3s" }}
        ref={el => { if (el) el.style.opacity = vis ? "1" : "0"; }}
      />

      {/* Top-left badge */}
      <span className="absolute top-5 left-5 z-[3] text-[.6rem] font-semibold tracking-[.12em] uppercase rounded-full px-3 py-[.3rem]"
        style={{ color:"rgba(255,255,255,.9)", background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.2)", backdropFilter:"blur(8px)" }}>
        {col.badge}
      </span>

      {/* Top-right label */}
      <span className="absolute top-5 right-5 z-[3] text-[.68rem] font-medium tracking-[.1em]"
        style={{ color:"rgba(255,255,255,.4)", fontFamily:"'Space Grotesk',sans-serif" }}>
        {col.num}
      </span>

      {/* Bottom body */}
      <div className="absolute bottom-0 left-0 right-0 p-9 z-[4]">
        <div
          className="c-card-title font-display font-bold uppercase text-white leading-[1] mb-5"
          style={{ fontSize:"clamp(1.8rem,3vw,2.8rem)", textShadow:"0 2px 24px rgba(0,0,0,.7)" }}
        >
          {col.title.map((line, i) => <div key={i}>{line}</div>)}
        </div>
        <span
          className="inline-flex items-center gap-2 text-[.65rem] font-semibold tracking-[.1em] uppercase rounded-full px-4 py-[.35rem] transition-all duration-300 group-hover:bg-[rgba(123,150,105,.25)] group-hover:border-[rgba(186,200,177,.4)]"
          style={{ color:"rgba(255,255,255,.8)", background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.2)", backdropFilter:"blur(8px)" }}
        >
          {col.pill}
        </span>
      </div>
    </div>
  );
}

export default function Collections() {
  const hRef = useRef<HTMLDivElement>(null);
  const [hVis, setHVis] = useState(false);

  useEffect(() => {
    const el = hRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHVis(true); obs.disconnect(); } }, { threshold:.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="px-11 py-[5.5rem]" style={{ background:"var(--bg)" }} id="collections">
      <div ref={hRef} className="flex items-end justify-between mb-11"
        style={{ opacity:hVis?1:0, transform:hVis?"translateY(0)":"translateY(36px)", transition:"all .75s cubic-bezier(.22,1,.36,1)" }}>
        <div>
          <span className="block text-[.65rem] font-semibold tracking-[.18em] uppercase mb-2" style={{ color:"var(--sage)" }}>Our Collections</span>
          <h2 className="font-display font-bold uppercase leading-[.95] tracking-[-0.02em]"
            style={{ fontSize:"clamp(2.2rem,4.5vw,4rem)", color:"var(--dark)" }}>
            CLINICALLY <span style={{ color:"var(--forest)" }}>PROVEN</span><br />
            ORTHO <span className="text-stroke">SOLUTIONS</span>
          </h2>
        </div>
        <p className="text-[.85rem] text-right font-light leading-[1.75] max-w-[240px]" style={{ color:"var(--text-muted)" }}>
          From post-surgery recovery to everyday joint support — engineered for real patients.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-[1.4rem]">
        {COLLECTIONS.map((col, i) => <CollCard key={col.id} col={col} delay={i * 120} />)}
      </div>
    </section>
  );
}
