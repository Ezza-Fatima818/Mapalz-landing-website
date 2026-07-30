"use client";

import { motion } from "framer-motion";
import { featureCards } from "@/lib/siteData";

const darkGradients = [
  "from-slate-950 via-slate-900 to-slate-800",
  "from-slate-900 via-slate-800 to-slate-700",
  "from-slate-950 via-slate-900 to-slate-700",
  "from-slate-900 via-slate-800 to-slate-700",
  "from-slate-950 via-slate-900 to-slate-800",
  "from-slate-900 via-slate-800 to-slate-700",
  "from-slate-950 via-slate-900 to-slate-800",
  "from-slate-900 via-slate-800 to-slate-700",
];

const accentStyle = "bg-orange-500 text-orange-50 shadow-orange-500/20";

export default function Features() {
  return (
    <section id="product" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-500">Everything commerce needs. Connected in one ecosystem.</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Interactive features for every role.</h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group overflow-hidden rounded-[1.75rem] border border-slate-700/30 bg-gradient-to-br p-5 shadow-[0_24px_80px_-60px_rgba(15,23,42,0.32)] transition duration-300 ease-out hover:shadow-[0_32px_100px_-38px_rgba(15,23,42,0.28)] ${darkGradients[index % darkGradients.length]}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`rounded-3xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] shadow-sm transition ${accentStyle}`}>
                  {index + 1}
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-white/10 text-slate-100 shadow-sm shadow-white/10 transition group-hover:bg-white/15">
                  <span className="text-sm font-semibold">{feature.accent}</span>
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 shadow-inner shadow-white/10 transition group-hover:bg-white/10">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="h-2.5 w-16 rounded-full bg-orange-300/60" />
                    <div className="h-2 w-10 rounded-full bg-orange-200/50" />
                  </div>
                  <div className="h-8 w-8 rounded-2xl bg-orange-200/50" />
                </div>
                <div className="mt-4 grid gap-2 text-xs text-slate-300">
                  <span>Fast updates</span>
                  <span>Clear performance cues</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
