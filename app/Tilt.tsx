"use client";

import { useRef } from "react";

/** Inclina il contenuto seguendo il mouse (solo con mouse vero e senza movimento ridotto). */
export default function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;

  function move(e: React.PointerEvent) {
    const el = ref.current; if (!el || !ok()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg) translateZ(0)`;
  }
  function leave() { const el = ref.current; if (el) el.style.transform = ""; }

  return (
    <div className={className} ref={ref} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
