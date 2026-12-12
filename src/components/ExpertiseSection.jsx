import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  Smartphone,
  Workflow,
  LayoutGrid,
  Layers,
  Server,
  Cpu,
  HardDrive,
  ArrowUpRight,
} from 'lucide-react';
import { skills } from '../data';

const engineeringPillars = [
  {
    id: 'enterprise',
    code: '01',
    shortTitle: 'Scale',
    title: 'Enterprise & Production Scale',
    headline: '4,000+ daily users on university-wide ERP & AWS infrastructure.',
    icon: Server,
    summary:
      'With a strong foundation in full-stack web development, AI/ML engineering, and infrastructure management, I focus on building tools that solve real problems without unnecessary complexity. During my tenure at Gyanmanjari Innovative University, I architected a university-wide ERP serving 4,000+ daily users, led blockchain research presented at Harvard, and deployed custom AI systems across the institution—all while managing the production infrastructure that powered them.',
    systems: [
      { label: 'University ERP · 4,000+ Users', href: '#projects' },
      { label: 'Harvard Research', href: '#background' },
      { label: 'AWS & CI/CD', href: '#background' },
    ],
  },
  {
    id: 'ai',
    code: '02',
    shortTitle: 'AI Tools',
    title: 'Agentic AI & LLM Tooling',
    headline: 'Safe database access, grounded RAG, and autonomous workflow builders.',
    icon: Cpu,
    summary:
      'My recent work is heavily focused on AI tooling: libraries that give LLMs structured, safe access to databases (SQLPilot), knowledge base systems that eliminate hallucinations (Basalt), and agentic workflow builders for ComfyUI (Comfy Architect). I build these tools to solve my own bottlenecks, driven by the belief that software architectures can always be optimized.',
    systems: [
      { label: 'SQLPilot', href: '#projects' },
      { label: 'Basalt', href: '#projects' },
      { label: 'Comfy Architect', href: '#projects' },
    ],
  },
  {
    id: 'selfhosted',
    code: '03',
    shortTitle: 'Infra',
    title: 'Self-Hosted Infrastructure',
    headline: 'Real-time transcoding, automated backups, and active security daemons.',
    icon: HardDrive,
    summary:
      'Beyond AI, I maintain a robust portfolio of self-hosted infrastructure—including a media streaming platform featuring automated torrenting and real-time transcoding, a unified backup system with Google Drive synchronization, and a security daemon actively monitoring production logs.',
    systems: [
      { label: 'WatchList Streaming', href: '#projects' },
      { label: 'Google Drive Sync', href: '#projects' },
      { label: 'Log Security Daemon', href: '#projects' },
    ],
  },
];

const domainMeta = {
  'Languages & Frameworks': {
    icon: Code2,
    subtitle: 'Full-stack web, APIs, scripting & backend runtimes',
  },
  'Cloud & DevOps': {
    icon: Cloud,
    subtitle: 'Multi-cloud infrastructure, containers & CI/CD automation',
  },
  'AI / ML': {
    icon: BrainCircuit,
    subtitle: 'Agentic pipelines, LLM tooling, inference & fine-tuning',
  },
  'Databases & Security': {
    icon: ShieldCheck,
    subtitle: 'Relational, vector & object stores with system hardening',
  },
  'Mobile & Self-Hosted': {
    icon: Smartphone,
    subtitle: 'Cross-platform apps, media transcoding & self-hosted services',
  },
  'Automation & Other': {
    icon: Workflow,
    subtitle: 'Browser automation, bots, IoT hardware & decentralized protocols',
  },
};

export default function ExpertiseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewAll, setViewAll] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [readAllNarrative, setReadAllNarrative] = useState(false);

  const activeGroup = skills[activeIndex];
  const ActiveIcon = domainMeta[activeGroup.category]?.icon || Code2;
  const totalTools = skills.reduce((sum, g) => sum + g.items.length, 0);
  const currentPillar = engineeringPillars[activePillar];
  const PillarIcon = currentPillar.icon;

  const marqueeItems = skills.flatMap((g) => g.items.slice(0, 4));

  return (
    <section
      id="expertise"
      className="py-20 sm:py-24 md:py-32 bg-[#0A1128] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Interactive Narrative Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-12 sm:pb-16 mb-12 sm:mb-16 border-b border-white/10 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904] bg-white/10 px-3 py-1 rounded-full mb-4">
              02 · Expertise
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.06] mb-5 sm:mb-6">
              I think in systems and I ship in{' '}
              <span className="text-[#C8F904]">production.</span>
            </h2>

            {/* Mobile & Tablet Compact 3-Tab Pillar Selector */}
            <div className="grid grid-cols-3 gap-2 lg:hidden">
              {engineeringPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = !readAllNarrative && activePillar === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => {
                      setReadAllNarrative(false);
                      setActivePillar(idx);
                    }}
                    className={`px-2.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1428A0] border-[#C8F904]/70 text-white'
                        : 'bg-white/[0.04] border-white/10 text-white/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? 'text-[#C8F904]' : 'text-white/50'
                        }`}
                      >
                        {pillar.code}
                      </span>
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#C8F904]' : 'text-white/60'
                        }`}
                      />
                    </div>
                    <div className="font-display font-bold text-xs truncate">
                      {pillar.shortTitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop Interactive Pillar Selector */}
            <div className="hidden lg:block space-y-2.5">
              {engineeringPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = !readAllNarrative && activePillar === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => {
                      setReadAllNarrative(false);
                      setActivePillar(idx);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1428A0] border-[#C8F904]/60 shadow-[0_10px_28px_rgba(20,40,160,0.35)]'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#C8F904] text-[#0A1128]'
                            : 'bg-white/10 text-[#C8F904]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-base text-white truncate">
                          {pillar.title}
                        </div>
                        <div className="font-mono text-[10px] text-white/60 truncate">
                          {pillar.code} · Click to inspect
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs shrink-0 transition-transform ${
                        isSelected ? 'text-[#C8F904] translate-x-0.5' : 'text-white/40'
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive System Blueprint Panel */}
          <div className="lg:col-span-7 rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-8">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C8F904] shrink-0" />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904] truncate">
                  {readAllNarrative ? (
                    'Full Narrative'
                  ) : (
                    <>
                      <span className="sm:hidden">
                        Pillar {currentPillar.code} · {currentPillar.shortTitle}
                      </span>
                      <span className="hidden sm:inline">
                        Pillar {currentPillar.code} · Bridging AI &amp; Infrastructure
                      </span>
                    </>
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setReadAllNarrative((prev) => !prev)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 font-mono text-[10px] uppercase tracking-wider text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {readAllNarrative ? 'Interactive' : 'Read All 3'}
              </button>
            </div>

            {readAllNarrative ? (
              <div className="space-y-5 text-sm sm:text-base text-[#CBD5E1] leading-[1.75]">
                {engineeringPillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <div className="font-mono text-[11px] text-[#C8F904] uppercase tracking-wider mb-1.5">
                      {pillar.code} · {pillar.title}
                    </div>
                    <p>{pillar.summary}</p>
                  </div>
                ))}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1428A0] border border-white/15 flex items-center justify-center shrink-0">
                      <PillarIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8F904]" />
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-2xl text-white leading-snug">
                      {currentPillar.headline}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base md:text-[17px] text-[#CBD5E1] leading-[1.75] mb-6">
                    {currentPillar.summary}
                  </p>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/55 mr-1">
                      Related Systems:
                    </span>
                    {currentPillar.systems.map((sys) => (
                      <a
                        key={sys.label}
                        href={sys.href}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-[#C8F904] hover:text-[#0A1128] font-mono text-[11px] text-white transition-colors"
                      >
                        <span>{sys.label}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Core Technologies Header + View Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904] mb-2">
              {skills.length} Domains · {totalTools} Technologies
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
              Core Technologies
            </h3>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#111C44] border border-white/10 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewAll(false)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                !viewAll
                  ? 'bg-[#C8F904] text-[#0A1128] font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive</span>
            </button>
            <button
              type="button"
              onClick={() => setViewAll(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                viewAll
                  ? 'bg-[#C8F904] text-[#0A1128] font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Domains</span>
            </button>
          </div>
        </div>

        {/* Interactive Split Deck OR All Domains Matrix */}
        {!viewAll ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Mobile & Tablet Compact Domain Selector Grid */}
            <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 gap-2">
              {skills.map((group, idx) => {
                const isActive = idx === activeIndex;
                const Icon = domainMeta[group.category]?.icon || Code2;
                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left px-3 py-2.5 rounded-xl border transition-all flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#1428A0] border-[#C8F904] text-white'
                        : 'bg-[#111C44]/80 border-white/10 text-white/75'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-[#C8F904]' : 'text-white/60'
                      }`}
                    />
                    <span className="font-mono text-[11px] leading-tight truncate">
                      {group.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Vertical Domain Selector Tabs */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-2.5">
              {skills.map((group, idx) => {
                const isActive = idx === activeIndex;
                const Icon = domainMeta[group.category]?.icon || Code2;
                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-[#1428A0] border-[#C8F904] shadow-[0_10px_30px_rgba(20,40,160,0.45)]'
                        : 'bg-[#111C44]/70 border-white/10 hover:border-white/25 hover:bg-[#111C44]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#C8F904] text-[#0A1128]'
                            : 'bg-[#0A1128] text-[#C8F904] border border-white/10'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm sm:text-base text-white truncate">
                          {group.category}
                        </div>
                        <div className="font-mono text-[10px] text-white/60 truncate">
                          {domainMeta[group.category]?.subtitle}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs px-2.5 py-1 rounded-full shrink-0 ${
                        isActive
                          ? 'bg-[#0A1128] text-[#C8F904] font-semibold'
                          : 'bg-white/5 text-white/60'
                      }`}
                    >
                      {group.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Domain Spotlight */}
            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.category}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="w-full rounded-3xl bg-[#111C44] border border-white/15 p-5 sm:p-7 md:p-9 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 mb-5 sm:pb-6 sm:mb-7 border-b border-white/10">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#C8F904] text-[#0A1128] flex items-center justify-center shrink-0">
                          <ActiveIcon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#C8F904]">
                            Domain {String(activeIndex + 1).padStart(2, '0')} /{' '}
                            {String(skills.length).padStart(2, '0')}
                          </div>
                          <h4 className="font-display font-bold text-lg sm:text-2xl text-white truncate">
                            {activeGroup.category}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#CBD5E1] mb-5 sm:mb-6">
                      {domainMeta[activeGroup.category]?.subtitle}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                      {activeGroup.items.map((item, i) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.18, delay: i * 0.02 }}
                          className="group rounded-xl bg-[#0A1128] border border-white/10 hover:border-[#C8F904] px-3.5 py-2.5 sm:py-3 flex items-center gap-2.5 transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8F904] shrink-0 group-hover:scale-125 transition-transform" />
                          <span className="font-mono text-xs text-white/90 group-hover:text-white leading-snug">
                            {item}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[10px] sm:text-[11px] text-white/60">
                    <span className="hidden sm:inline">Hover or select a domain to inspect</span>
                    <span className="sm:hidden">Tap above to switch</span>
                    <span className="text-[#C8F904] whitespace-nowrap shrink-0">
                      {activeGroup.items.length} tools in stack
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((group, idx) => {
              const Icon = domainMeta[group.category]?.icon || Code2;
              return (
                <div
                  key={group.category}
                  className="rounded-2xl bg-[#111C44] border border-white/10 hover:border-[#C8F904]/60 transition-colors p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#C8F904]" />
                      <h4 className="font-display font-bold text-base text-white">
                        {group.category}
                      </h4>
                    </div>
                    <span className="font-mono text-xs text-[#C8F904]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-[#0A1128] border border-white/10 font-mono text-[11px] text-[#DCE6F7]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Kinetic Stack Ticker */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/10 overflow-hidden relative">
          <div className="animate-tech-marquee gap-6 items-center">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-white/55 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8F904]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
