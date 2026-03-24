"use client";
import { useRef, useEffect, useState } from "react";
import { PROMO_STATS } from "@/lib/data";

export default function PromoBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold:.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="px-11 pb-[5.5rem]">
      <div ref={ref} className="rounded-[22px] overflow-hidden relative grid items-center gap-12"
        style={{
          background:"linear-gradient(135deg,#2e3e2a 0%,#1c2418 100%)",
          padding:"4.5rem", gridTemplateColumns:"1.2fr 1fr",
          boxShadow:"0 18px 55px rgba(26,36,24,.25)",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(36px)",
          transition:"all .75s cubic-bezier(.22,1,.36,1)",
        }}>
        {/* BG radials */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:"radial-gradient(circle at 18% 50%,rgba(123,150,105,.22) 0%,transparent 48%), radial-gradient(circle at 82% 18%,rgba(186,200,177,.1) 0%,transparent 42%)" }} />
        <div className="absolute rounded-full pointer-events-none animate-orbDrift"
          style={{ width:420,height:420,top:"50%",left:"16%",transform:"translate(-50%,-50%)", background:"radial-gradient(circle,rgba(123,150,105,.22) 0%,transparent 70%)", filter:"blur(40px)" }} />

        {/* Left */}
        <div className="relative z-[1]">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-[.3rem] mb-5 text-[.62rem] font-semibold tracking-[.12em] uppercase"
            style={{ color:"var(--sage-light)", background:"rgba(186,200,177,.1)", border:"1px solid rgba(186,200,177,.25)" }}>
            ✦ Limited Time — Insurance Accepted
          </div>
          <h2 className="font-display font-bold uppercase leading-[.96] mb-4"
            style={{ fontSize:"clamp(1.9rem,3.5vw,3.2rem)", color:"#fff" }}>
            UP TO <span style={{ color:"var(--sage-light)" }}>40% OFF</span><br />
            RECOVERY ESSENTIALS
          </h2>
          <p className="text-[.85rem] font-light leading-[1.8] mb-8 max-w-[350px]" style={{ color:"rgba(255,255,255,.5)" }}>
            Stock your clinic or home with premium orthopedic support. This offer ends soon — FDA cleared devices at unbeatable prices.
          </p>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 font-display text-[.82rem] font-bold tracking-[.08em] uppercase rounded-full px-7 py-[.82rem] transition-all duration-300"
              style={{ color:"var(--dark)", background:"#fff", boxShadow:"0 6px 22px rgba(0,0,0,.22)" }}
              onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="var(--sage-light)";b.style.transform="translateY(-2px)"}}
              onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="#fff";b.style.transform=""}}>
              Claim Offer →
            </button>
            <button className="inline-flex items-center gap-2 font-display text-[.82rem] font-bold tracking-[.08em] uppercase rounded-full px-7 py-[.82rem] transition-all duration-300"
              style={{ color:"rgba(255,255,255,.75)", background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.18)" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background="rgba(255,255,255,.14)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="rgba(255,255,255,.08)"}}>
              Check Insurance
            </button>
          </div>
        </div>

        {/* Right — stats */}
        <div className="relative z-[1] flex gap-4">
          {PROMO_STATS.map(([n, l], i) => (
            <div key={i}
              className="flex-1 rounded-[18px] text-center py-7 px-4 cursor-default transition-all duration-300"
              style={{
                background:"rgba(255,255,255,.065)", border:"1px solid rgba(255,255,255,.1)", backdropFilter:"blur(6px)",
                opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(20px)",
                transition:`all .75s cubic-bezier(.22,1,.36,1) ${.08+i*.08}s`,
              }}
              onMouseEnter={e=>{const d=e.currentTarget as HTMLDivElement;d.style.background="rgba(255,255,255,.11)";d.style.transform="translateY(-4px)";d.style.boxShadow="0 10px 28px rgba(0,0,0,.14),0 0 16px rgba(123,150,105,.15)"}}
              onMouseLeave={e=>{const d=e.currentTarget as HTMLDivElement;d.style.background="rgba(255,255,255,.065)";d.style.transform="";d.style.boxShadow=""}}
            >
              <div className="font-display text-[2.2rem] font-bold text-white leading-none" style={{ textShadow:"0 0 18px rgba(186,200,177,.4)" }}>{n}</div>
              <div className="text-[.65rem] tracking-[.1em] uppercase mt-[.4rem]" style={{ color:"rgba(255,255,255,.38)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
