"use client";
import { useEffect, useRef } from "react";
export function StarsBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0;
    let stars: { x: number; y: number; phase: number; radius: number }[] = [];
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from(
        { length: Math.min(220, Math.floor(width * height * 0.00012)) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          phase: Math.random() * Math.PI * 2,
          radius: Math.random() * 0.6 + 0.3,
        }),
      );
      draw(0);
    };
    const draw = (time: number) => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const star of stars) {
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255,255,255,${0.2 + Math.abs(Math.sin(time / 2800 + star.phase)) * 0.35})`;
        context.fill();
      }
    };
    const animate = (time: number) => {
      if (time - last > 50) {
        draw(time);
        last = time;
      }
      frame = requestAnimationFrame(animate);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (!media.matches && !document.hidden)
        frame = requestAnimationFrame(animate);
      else draw(0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    start();
    media.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`star-canvas ${className}`}
    />
  );
}
