"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/siteData";

const navVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => (a.intersectionRatio < b.intersectionRatio ? 1 : -1));

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { threshold: [0.35, 0.6, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="fixed inset-x-0 top-4 z-50 px-4 md:px-10"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center">
        <div className="w-full rounded-full border border-slate-200/70 bg-white/90 px-4 py-3 shadow-[0_28px_80px_-48px_rgba(15,23,42,0.12)] backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href="#top" className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900">
              <Image src="/mapalz-logo.png" alt="Mapalz logo" width={40} height={40} className="h-10 w-10 object-contain" />
              Mapalz
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-2 md:flex">
              {navLinks.map((link) => {
                const isActive = link.href === activeSection;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 text-slate-950 shadow-lg shadow-orange-300/20"
                        : "bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a href="#" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/5 transition hover:bg-slate-50">
                Log in
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-300/20 transition hover:brightness-105"
              >
                Get Started
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm shadow-slate-900/5 md:hidden"
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-slate-200/80 bg-white/95 md:hidden"
          >
            <div className="space-y-4 px-6 pb-6 pt-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block rounded-3xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="space-y-3 pt-1">
                <a href="#" className="block rounded-3xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100">
                  Sign In
                </a>
                <a
                  href="#"
                  className="block rounded-3xl bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 px-4 py-3 text-center text-base font-semibold text-slate-950 transition hover:brightness-105"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
