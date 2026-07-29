"use client";

import { motion } from "framer-motion";

const productCard = {
  name: "Aurora Bluetooth Speaker",
  price: "$22",
  moq: "MOQ 12",
  inventory: "312 units",
};

const sellerProduct = {
  name: "Aurora Speaker",
  retail: "$39",
  availability: "In Stock",
  status: "Published",
};

export default function EcosystemVisualization() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-gradient-to-b from-white via-slate-50 to-slate-100 p-6 shadow-[0_45px_120px_-70px_rgba(15,23,42,0.35)] sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,192,115,0.18),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(255,138,61,0.12),_transparent_20%)]" />
      <div className="relative grid gap-6 xl:grid-cols-[1fr_0.95fr] xl:items-center">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.18)]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Wholesaler</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">Supplier dashboard</h3>
              </div>
              <span className="inline-flex rounded-2xl bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">Live</span>
            </div>
            <div className="mt-6 grid gap-4 rounded-[1.5rem] bg-slate-50 p-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-3xl bg-gradient-to-br from-orange-200 to-amber-200" />
                <div>
                  <p className="text-sm font-medium text-slate-900">{productCard.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{productCard.moq} · {productCard.inventory}</p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-3xl bg-white p-3 text-sm shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Wholesale</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{productCard.price}</p>
                </div>
                <div className="rounded-3xl bg-white p-3 text-sm shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">MOQ</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">12</p>
                </div>
                <div className="rounded-3xl bg-white p-3 text-sm shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Inventory</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">312</p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="rounded-3xl bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">Add to Mapalz</span>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                Connected catalog
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.08 }}
            className="rounded-[1.5rem] border border-slate-200/85 bg-slate-950 p-6 text-white shadow-[0_20px_70px_-60px_rgba(15,23,42,0.55)]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-amber-200/80">Marketplace</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Mapalz core</h3>
              </div>
              <div className="rounded-3xl bg-white/5 px-3 py-2 text-xs font-semibold text-amber-200">Connected</div>
            </div>
            <div className="mt-6 grid gap-3 rounded-[1.8rem] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-sm text-slate-200">
                <span>Catalog sync</span>
                <span>•</span>
                <span>Real-time</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-200">
                <span>Order flow</span>
                <span>•</span>
                <span>Verified</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-200">
                <span>Inventory signal</span>
                <span>•</span>
                <span>Live</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-amber-100/90">
              <span className="rounded-3xl bg-amber-300/10 px-3 py-2">Product catalog</span>
              <span className="rounded-3xl bg-amber-300/10 px-3 py-2">Order routing</span>
              <span className="rounded-3xl bg-amber-300/10 px-3 py-2">Analytics</span>
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-[0_36px_120px_-72px_rgba(15,23,42,0.3)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Seller storefront</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-950">Live storefront preview</h3>
              </div>
              <span className="inline-flex rounded-2xl bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800">Published</span>
            </div>
            <div className="mt-6 rounded-[1.75rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-300">{sellerProduct.name}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{sellerProduct.retail}</p>
                </div>
                <div className="rounded-3xl bg-slate-800 px-4 py-2 text-xs uppercase tracking-[0.24em] text-amber-200">{sellerProduct.availability}</div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-white/7 p-3 text-sm text-slate-300">
                  <p className="font-semibold text-white">Import Product</p>
                  <p className="mt-2 text-slate-400">One click from supplier catalog.</p>
                </div>
                <div className="rounded-[1.5rem] bg-white/7 p-3 text-sm text-slate-300">
                  <p className="font-semibold text-white">Manage orders</p>
                  <p className="mt-2 text-slate-400">Fulfillment updates flow automatically.</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-200">
                <span>Order Confirmed</span>
                <span className="rounded-full bg-amber-200/20 px-3 py-1 text-amber-100">Inventory Updated</span>
              </div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute left-1/2 top-12 hidden h-[4px] w-[160px] -translate-x-1/2 rounded-full bg-orange-300/40 blur-2xl md:block" />
          <div className="pointer-events-none absolute right-8 top-12 h-12 w-12 rounded-full bg-amber-200/40 blur-3xl" />
        </div>
      </div>
    </div>
  );
}
