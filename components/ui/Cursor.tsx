"use client";
import { useEffect } from "react";
import { useCursor } from "@/lib/hooks";

export default function Cursor() {
  const { dotRef, ringRef } = useCursor();

  useEffect(() => {
    const onEnter = () => document.body.classList.add("hover-active");
    const onLeave = () => document.body.classList.remove("hover-active");
    const onDown  = () => document.body.classList.add("click-active");
    const onUp    = () => document.body.classList.remove("click-active");
    document.querySelectorAll("a,button").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup",   onUp);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup",   onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="c-dot fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: 8, height: 8,
          background: "var(--forest)",
          transform: "translate(-50%,-50%)",
          transition: "width .18s ease, height .18s ease, background .18s ease",
          willChange: "transform",
          mixBlendMode: "multiply",
        }}
      />
      <div
        ref={ringRef}
        className="c-ring fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: 38, height: 38,
          border: "1.5px solid rgba(123,150,105,.7)",
          transform: "translate(-50%,-50%)",
          transition: "width .2s ease, height .2s ease, border-color .2s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
