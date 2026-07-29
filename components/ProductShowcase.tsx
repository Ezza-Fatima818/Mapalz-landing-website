"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/siteData";

export default function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("Electronics");
  const [viewMode, setViewMode] = useState<"wholesale" | "seller">("wholesale");

  const visibleProducts = useMemo(
    () => products.filter((product) => product.category === activeCategory || activeCategory === "Electronics"),
    [activeCategory]
  );

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-amber-500">One ecosystem. Endless possibilities.</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Connect with products across categories and discover new opportunities to grow.</h2>
          </div>
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-2">
            <button
              type="button"
              onClick={() => setViewMode("wholesale")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                viewMode === "wholesale" ? "bg-gradient-to-r from-orange-500 to-amber-300 text-slate-950" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Wholesale View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("seller")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                viewMode === "seller" ? "bg-gradient-to-r from-orange-500 to-amber-300 text-slate-950" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Seller View
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {categories.slice(0, 6).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === category ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 flow-root">
          <div className="-mx-4 overflow-x-auto pb-4 sm:-mx-6">
            <div className="inline-flex min-w-full gap-6 px-4 sm:px-6">
              {visibleProducts.map((product, index) => (
                <motion.article
                  key={product.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="group min-w-[320px] rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_28px_90px_-70px_rgba(15,23,42,0.18)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-orange-100 to-amber-200" />
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">{product.category}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-950">{product.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{product.supplier}</p>

                  <div className="mt-6 grid gap-3 text-sm">
                    {viewMode === "wholesale" ? (
                      <>
                        <div className="rounded-3xl bg-slate-50 p-4">
                          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Wholesale price</p>
                          <p className="mt-3 text-lg font-semibold text-slate-950">{product.wholesale}</p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">MOQ</p>
                            <p className="mt-3 font-semibold text-slate-950">{product.moq}</p>
                          </div>
                          <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Inventory</p>
                            <p className="mt-3 font-semibold text-slate-950">{product.inventory}</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="rounded-3xl bg-slate-50 p-4">
                          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Suggested retail</p>
                          <p className="mt-3 text-lg font-semibold text-slate-950">{product.retail}</p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Estimated margin</p>
                            <p className="mt-3 font-semibold text-slate-950">{product.margin}</p>
                          </div>
                          <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Status</p>
                            <p className="mt-3 font-semibold text-slate-950">{product.inventory}</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                      {viewMode === "wholesale" ? "View supplier" : "Import product"}
                    </button>
                    <button className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                      {viewMode === "wholesale" ? "Price details" : "Add to store"}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
