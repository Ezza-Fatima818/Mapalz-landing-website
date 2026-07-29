import Image from "next/image";
import { ExternalLink, Link2, PlugZap, SquareArrowUpRight } from "lucide-react";

const footerLinks = [
  {
    title: "Platform",
    links: ["For Wholesalers", "For Sellers", "For Customers", "How It Works", "Features"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help Center", "FAQs", "Blog"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-10 xl:grid-cols-[2fr_1fr_1fr_1fr_1.2fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 text-lg font-semibold text-white">
              <Image src="/mapalz-logo.png" alt="Mapalz logo" width={40} height={40} className="h-10 w-10 object-contain" />
              Mapalz
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              One Ecosystem. Every Side of Commerce.
            </p>
            <div className="flex items-center gap-3 text-slate-200">
                <a href="#" aria-label="External link" className="transition hover:text-white"><ExternalLink className="h-5 w-5" /></a>
              <a href="#" aria-label="Platform link" className="transition hover:text-white"><Link2 className="h-5 w-5" /></a>
              <a href="#" aria-label="Commerce flow" className="transition hover:text-white"><PlugZap className="h-5 w-5" /></a>
              <a href="#" aria-label="Partner link" className="transition hover:text-white"><SquareArrowUpRight className="h-5 w-5" /></a>
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-white">{column.title}</p>
              <div className="mt-5 space-y-3 text-sm">
                {column.links.map((link) => (
                  <a key={link} href="#" className="block transition hover:text-white">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Mapalz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
