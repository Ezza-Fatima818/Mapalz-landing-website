"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/siteData";

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    if (!inView) return;
    const targets = [10000, 1000, 500, 999];
    const duration = 800;
    const start = performance.now();

    const frame = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCounts(targets.map((target) => Math.floor(target * progress)));
      if (progress < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  }, [inView]);

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(circle_at_top,_rgba(255,164,74,0.18),_transparent_45%)]" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 px-6 py-8 text-center text-white shadow-[0_24px_80px_-70px_rgba(15,23,42,0.3)]"
            >
              <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {inView ? (index === 0 ? `${counts[index]}+` : index === 3 ? `${(counts[index] / 10).toFixed(1)}%` : `${counts[index]}+`) : "0"}
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.24em] text-amber-200/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
