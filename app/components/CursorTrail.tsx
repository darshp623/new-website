"use client";
import { useEffect, useRef, useState } from "react";
export default function CursorTrail() {
  const cursor = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const move = (event: MouseEvent) => {
      if (!cursor.current || !media.matches || !enabled) return;
      cursor.current.style.transform = `translate3d(${event.clientX - 6}px, ${event.clientY - 6}px, 0)`;
      cursor.current.style.opacity = "0.5";
    };
    const hide = () => {
      if (cursor.current) cursor.current.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    media.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      media.removeEventListener("change", hide);
    };
  }, [enabled]);
  return (
    <div className="cursor-decoration">
      {enabled && (
        <div ref={cursor} className="cursor-dot" aria-hidden="true" />
      )}
      <button
        className="cursor-toggle"
        onClick={() => setEnabled(!enabled)}
        aria-pressed={enabled}
      >
        Cursor effect {enabled ? "on" : "off"}
      </button>
    </div>
  );
}
