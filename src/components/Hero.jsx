import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const stats = [
  {
    value: '3+',
    label: 'Years in Production',
    detail: 'ERP for 4,000+ users · AWS & CI/CD',
    href: '#background',
  },
  {
    value: '20+',
    label: 'Projects Built',
    detail: 'AI Tooling · Self-Hosted · Enterprise',
    href: '#projects',
  },
  {
    value: '2',
    label: "Int'l Publications",
    detail: 'Harvard Club of Boston · Delhi-NCR',
    href: '#background',
  },
];

export default function Hero() {
  const [activeStat, setActiveStat] = useState(0);

  return (
    <section className="pt-8 pb-16 sm:pt-12 sm:pb-20 md:pt-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Bold Architectural Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 min-w-0 overflow-hidden bg-white rounded-3xl border border-[#DCE3F0] p-6 sm:p-9 md:p-11 flex flex-col justify-between shadow-[0_12px_40px_rgba(10,17,40,0.04)]"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F5FA] border border-[#DCE3F0] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#1428A0] mb-6 sm:mb-8">
                <span className="w-2 h-2 rounded-full bg-[#1428A0] animate-pulse" />
                <span>Open to new projects</span>
              </div>

              <h1 className="font-display font-extrabold text-[clamp(1.45rem,6.3vw,2.65rem)] sm:text-[2.75rem] md:text-[3.35rem] lg:text-[2.9rem] xl:text-[3.65rem] leading-[1.08] sm:leading-[1.03] tracking-[-0.03em] text-[#0A1128] mb-5 sm:mb-7">
                Crafting{' '}
                <span className="inline-block bg-[#C8F904] px-2 sm:px-2.5 py-0.5 rounded-lg text-[#0A1128]">
                  intelligent
                </span>{' '}
                systems &amp; infrastructure.
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-[#465675] leading-relaxed max-w-2xl mb-8 sm:mb-10">
                I build systems that work reliably in production—from agentic AI pipelines and
                self-hosted infrastructure to enterprise-grade platforms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-5 sm:pt-6 border-t border-[#EDF1F7]">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1428A0] hover:bg-[#0A1128] text-white font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="mailto:jograna.bhumit@gmail.com"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#F2F5FA] hover:bg-[#E4EBF5] text-[#0A1128] font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#1428A0]" />
                <span>Email Me</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-auto">
                <a
                  href="https://github.com/FlaShHolloway"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 sm:p-3 rounded-full bg-[#F2F5FA] hover:bg-[#1428A0] text-[#0A1128] hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/jograna-bhumit"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 sm:p-3 rounded-full bg-[#F2F5FA] hover:bg-[#1428A0] text-[#0A1128] hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Klein Cobalt Metrics Block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 rounded-3xl bg-[#1428A0] text-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(20,40,160,0.22)]"
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/15">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#C8F904]">
                  Track Record
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-white/75">
                  Remote · Worldwide
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {stats.map((s, idx) => {
                  const isActive = activeStat === idx;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      onMouseEnter={() => setActiveStat(idx)}
                      onFocus={() => setActiveStat(idx)}
                      className={`block rounded-2xl p-3.5 sm:p-4 border transition-all ${
                        isActive
                          ? 'bg-white/12 border-[#C8F904]'
                          : 'bg-white/[0.04] border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#C8F904]">
                          {s.value}
                        </span>
                        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/90 text-right">
                          {s.label}
                        </span>
                      </div>
                      <div className="font-mono text-[10px] text-white/70 mt-1.5 truncate">
                        {s.detail}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-white/15 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-white/70">
                Featured Live ERP
              </span>
              <a
                href="https://erp.gmiu.edu.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#C8F904] hover:underline underline-offset-4"
              >
                <span>erp.gmiu.edu.in</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
