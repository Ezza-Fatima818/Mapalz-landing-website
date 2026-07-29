"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { howItWorks } from "@/lib/siteData";

function useAutoPlayOnView(videoRef: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.loop = true;
    el.playsInline = true;

    let observer: IntersectionObserver | null = null;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!el) return;
          if (entry.isIntersecting) {
            // try to play, Safari needs user action unless muted
            el.play().catch(() => {});
          } else {
            try {
              el.pause();
            } catch {}
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer && observer.disconnect();
  }, [videoRef]);
}

export default function HowItWorks() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  useAutoPlayOnView(videoRef);

  return (
    <section id="how-it-works" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-500">From supplier to customer. Connected.</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Mapalz brings the entire commerce journey into one connected flow.</h2>
        </div>

        <div className="mt-14 flex flex-col gap-8 xl:flex-row xl:items-start">
          <div className="relative flex-1 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-950/90 p-4 text-white shadow-[0_30px_90px_-55px_rgba(15,23,42,0.5)]">
            <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-orange-400 to-amber-300/80" />
            <motion.div
              className="relative h-64 w-full overflow-hidden rounded-[1.5rem] md:h-80 lg:h-[36rem]"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <video
                ref={videoRef}
                src="/References/mapalz.mp4"
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-black/18 mix-blend-overlay" />
            </motion.div>

            <div className="relative mt-6 space-y-4 p-4">
              <div className="rounded-[1.75rem] bg-slate-900/80 p-5 shadow-lg shadow-black/10">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-200/80">Ecosystem timeline</p>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    Product imported into storefront
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    New order created
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    Inventory availability updated
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-orange-50/90 p-5 text-slate-950">
                  <p className="text-xs uppercase tracking-[0.28em] text-orange-600">Source</p>
                  <p className="mt-3 text-lg font-semibold">Wholesaler uploads products.</p>
                </div>
                <div className="rounded-[1.75rem] bg-amber-50/90 p-5 text-slate-950">
                  <p className="text-xs uppercase tracking-[0.28em] text-amber-700">Connect</p>
                  <p className="mt-3 text-lg font-semibold">Sellers find the right catalog.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            {howItWorks.map((step, index) => (
              <motion.article
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_55px_-45px_rgba(15,23,42,0.18)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-300 text-sm font-semibold text-slate-950">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-500">{step.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
