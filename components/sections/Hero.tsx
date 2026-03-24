"use client";
import { useEffect, useRef } from "react";
import { HERO } from "@/lib/data";

export default function Hero() {
  const productRef  = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (productRef.current)
        productRef.current.style.transform = `translateX(-50%) translateY(${y * .16}px)`;
      if (headlineRef.current)
        headlineRef.current.style.transform = `translateY(${y * .26}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="p-3" style={{ background: "var(--bg)" }}>
      <div
        className="relative w-full overflow-hidden flex items-center justify-center"
        style={{
          height: "calc(100vh - 24px)",
          borderRadius: 22,
          background: "linear-gradient(170deg,#c5d2c0 0%,#d2dece 35%,#dce8d8 70%,#DDE5DF 100%)",
        }}
      >
        {/* Ambient glow orbs */}
        <div className="absolute rounded-full pointer-events-none animate-orbDrift"
          style={{ width: 600, height: 600, top: "-8%", right: "-8%", filter: "blur(100px)",
            background: "radial-gradient(circle,rgba(186,200,177,.55) 0%,rgba(123,150,105,.1) 60%,transparent 80%)" }} />
        <div className="absolute rounded-full pointer-events-none"
          style={{ width: 400, height: 400, bottom: "0%", left: "-8%", filter: "blur(90px)",
            background: "radial-gradient(circle,rgba(108,132,128,.3) 0%,transparent 70%)",
            animation: "orbDrift 12s ease-in-out infinite reverse" }} />

        {/* Diagonal guide lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="guide-line" /><div className="guide-line" /><div className="guide-line" />
        </div>

        {/* Eyebrow badge */}
        <div className="absolute z-[5]" style={{ top: 78, left: "50%", transform: "translateX(-50%)", animation: "fadeRise .7s ease .3s both" }}>
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-[.38rem] text-[.68rem] font-semibold tracking-[.12em] uppercase whitespace-nowrap"
            style={{ background: "rgba(186,200,177,.35)", border: "1px solid rgba(123,150,105,.4)", color: "var(--forest)", backdropFilter: "blur(8px)", boxShadow: "0 0 20px rgba(123,150,105,.15)" }}
          >
            <span className="w-[6px] h-[6px] rounded-full animate-gemGlow" style={{ background: "var(--sage)" }} />
            {HERO.eyebrow}
          </span>
        </div>

        {/* Big headline */}
        <div ref={headlineRef} className="absolute left-0 right-0 text-center z-[5]" style={{ top: 126, animation: "splitReveal .9s cubic-bezier(.22,1,.36,1) .5s both" }}>
          <style>{`
            @keyframes splitReveal { from{opacity:0;transform:translateY(40px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
            @keyframes fadeRise { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
          `}</style>
          <h1 className="font-display font-bold uppercase leading-[.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2.8rem,6vw,5.5rem)", color: "var(--dark)" }}>
            {HERO.headline[0]}<br />
            {HERO.headline[1]}<br />
            <span className="text-stroke">{HERO.headline[2]}</span>
          </h1>
        </div>

        {/* CENTER — hero product image */}
        <div ref={productRef} className="absolute bottom-0 left-1/2 z-[3]"
          style={{ width: 420, height: "82%", transform: "translateX(-50%)", animation: "heroFloat 7s ease-in-out infinite" }}>
          <img
            src={HERO.img}
            alt="Orthopedic Support"
            className="w-full h-full object-cover object-top"
            style={{
              borderRadius: "16px 16px 0 0",
              maskImage: "linear-gradient(180deg,black 60%,transparent 100%)",
              WebkitMaskImage: "linear-gradient(180deg,black 60%,transparent 100%)",
              filter: "drop-shadow(0 40px 80px rgba(64,78,59,.2))",
            }}
          />
        </div>

        {/* LEFT side panel */}
        <div className="absolute left-11 z-[6]" style={{ bottom: "32%", animation: "fadeRise .7s ease .8s both" }}>
          <div className="flex mb-3">
            {([["JR","linear-gradient(135deg,#BAC8B1,#7B9669)"],["FK","linear-gradient(135deg,#a8c0b4,#6C8480)"],["SM","linear-gradient(135deg,#c4d4b0,#5a7a52)"]] as [string,string][]).map(([a,bg],i)=>(
              <div key={i} className="w-8 h-8 rounded-full border-2 grid place-items-center text-[.6rem] font-bold"
                style={{ borderColor:"rgba(244,247,244,.9)", marginLeft:i===0?0:-10, background:bg, color:"var(--forest)" }}>{a}</div>
            ))}
          </div>
          <p className="text-[.72rem] leading-[1.7] max-w-[175px] font-light" style={{ color:"var(--text-muted)" }}>
            {HERO.sub}
          </p>
          {/* Trust badges */}
          <div className="flex flex-col gap-2 mt-4">
            {["FDA Cleared","ISO 13485 Certified","Insurance Accepted"].map(t=>(
              <span key={t} className="flex items-center gap-2 text-[.65rem] font-medium" style={{ color:"var(--forest)" }}>
                <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background:"var(--sage)", boxShadow:"0 0 6px rgba(123,150,105,.8)" }} />{t}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT — video thumb */}
        <div className="absolute right-11 z-[6]" style={{ bottom:"28%", animation:"fadeRise .7s ease .85s both" }}>
          <div className="w-[155px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.04]"
            style={{ boxShadow:"0 10px 32px rgba(0,0,0,.18)", border:"1px solid rgba(123,150,105,.25)" }}>
            <div className="relative h-[95px] overflow-hidden">
              <img src={HERO.videoThumb} alt="campaign" className="w-full h-full object-cover" style={{ filter:"brightness(.6)" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[40px] h-[40px] rounded-full grid place-items-center transition-all duration-200 hover:scale-110"
                  style={{ background:"rgba(255,255,255,.92)", color:"var(--dark)", boxShadow:"0 4px 18px rgba(0,0,0,.2)" }}>
                  <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </div>
            <div className="text-center py-[.6rem] text-[.6rem] font-semibold tracking-[.1em] uppercase border-t"
              style={{ color:"rgba(26,40,24,.65)", background:"rgba(232,237,234,.92)", borderColor:"rgba(123,150,105,.2)" }}>
              Patient Stories
            </div>
          </div>

          {/* Small stat card */}
          <div className="mt-3 rounded-xl px-4 py-3 text-center"
            style={{ background:"rgba(255,255,255,.75)", backdropFilter:"blur(10px)", border:"1px solid rgba(123,150,105,.2)", boxShadow:"0 4px 16px rgba(64,78,59,.08)" }}>
            <div className="font-display text-[1.4rem] font-bold leading-none" style={{ color:"var(--forest)" }}>98%</div>
            <div className="text-[.62rem] font-medium tracking-[.06em] uppercase mt-1" style={{ color:"var(--text-muted)" }}>Recovery Rate</div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="absolute left-1/2 z-[6] flex gap-3" style={{ bottom:52, transform:"translateX(-50%)", animation:"fadeRise .7s ease .7s both" }}>
          <button
            onClick={() => document.getElementById("products")?.scrollIntoView({ behavior:"smooth" })}
            className="font-display text-[.78rem] font-semibold tracking-[.08em] uppercase text-white rounded-full px-7 py-3 transition-all duration-300"
            style={{ background:"var(--dark)", boxShadow:"0 6px 20px rgba(26,26,26,.25)" }}
            onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="var(--forest)";b.style.transform="translateY(-2px)";b.style.boxShadow="0 10px 28px rgba(64,78,59,.4),0 0 20px rgba(123,150,105,.25)"}}
            onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="var(--dark)";b.style.transform="";b.style.boxShadow="0 6px 20px rgba(26,26,26,.25)"}}
          >
            Shop Products
          </button>
          <button
            className="font-display text-[.78rem] font-semibold tracking-[.08em] uppercase rounded-full px-7 py-3 border transition-all duration-300"
            style={{ color:"var(--dark)", background:"rgba(244,247,244,.75)", borderColor:"rgba(28,28,26,.25)", backdropFilter:"blur(10px)" }}
            onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.borderColor="var(--sage)";b.style.background="rgba(186,200,177,.2)";b.style.transform="translateY(-2px)"}}
            onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.borderColor="rgba(28,28,26,.25)";b.style.background="rgba(244,247,244,.75)";b.style.transform=""}}
          >
            Fitting Guide
          </button>
        </div>
      </div>
    </div>
  );
}
