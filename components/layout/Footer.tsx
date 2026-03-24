"use client";
import { FOOTER_LINKS, SOCIALS, BRAND } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-11 pt-16 pb-8" style={{ background:"linear-gradient(180deg,#252e22 0%,#1c2418 100%)" }}>
      <div className="grid gap-12 mb-12" style={{ gridTemplateColumns:"2fr 1fr 1fr 1fr" }}>
        <div>
          <div className="font-display text-[1.35rem] font-bold tracking-[.22em] uppercase text-white flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full animate-gemGlow" style={{ background:"var(--sage)" }} />
            {BRAND}
          </div>
          <p className="text-[.82rem] font-light leading-[1.85] max-w-[256px]" style={{ color:"rgba(186,200,177,.45)" }}>
            Clinically engineered orthopedic supports, braces, and recovery devices. FDA cleared. Trusted by patients and clinicians worldwide.
          </p>
          {/* Cert badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["FDA","ISO 13485","CE","HCPCS"].map(c=>(
              <span key={c} className="text-[.6rem] font-bold tracking-[.1em] uppercase px-2 py-[.22rem] rounded"
                style={{ background:"rgba(123,150,105,.2)", border:"1px solid rgba(186,200,177,.25)", color:"rgba(186,200,177,.7)" }}>
                {c}
              </span>
            ))}
          </div>
          <div className="flex gap-[.6rem] mt-5">
            {SOCIALS.map(s=>(
              <button key={s} className="w-[34px] h-[34px] rounded-full grid place-items-center text-[.82rem] transition-all duration-200"
                style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", color:"rgba(186,200,177,.5)" }}
                onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="var(--sage)";b.style.borderColor="var(--sage)";b.style.color="#fff";b.style.boxShadow="0 0 14px rgba(123,150,105,.5)"}}
                onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="rgba(255,255,255,.05)";b.style.borderColor="rgba(255,255,255,.08)";b.style.color="rgba(186,200,177,.5)";b.style.boxShadow="none"}}
              >{s}</button>
            ))}
          </div>
        </div>

        {Object.entries(FOOTER_LINKS).map(([h,links])=>(
          <div key={h}>
            <h4 className="text-[.65rem] font-semibold tracking-[.16em] uppercase mb-[1.1rem]" style={{ color:"rgba(186,200,177,.4)" }}>{h}</h4>
            <ul className="flex flex-col gap-[.6rem]">
              {links.map(l=>(
                <li key={l}>
                  <a href="#" className="text-[.82rem] font-light transition-colors duration-200" style={{ color:"rgba(255,255,255,.3)" }}
                    onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color="var(--sage-light)"}
                    onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color="rgba(255,255,255,.3)"}
                  >{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t" style={{ borderColor:"rgba(255,255,255,.06)" }}>
        <p className="text-[.74rem]" style={{ color:"rgba(255,255,255,.22)" }}>© 2025 {BRAND}. All rights reserved. For medical use only. Always consult your physician.</p>
        <div className="flex gap-6">
          {["Privacy Policy","Terms of Service","Medical Disclaimer"].map(l=>(
            <a key={l} href="#" className="text-[.74rem] transition-colors duration-200" style={{ color:"rgba(255,255,255,.22)" }}
              onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color="var(--sage-light)"}
              onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color="rgba(255,255,255,.22)"}
            >{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
