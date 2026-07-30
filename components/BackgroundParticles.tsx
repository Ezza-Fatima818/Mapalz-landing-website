"use client";

import { useEffect, useRef } from "react";

type Particle = {
  // anchor position (fixed)
  ax: number;
  ay: number;
  // current animated position
  x: number;
  y: number;
  // appearance
  r: number;
  // animation params
  phase: number;
  amp: number;
  mix: number; // 0..1 to interpolate between orange/yellow
};

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current!;
    const ctx = canvasEl.getContext("2d")!;

    let particles: Particle[] = [];
    const DPR = Math.max(1, window.devicePixelRatio || 1);

    function resize() {
      const rect = canvasEl.getBoundingClientRect();
      canvasEl.width = Math.round(rect.width * DPR);
      canvasEl.height = Math.round(rect.height * DPR);
      canvasEl.style.width = `${rect.width}px`;
      canvasEl.style.height = `${rect.height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function seed(count = 20) {
      particles = [];
      const w = canvasEl.width / DPR;
      const h = canvasEl.height / DPR;

      // distribute anchors across the area with some padding
      const padding = 60;
      for (let i = 0; i < count; i++) {
        const ax = padding + Math.random() * (w - padding * 2);
        const ay = padding + Math.random() * (h - padding * 2);
        const r = 4 + Math.random() * 8;
        const phase = Math.random() * Math.PI * 2;
        const amp = 3 + Math.random() * 7; // smaller oscillation radius for subtle motion

        const mix = Math.random();
        particles.push({ ax, ay, x: ax, y: ay, r, phase, amp, mix });
      }
    }

    function draw() {
      if (!ctx) return;
      const w = canvasEl.width / DPR;
      const h = canvasEl.height / DPR;

      ctx.clearRect(0, 0, w, h);

      // lines (subtle grey lines like the reference)
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.20;
            ctx.strokeStyle = `rgba(110,110,115,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // particles with radial gradient glow and color mix
      for (const p of particles) {
        const outer = p.r * 4.2;
        // interpolate color between orange and yellow
        const orange = [251, 115, 22];
        const yellow = [255, 211, 76];
        const rcol = Math.round(orange[0] * (1 - p.mix) + yellow[0] * p.mix);
        const gcol = Math.round(orange[1] * (1 - p.mix) + yellow[1] * p.mix);
        const bcol = Math.round(orange[2] * (1 - p.mix) + yellow[2] * p.mix);

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, outer);
        grad.addColorStop(0, `rgba(${rcol},${gcol},${bcol},0.98)`);
        grad.addColorStop(0.25, `rgba(${rcol},${gcol},${bcol},0.72)`);
        grad.addColorStop(0.6, `rgba(${rcol},${gcol},${bcol},0.16)`);
        grad.addColorStop(1, `rgba(${rcol},${gcol},${bcol},0)`);

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.shadowColor = `rgba(${rcol},${gcol},${bcol},0.85)`;
        ctx.shadowBlur = Math.min(36, outer);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // mouse parallax target / smoothed
    let mx = 0;
    let my = 0;
    let smx = 0;
    let smy = 0;
    const parallaxStrength = 12; // px max offset (reduced for subtlety)

    const onPointer = (e: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      mx = (e.clientX - rect.left) / rect.width; // 0..1
      my = (e.clientY - rect.top) / rect.height; // 0..1
    };
    window.addEventListener("pointermove", onPointer);

    let start = performance.now();
    function step(now: number) {
      const t = (now - start) / 1000; // seconds
      const w = canvasEl.width / DPR;
      const h = canvasEl.height / DPR;

      // smooth mouse position
      smx += (mx - smx) * 0.06;
      smy += (my - smy) * 0.06;
      const offsetX = (smx - 0.5) * parallaxStrength;
      const offsetY = (smy - 0.5) * parallaxStrength * 0.6;

      // update positions as small slow oscillations around anchors + parallax
      for (const p of particles) {
        const speed = 0.18 + (p.phase % 1) * 0.12; // even slower base speed for subtle pulsation
        p.x = p.ax + Math.sin(t * speed + p.phase) * p.amp + offsetX * ((p.ax - w / 2) / w) * -1;
        p.y = p.ay + Math.cos(t * speed + p.phase * 1.25) * (p.amp * 0.55) + offsetY * ((p.ay - h / 2) / h) * -1;
      }

      draw();
      rafRef.current = requestAnimationFrame(step);
    }

    const observer = new ResizeObserver(() => {
      resize();
      seed(Math.max(18, Math.round((canvasEl.width / DPR) * (canvasEl.height / DPR) / 90000)));
    });
    observer.observe(canvasEl);

    resize();
    seed();
    rafRef.current = requestAnimationFrame(step);

    const visibilityHandler = () => {
      if (document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      } else {
        if (!rafRef.current) rafRef.current = requestAnimationFrame(step);
      }
    };
    document.addEventListener("visibilitychange", visibilityHandler);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibilityHandler);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}
