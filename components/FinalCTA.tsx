"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,171,90,0.18),_transparent_35%)]" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6 text-white">
            <p className="text-sm uppercase tracking-[0.32em] text-amber-300/90">Commerce works better when everything connects.</p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Join an ecosystem designed to bring suppliers, sellers, and customers closer together.</h2>
            <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Mapalz keeps products, storefronts, orders, and fulfillment moving through one connected commerce experience.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 px-6 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-300/30 transition hover:brightness-105"
              >
                Get Started
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
              >
                Talk to Us
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-[0_40px_120px_-80px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-x-8 top-6 h-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-300/80 blur-xl" />
            <div className="space-y-6">
              <div className="rounded-[1.75rem] bg-slate-950/90 p-5 text-white shadow-[0_18px_60px_-40px_rgba(255,174,85,0.3)]">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-200/80">Mapalz flow</p>
                <div className="mt-5 grid gap-4">
                  {[
                    "Wholesaler",
                    "Mapalz",
                    "Seller",
                    "Customer",
                  ].map((step) => (
                    <div key={step} className="flex items-center justify-between rounded-3xl bg-slate-900/70 px-4 py-3 text-sm">
                      <span>{step}</span>
                      <span className="rounded-full bg-amber-200/15 px-3 py-1 text-amber-100">Connected</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[1.75rem] bg-slate-900/70 p-5 text-sm text-slate-300">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-200/90">Order flow</p>
                <p className="mt-3 leading-7">
                  A single connected path for product discovery, storefront publishing, order placement, and inventory updates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
