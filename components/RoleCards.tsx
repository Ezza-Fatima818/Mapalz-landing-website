"use client";

import { motion } from "framer-motion";
import { roleCards } from "@/lib/siteData";

export default function RoleCards() {
  return (
    <section id="solutions" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-500">Commerce looks different from every side.</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Mapalz brings every side of the ecosystem closer together.</h2>
        </div>

        <div className="mt-16 grid gap-6 xl:grid-cols-3">
          {roleCards.map((role, index) => (
            <motion.article
              key={role.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_80px_-52px_rgba(15,23,42,0.2)] transition hover:-translate-y-1 hover:border-amber-200/70"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">{role.role}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-950">{role.title}</h3>
                </div>
                <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-orange-100 to-amber-200" />
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">{role.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {role.labels.map((label) => (
                  <span key={label} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition group-hover:bg-orange-50">
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-8 rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5">
                <div className="space-y-3">
                  <div className="h-2.5 w-14 rounded-full bg-gradient-to-r from-orange-400 to-amber-300" />
                  <div className="h-2.5 w-24 rounded-full bg-slate-200" />
                  <div className="flex items-center gap-3 pt-4">
                    <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-amber-100 to-orange-200" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Live preview</p>
                      <p className="text-xs text-slate-500">A quick view of the workflow.</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700"
              >
                {role.cta} <span aria-hidden="true">→</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
