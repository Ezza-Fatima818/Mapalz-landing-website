"use client";

import { motion } from "framer-motion";
import { featureCards } from "@/lib/siteData";

const cardStyles = [
  "col-span-full md:col-span-2",
  "",
  "md:row-span-2",
  "",
  "col-span-full sm:col-span-2",
  "",
  "md:col-span-2",
  "",
];

export default function Features() {
  return (
    <section id="product" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-500">Everything commerce needs. Connected in one ecosystem.</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">The tools you need to keep wholesale, storefronts, and orders in sync.</h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_80px_-60px_rgba(15,23,42,0.2)] ${cardStyles[index]}`}
            >
              <div className="inline-flex rounded-3xl bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
                {feature.accent}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{feature.description}</p>
              <div className="mt-6 h-32 rounded-[1.75rem] bg-slate-50 p-4 text-sm text-slate-500 shadow-inner shadow-slate-200/80">
                <p className="font-semibold text-slate-900">Live preview</p>
                <p className="mt-3">Subtle data and mini-dashboard elements convey product, inventory, or order context.</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
