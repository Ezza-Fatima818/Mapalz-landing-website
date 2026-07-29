"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/lib/siteData";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-amber-500">Built for people moving commerce forward.</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Stories from teams using a connected commerce network.</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-100"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:bg-slate-100"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_30px_100px_-80px_rgba(15,23,42,0.25)]">
          <div className="p-8 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="space-y-6"
              >
                <p className="text-lg leading-8 text-slate-700">“{testimonials[activeIndex].quote}”</p>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-300 text-white text-lg font-semibold shadow-lg shadow-orange-300/30">
                    {testimonials[activeIndex].name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-950">{testimonials[activeIndex].name}</p>
                    <p className="mt-1 text-sm text-slate-500">{testimonials[activeIndex].role} · {testimonials[activeIndex].company}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-3 border-t border-slate-200/80 bg-slate-50 px-6 py-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-3 w-3 rounded-full transition ${
                  activeIndex === index ? "bg-slate-950" : "bg-slate-300"
                }`}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
