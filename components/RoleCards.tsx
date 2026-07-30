"use client";

import { motion } from "framer-motion";
import { roleCards } from "@/lib/siteData";

const cardTone = {
  ring: "from-orange-400 via-orange-300 to-amber-300",
  bg: "bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50",
  badge: "bg-orange-500/10 text-orange-700",
  button: "from-orange-500 to-orange-600 text-white shadow-[0_18px_40px_-24px_rgba(249,115,22,0.55)]",
  labels: "bg-orange-100 text-orange-700",
  iconBg: "bg-orange-100/80 text-orange-600",
};

const roleImages: Record<string, string> = {
  "For Wholesalers": "/References/wholeseller.png",
  "For Sellers": "/References/seller.png",
  "For Customers": "/References/customer.png",
};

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
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.01 }}
              className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-orange-50 p-6 shadow-[0_24px_80px_-52px_rgba(15,23,42,0.2)] transition duration-500 ease-out hover:border-transparent hover:shadow-[0_32px_120px_-56px_rgba(15,23,42,0.18)] hover:bg-gradient-to-br hover:from-orange-400 hover:via-orange-300 hover:to-amber-300"
            >
              {role.role === "For Wholesalers" ? (
                <div className="pointer-events-none absolute -top-8 right-6 z-20 flex h-28 w-28 items-center justify-center">
                  <div className="relative h-20 w-20 rounded-[2.5rem] bg-gradient-to-br from-orange-200 via-amber-100 to-orange-100 shadow-[0_28px_70px_-30px_rgba(249,115,22,0.45)] ring-1 ring-orange-200/70 animate-float">
                    <div className="absolute left-3 top-4 h-4 w-8 rounded-sm bg-orange-300 shadow-sm shadow-orange-400/30" />
                    <div className="absolute left-4 top-10 h-4 w-10 rounded-sm bg-orange-400 shadow-sm shadow-orange-500/20" />
                    <div className="absolute left-5 top-14 h-3 w-6 rounded-sm bg-orange-500 shadow-sm shadow-orange-500/20" />
                  </div>
                </div>
              ) : null}
              <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-white/40 bg-white/70 shadow-sm shadow-orange-100/50">
                <div className={`absolute -left-10 top-0 h-32 w-32 rounded-full blur-3xl bg-gradient-to-br ${cardTone.ring}`} />
                <div className={`absolute -right-8 top-10 h-28 w-28 rounded-full blur-3xl bg-gradient-to-br ${cardTone.ring}`} />
                <div className="relative flex h-36 items-center justify-center">
                  <img
                    src={roleImages[role.role]}
                    alt={`${role.role} illustration`}
                    className="h-28 w-28 rounded-[2.5rem] object-contain shadow-lg shadow-orange-200/20"
                  />
                </div>
              </div>

              <p className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] ${cardTone.badge}`}>
                {role.role}
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">{role.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-700">{role.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {role.labels.map((label) => (
                  <span
                    key={label}
                    className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-orange-700 transition duration-300"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-[1.75rem] border border-white/60 bg-white/80 p-5 shadow-sm shadow-slate-200/50">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Why this role?</p>
                  <p className="text-xs text-slate-500">Experience tailored tools and smoother workflows.</p>
                </div>
                <div className="h-12 w-12 rounded-3xl bg-white/90 ring-1 ring-slate-200/80" />
              </div>

              <a
                href="#"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 hover:brightness-110"
              >
                {role.cta}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
