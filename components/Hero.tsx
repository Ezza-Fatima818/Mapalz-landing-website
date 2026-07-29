"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#FAFAFA]" />,
});

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const textOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0.55]);
  const textY = useTransform(scrollYProgress, [0, 0.16], [0, -30]);

  return (
    <section id="top" className="relative h-screen min-h-screen overflow-hidden bg-[#FAFAFA] text-slate-950">
      <HeroScene />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.05))] backdrop-blur-[2px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(247,148,29,0.14),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(247,148,29,0.08),transparent_22%)]" />

      <div className="pointer-events-none absolute right-6 top-20 hidden h-64 w-72 rounded-[2.5rem] border border-white/25 bg-white/10 shadow-[0_32px_80px_-48px_rgba(15,23,42,0.3)] backdrop-blur-2xl md:block">
        <div className="absolute inset-x-0 top-0 h-24 rounded-t-[2.5rem] bg-gradient-to-br from-orange-400/20 to-yellow-300/10" />
        <div className="relative flex h-full flex-col justify-end gap-4 p-6 text-slate-50">
          <p className="text-xs uppercase tracking-[0.3em] text-orange-100/90">Featured story</p>
          <p className="text-2xl font-semibold leading-tight">Elegant transaction flow for premium sellers.</p>
          <div className="rounded-3xl bg-white/12 p-4 text-sm text-slate-100 ring-1 ring-white/10">
            <span className="font-semibold text-orange-100">120+</span> curated stores activated in 24h.
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-6 py-24 sm:px-10">
        <motion.div
          className="w-full max-w-3xl space-y-8"
          style={{ opacity: textOpacity, y: textY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="inline-flex items-center rounded-full border border-orange-200/70 bg-orange-50/70 px-4 py-2 text-sm font-semibold text-orange-900 backdrop-blur-sm">
            Premium marketplace experience for local businesses
          </div>
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Marketplace for modern sellers and buyers.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              A premium digital marketplace platform that connects storefronts, orders, and customers with elegant motion, glass-like surfaces, and warm orange accents.
            </p>
          </div>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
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
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/90 px-8 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Watch Demo
            </a>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.22, ease: "easeOut" }}
          >
            <div className="rounded-[2rem] border border-slate-200/70 bg-white/85 p-5 shadow-[0_30px_90px_-66px_rgba(15,23,42,0.15)] backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Connected commerce</p>
              <p className="mt-4 text-2xl font-semibold text-slate-950">Sellers, orders, and buyers in one flow</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-5 shadow-[0_30px_90px_-66px_rgba(15,23,42,0.12)] backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Smart marketplace</p>
              <p className="mt-4 text-2xl font-semibold text-slate-950">Elegant execution with modern motion</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
