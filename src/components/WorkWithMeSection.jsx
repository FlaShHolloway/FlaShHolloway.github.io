import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Users, Globe, ShoppingBag, Layers, Cpu } from 'lucide-react';

const capabilities = [
  {
    id: 'web',
    code: '01',
    shortLabel: 'Web & Store',
    title: 'Websites & E-Commerce',
    icon: ShoppingBag,
    summary:
      'High-converting brand websites, custom storefronts, and full e-commerce experiences—built fast, responsive, and tailored to your business.',
    tags: ['Custom Websites', 'E-Commerce', 'CMS & Payments'],
  },
  {
    id: 'fullstack',
    code: '02',
    shortLabel: 'Full-Stack',
    title: 'Full-Stack Applications',
    icon: Layers,
    summary:
      'End-to-end web platforms, dashboards, internal tools, and scalable backends engineered cleanly from database to interface.',
    tags: ['Web Apps', 'APIs & Databases', 'Cloud & Deployment'],
  },
  {
    id: 'ai',
    code: '03',
    shortLabel: 'AI & Custom',
    title: 'AI Systems & Anything Custom',
    icon: Cpu,
    summary:
      'LLM integrations, agentic workflows, automation pipelines, and custom software built around whatever problem you need solved.',
    tags: ['AI & Agents', 'Automation', 'Custom Engineering'],
  },
];

export default function WorkWithMeSection() {
  const [activeMode, setActiveMode] = useState(0);
  const current = capabilities[activeMode];
  const CurrentIcon = current.icon;

  return (
    <section id="work-with-me" className="pb-20 sm:pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0A1128] text-white border border-[#1E2B4D] p-6 sm:p-9 md:p-12 shadow-[0_20px_60px_rgba(10,17,40,0.14)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: 3-Person Proprietorship & DevNex Inquiry CTA */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904] mb-4">
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>Proprietorship · 3-Person Team</span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight leading-[1.1] mb-4">
                At DevNex, we build{' '}
                <span className="text-[#C8F904]">anything from websites to AI.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed mb-6">
                I work under a lean 3-person proprietorship—covering engineering, operations, and
                growth—without bloated agency layers. Whether you need website development,
                e-commerce, full-stack platforms, or AI systems, reach out through our website for
                inquiries and full details.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://devnextechnolgy.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#C8F904] hover:bg-[#b8e600] text-[#0A1128] font-mono text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>devnextechnolgy.com</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <span className="font-mono text-[11px] text-white/65">
                  Visit for inquiries &amp; details
                </span>
              </div>
            </div>

            {/* Right: Interactive Capability Selector */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                {capabilities.map((mode, idx) => {
                  const Icon = mode.icon;
                  const isSelected = activeMode === idx;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveMode(idx)}
                      className={`px-3.5 sm:px-3 py-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between sm:block ${
                        isSelected
                          ? 'bg-[#1428A0] border-[#C8F904]/70 text-white'
                          : 'bg-white/[0.04] border-white/10 text-white/75 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:justify-between sm:gap-1 sm:mb-1 min-w-0">
                        <span
                          className={`font-mono text-[10px] shrink-0 ${
                            isSelected ? 'text-[#C8F904]' : 'text-white/50'
                          }`}
                        >
                          {mode.code}
                        </span>
                        <span className="font-display font-bold text-xs sm:hidden truncate">
                          {mode.title}
                        </span>
                        <Icon
                          className={`hidden sm:block w-3.5 h-3.5 shrink-0 ${
                            isSelected ? 'text-[#C8F904]' : 'text-white/60'
                          }`}
                        />
                      </div>
                      <Icon
                        className={`sm:hidden w-4 h-4 shrink-0 ${
                          isSelected ? 'text-[#C8F904]' : 'text-white/60'
                        }`}
                      />
                      <div className="hidden sm:block font-display font-bold text-sm truncate">
                        {mode.shortLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#1428A0] border border-white/15 flex items-center justify-center shrink-0">
                        <CurrentIcon className="w-4 h-4 text-[#C8F904]" />
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {current.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
                      {current.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                      {current.tags.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-full bg-[#0A1128] border border-white/15 font-mono text-[10px] text-[#C8F904]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
