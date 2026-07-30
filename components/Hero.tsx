"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BackgroundParticles from "./BackgroundParticles";

function useAutoPlayOnView(videoRef: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.autoplay = true;
    el.muted = true;
    el.loop = true;
    el.playsInline = true;

    let obs: IntersectionObserver | null = null;
    obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!el) return;
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            try {
              el.pause();
            } catch {}
          }
        });
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs && obs.disconnect();
  }, [videoRef]);
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const textOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0.55]);
  const textY = useTransform(scrollYProgress, [0, 0.16], [0, -30]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  useAutoPlayOnView(videoRef);
  const cardVideoRef = useRef<HTMLVideoElement | null>(null);
  useAutoPlayOnView(cardVideoRef);

  return (
    <section id="top" className="relative overflow-hidden text-slate-950">
      <video
        ref={videoRef}
        src="/References/back.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,246,233,0.04))] backdrop-blur-[1px] z-5" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.06),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.04),transparent_22%)] z-6" />

      <div className="absolute inset-0 z-10 pointer-events-none">
        <BackgroundParticles />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          className="w-full max-w-2xl space-y-8 text-center lg:text-left"
          style={{ opacity: textOpacity, y: textY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-black sm:text-5xl lg:text-6xl">
              <span className="block">Marketplace for modern sellers and buyers.</span>
            </h1>
            <p className="text-lg leading-8 text-slate-700 sm:text-xl">
              A premium digital marketplace platform that connects storefronts, orders, and customers with elegant motion, glass-like surfaces, and warm orange accents.
            </p>
          </div>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row sm:justify-start"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: "easeOut" }}
          >
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 px-8 py-4 text-sm font-semibold text-slate-950 shadow-[0_28px_80px_-42px_rgba(247,148,29,0.28)] transition hover:brightness-105"
            >
              Get Started
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition hover:border-orange-200/40 hover:bg-white/15"
            >
              Watch Demo
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="w-full max-w-2xl"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="w-full h-[40vh] sm:h-[48vh] md:h-[52vh] lg:h-[58vh] xl:h-[62vh] overflow-hidden rounded-[2rem] border border-orange-200/40 bg-white/80 shadow-[0_40px_120px_-60px_rgba(249,115,22,0.18)] backdrop-blur-xl">
            <div className="relative w-full h-full flex items-center justify-center bg-white/60">
              <video
                ref={cardVideoRef}
                src="/References/hero.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-orange-50/70" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.12),transparent_28%)]" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
