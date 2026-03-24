"use client";
import { useRef, useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const hRef = useRef<HTMLDivElement>(null);
  const [hVis, setHVis] = useState(false);
  const [vis, setVis]   = useState([false, false, false]);
  const cRefs           = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = hRef.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHVis(true); obs.disconnect(); } }, { threshold:.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  useEffect(() => {
    cRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setTimeout(() => setVis(v => { const n=[...v]; n[i]=true; return n; }), i*100); obs.disconnect(); }
      }, { threshold:.12 });
      obs.observe(el);
    });
  }, []);

  return (
    <section className="px-11 py-[5.5rem]" style={{ background:"var(--white)" }}>
      <div ref={hRef} className="text-center mb-2"
        style={{ opacity:hVis?1:0, transform:hVis?"translateY(0)":"translateY(36px)", transition:"all .75s cubic-bezier(.22,1,.36,1)" }}>
        <span className="block text-[.65rem] font-semibold tracking-[.18em] uppercase mb-2" style={{ color:"var(--sage)" }}>Patient Stories</span>
        <h2 className="font-display font-bold uppercase leading-[.95] tracking-[-0.02em]"
          style={{ fontSize:"clamp(2.2rem,4.5vw,4rem)", color:"var(--dark)" }}>
          TRUSTED BY <span style={{ color:"var(--sage)" }}>THOUSANDS</span>
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-[1.3rem] mt-12">
        {TESTIMONIALS.map((t, i) => (
          <div key={t.id} ref={el => { cRefs.current[i] = el; }}
            className="rounded-[18px] p-8 border cursor-default"
            style={{
              background:"rgba(255,255,255,.62)", borderColor:"rgba(123,150,105,.14)",
              backdropFilter:"blur(8px)", boxShadow:"0 2px 14px rgba(64,78,59,.05)",
              opacity:vis[i]?1:0, transform:vis[i]?"translateY(0)":"translateY(24px)",
              transition:"opacity .65s cubic-bezier(.22,1,.36,1), transform .65s cubic-bezier(.22,1,.36,1), box-shadow .35s",
            }}
            onMouseEnter={e=>{const d=e.currentTarget as HTMLDivElement;d.style.transform="translateY(-5px)";d.style.boxShadow="0 18px 44px rgba(64,78,59,.12),0 0 0 1px rgba(123,150,105,.2)"}}
            onMouseLeave={e=>{const d=e.currentTarget as HTMLDivElement;d.style.transform="translateY(0)";d.style.boxShadow="0 2px 14px rgba(64,78,59,.05)"}}
          >
            {/* Stars */}
            <div className="flex gap-[2px] text-[.88rem] mb-4" style={{ color:"var(--sage)", textShadow:"0 0 6px rgba(123,150,105,.5)" }}>
              {"★★★★★".split("").map((s,si) => <span key={si}>{s}</span>)}
            </div>
            <p className="text-[.88rem] font-light leading-[1.78] mb-5 italic" style={{ color:"#2e3e2a" }}>"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full grid place-items-center text-[.7rem] font-bold flex-shrink-0"
                style={{ background:t.avBg, color:"var(--forest)", border:"2px solid rgba(123,150,105,.25)" }}>
                {t.av}
              </div>
              <div>
                <div className="font-display text-[.85rem] font-semibold" style={{ color:"var(--dark)" }}>{t.name}</div>
                <div className="text-[.7rem]" style={{ color:"var(--text-dim)" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust logos row */}
      <div className="mt-14 pt-10 border-t flex items-center justify-center gap-14 flex-wrap" style={{ borderColor:"var(--border)" }}>
        {["FDA Cleared","ISO 13485","CE Marked","HCPCS Coded","Insurance Accepted"].map(t => (
          <div key={t} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background:"var(--sage)", boxShadow:"0 0 8px rgba(123,150,105,.7)" }} />
            <span className="text-[.72rem] font-semibold tracking-[.1em] uppercase" style={{ color:"var(--text-muted)" }}>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
