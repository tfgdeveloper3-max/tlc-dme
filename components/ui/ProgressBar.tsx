"use client";
import { useScrollProgress } from "@/lib/hooks";

export default function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div
      className="fixed top-0 left-0 h-[2px] z-[600]"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(90deg,var(--sage-light),var(--sage),var(--forest))",
        boxShadow: "0 0 8px rgba(123,150,105,.7)",
        transition: "width .08s linear",
      }}
    />
  );
}
