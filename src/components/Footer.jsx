import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('jograna.bhumit@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-[#1428A0] text-white pt-16 sm:pt-20 pb-10 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 sm:pb-14 border-b border-white/15 items-end">
          <div className="lg:col-span-8">
            <span className="inline-block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904] bg-white/10 px-3 py-1 rounded-full mb-4 sm:mb-5">
              04 · Contact
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.04] mb-6 sm:mb-8">
              Let&apos;s build something{' '}
              <span className="text-[#C8F904]">remarkable.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="mailto:jograna.bhumit@gmail.com"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#C8F904] hover:bg-[#b8e600] text-[#0A1128] font-mono text-xs sm:text-sm font-semibold transition-colors max-w-full"
              >
                <span className="break-all sm:break-normal">
                  jograna.bhumit@gmail.com
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C8F904]" />
                    <span className="text-[#C8F904]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-between gap-5 sm:gap-4 lg:items-end">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <a
                href="https://github.com/FlaShHolloway"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 font-mono text-xs text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com/in/jograna-bhumit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 font-mono text-xs text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-xs font-semibold hover:bg-[#b8e600] transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="font-mono text-xs text-white/75">
              Remote · Available Worldwide
            </p>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-white/70 text-center sm:text-left">
          <span>Bhumit Jograna — Full-Stack &amp; AI Engineer</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
