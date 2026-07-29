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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-slate-200/60 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900">
          <Image src="/mapalz-logo.png" alt="Mapalz logo" width={40} height={40} className="h-10 w-10 object-contain" />
          Mapalz
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">
            Sign In
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-300/20 transition hover:brightness-105"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/85 text-slate-900 shadow-sm shadow-slate-900/5 md:hidden"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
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
