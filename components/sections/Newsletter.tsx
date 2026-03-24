"use client";
import { useState, useRef, useEffect } from "react";

export default function Newsletter() {
  const [email, setEmail]   = useState("");
  const [status, setStatus] = useState<"idle"|"ok"|"err">("idle");
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold:.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  const submit = () => {
    if (!email.trim()) { setStatus("err"); setTimeout(() => setStatus("idle"), 1800); return; }
    setStatus("ok"); setEmail("");
    setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className="px-11 pb-[5.5rem]">
      <div ref={ref} className="rounded-[22px] flex items-center justify-between gap-12 relative overflow-hidden"
        style={{
          padding:"3.5rem 5%",
          background:"linear-gradient(135deg,rgba(186,200,177,.38) 0%,rgba(123,150,105,.18) 100%)",
          border:"1px solid rgba(123,150,105,.28)", backdropFilter:"blur(10px)",
          boxShadow:"0 6px 32px rgba(64,78,59,.08),0 0 0 1px rgba(255,255,255,.55) inset",
          opacity:vis?1:0, transform:vis?"translateY(0)":"translateY(36px)",
          transition:"all .75s cubic-bezier(.22,1,.36,1)",
        }}>
        <div className="absolute rounded-full pointer-events-none"
          style={{ width:340,height:340,right:-70,top:"50%",transform:"translateY(-50%)", background:"radial-gradient(circle,rgba(123,150,105,.22) 0%,transparent 70%)", filter:"blur(36px)" }} />

        <div className="relative z-[1]">
          <h3 className="font-display text-[1.75rem] font-bold uppercase mb-[.45rem]" style={{ color:"var(--dark)" }}>
            STAY INFORMED
          </h3>
          <p className="text-[.85rem] font-light leading-[1.7]" style={{ color:"var(--text-muted)" }}>
            Get clinical updates, new product launches, recovery tips,<br />and exclusive offers directly in your inbox.
          </p>
        </div>

        <div className="flex gap-3 flex-1 max-w-[420px] relative z-[1]">
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}
            placeholder="Enter your email address"
            className="flex-1 rounded-full px-5 py-[.85rem] text-[.85rem] outline-none transition-all duration-220"
            style={{
              border:`1.5px solid ${status==="err"?"#e06b6b":"rgba(123,150,105,.35)"}`,
              background:"rgba(255,255,255,.78)", backdropFilter:"blur(6px)", color:"var(--dark)",
              fontFamily:"'DM Sans',sans-serif",
            }}
            onFocus={e=>{const i=e.currentTarget as HTMLInputElement;i.style.borderColor="var(--sage)";i.style.background="#fff";i.style.boxShadow="0 0 0 3px rgba(123,150,105,.12)"}}
            onBlur={e=>{const i=e.currentTarget as HTMLInputElement;i.style.borderColor="rgba(123,150,105,.35)";i.style.background="rgba(255,255,255,.78)";i.style.boxShadow=""}}
          />
          <button onClick={submit}
            className="rounded-full px-6 font-display text-[.82rem] font-bold tracking-[.08em] uppercase text-white whitespace-nowrap transition-all duration-300"
            style={{ background:status==="ok"?"linear-gradient(135deg,#4a8040,#3a5830)":"linear-gradient(135deg,#5a7a52,var(--forest))", boxShadow:"0 5px 18px rgba(64,78,59,.32)" }}
            onMouseEnter={e=>{if(status!=="ok"){(e.currentTarget as HTMLButtonElement).style.transform="translateY(-2px)";(e.currentTarget as HTMLButtonElement).style.boxShadow="0 9px 26px rgba(64,78,59,.42),0 0 14px rgba(123,150,105,.25)"}}}
            onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform="";(e.currentTarget as HTMLButtonElement).style.boxShadow="0 5px 18px rgba(64,78,59,.32)"}}
          >
            {status==="ok"?"✓ Subscribed!":"Subscribe"}
          </button>
        </div>
      </div>
    </div>
  );
}
