"use client";

import { ShieldCheck, CloudCog, Lock, BarChart3, Layers, Link2 } from "lucide-react";
import { motion } from "framer-motion";
import { trustCards } from "@/lib/siteData";

const icons = [ShieldCheck, CloudCog, Lock, BarChart3, Layers, Link2];

export default function TrustSignals() {
  return (
    <section className="bg-slate-950 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center text-white">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-300/90">Built for a more connected future of commerce.</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Trust, clarity, and resilience across every flow.</h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustCards.map((card, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-[0_18px_45px_-30px_rgba(0,0,0,0.25)]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 via-amber-300 to-yellow-200 text-slate-950 shadow-lg shadow-orange-500/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">{card.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
