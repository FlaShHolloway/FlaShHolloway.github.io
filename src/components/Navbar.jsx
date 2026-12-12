import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Background', href: '#background' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="h-14 px-3.5 sm:px-6 rounded-full bg-white/90 backdrop-blur-xl border border-[#DCE3F0] shadow-[0_8px_30px_rgba(10,17,40,0.06)] flex items-center justify-between gap-3">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#1428A0] text-[#C8F904] font-display font-bold text-xs flex items-center justify-center tracking-tighter shrink-0 group-hover:scale-105 transition-transform">
              BJ
            </span>
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#0A1128] whitespace-nowrap truncate">
                Bhumit Jograna
              </span>
              <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-wider text-[#5A6B8C] whitespace-nowrap">
                Full-Stack &amp; AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop & Tablet Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 shrink-0">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-wider text-[#465675] hover:text-[#1428A0] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="mailto:jograna.bhumit@gmail.com"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C8F904] hover:bg-[#b8e600] text-[#0A1128] font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-full text-[#0A1128] hover:bg-[#F2F5FA] cursor-pointer shrink-0"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="md:hidden mt-2 rounded-2xl bg-white border border-[#DCE3F0] shadow-xl p-5 space-y-2"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block font-mono text-xs uppercase tracking-wider text-[#0A1128] py-2.5 px-2 rounded-lg hover:bg-[#F2F5FA]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="mailto:jograna.bhumit@gmail.com"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-xs font-semibold uppercase tracking-wider"
                >
                  <span className="truncate">jograna.bhumit@gmail.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
