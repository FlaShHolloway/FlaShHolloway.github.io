import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, GraduationCap, BookOpen, Briefcase, Copy, Check } from 'lucide-react';
import { experience, education, research } from '../data';

const impactBadges = [
  { metric: '4,000+ Users', tag: 'ERP Architecture' },
  { metric: '2 Publications', tag: 'Int’l Research' },
  { metric: '70% Efficiency', tag: 'Automation & IoT' },
  { metric: 'AWS · CI/CD', tag: 'Cloud & Security' },
  { metric: 'Custom AI', tag: 'LLM & Vision' },
];

const eduDetails = [
  {
    cgpa: 8.34,
    pct: 83.4,
    focus: 'Systems Architecture, AI/ML & Distributed Ledgers',
  },
  {
    cgpa: 8.75,
    pct: 87.5,
    focus: 'Core Computer Science, Databases & Networking',
  },
];

const pubHighlights = [
  { metric: '60% Less Power', tag: 'Lightweight Consensus' },
  { metric: 'Ethereum + IPFS', tag: 'Tamper-Proof Legal Storage' },
];

export default function BackgroundSection() {
  const [activePoint, setActivePoint] = useState(0);
  const [activeTab, setActiveTab] = useState('education'); // 'education' | 'research'
  const [activeEdu, setActiveEdu] = useState(0);
  const [activePub, setActivePub] = useState(0);
  const [copiedPub, setCopiedPub] = useState(null);

  const exp = experience[0];

  const handleCopyCitation = (e, title, venue, idx) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${title} — ${venue}`);
    setCopiedPub(idx);
    setTimeout(() => setCopiedPub(null), 1800);
  };

  return (
    <section id="background" className="py-20 sm:py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="inline-block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#1428A0] bg-[#E4EBF5] px-3 py-1 rounded-full mb-3">
              03 · Background
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#0A1128]">
              Experience &amp; Academia
            </h2>
          </div>

          <p className="text-sm text-[#465675] max-w-sm">
            Click any milestone below to inspect the impact metric behind it.
          </p>
        </div>

        {/* Experience Card */}
        {exp && (
          <div className="bg-white rounded-3xl border border-[#DCE3F0] p-5 sm:p-8 md:p-10 mb-6 sm:mb-8 shadow-[0_8px_30px_rgba(10,17,40,0.04)]">
            <div className="pb-5 mb-6 border-b border-[#EDF1F7]">
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#1428A0]">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span>{exp.date}</span>
                </div>

                <span className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-[10px] sm:text-xs font-semibold shrink-0">
                  2+ Years · Full-Time Lead
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-[#0A1128] leading-snug">
                {exp.role}
              </h3>
              <p className="text-sm sm:text-base text-[#465675] mt-1">
                {exp.company}
              </p>
            </div>

            {/* Mobile & Tablet Compact Milestone Selector (keeps Impact Spotlight in view) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4 lg:hidden">
              {exp.points.map((_, idx) => {
                const isSelected = activePoint === idx;
                const badge = impactBadges[idx] || {
                  metric: `0${idx + 1}`,
                  tag: 'Impact',
                };
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePoint(idx)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1428A0] border-[#1428A0] text-white'
                        : 'bg-[#F2F5FA] border-[#E4EBF5] text-[#0A1128]'
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isSelected ? 'text-[#C8F904]' : 'text-[#1428A0]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {badge.metric}
                    </div>
                    <div className="font-display font-bold text-xs truncate mt-0.5">
                      {badge.tag}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
              {/* Desktop Interactive Milestone List */}
              <div className="hidden lg:block lg:col-span-8 space-y-2.5">
                {exp.points.map((point, idx) => {
                  const isSelected = activePoint === idx;
                  const badge = impactBadges[idx] || {
                    metric: `0${idx + 1}`,
                    tag: 'Impact',
                  };
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePoint(idx)}
                      onMouseEnter={() => setActivePoint(idx)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start gap-3 sm:gap-4 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F7FAFF] border-[#1428A0] shadow-[0_6px_20px_rgba(20,40,160,0.06)]'
                          : 'bg-[#FAFBFD] border-[#EDF1F7] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'bg-[#1428A0] text-[#C8F904]'
                            : 'bg-[#E4EBF5] text-[#1428A0]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#1428A0] font-semibold">
                            {badge.tag}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#C8F904]/60 text-[#0A1128]">
                            {badge.metric}
                          </span>
                        </div>
                        <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                          {point}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Impact Spotlight */}
              <div className="lg:col-span-4 rounded-2xl bg-[#0A1128] text-white p-5 sm:p-6 lg:sticky lg:top-24">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#C8F904]">
                    Impact Spotlight
                  </span>
                  <Sparkles className="w-4 h-4 text-[#C8F904]" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePoint}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#C8F904] mb-1">
                      {impactBadges[activePoint]?.metric}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/70 mb-4">
                      {impactBadges[activePoint]?.tag}
                    </div>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {exp.points[activePoint]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {/* Mobile/Tablet Switcher for Education vs Publications */}
        <div className="grid grid-cols-2 gap-2 mb-4 lg:hidden">
          {[
            { id: 'education', label: `Education (${education.length})` },
            { id: 'research', label: `Publications (${research.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 rounded-2xl font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1428A0] text-white font-semibold shadow-[0_6px_18px_rgba(20,40,160,0.2)]'
                  : 'bg-white border border-[#DCE3F0] text-[#465675]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Education & Publications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Education */}
          <div
            className={`bg-white rounded-3xl border border-[#DCE3F0] p-5 sm:p-8 shadow-[0_8px_30px_rgba(10,17,40,0.03)] ${
              activeTab === 'research' ? 'hidden lg:block' : ''
            }`}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EDF1F7]">
              <h3 className="font-display font-bold text-xl text-[#0A1128] flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#1428A0]" />
                <span>Education</span>
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1428A0]">
                GTU
              </span>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => {
                const isSelected = activeEdu === idx;
                const detail = eduDetails[idx] || { cgpa: 8.5, pct: 85, focus: 'Engineering' };
                return (
                  <button
                    key={edu.degree}
                    type="button"
                    onClick={() => setActiveEdu(idx)}
                    onMouseEnter={() => setActiveEdu(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F7FAFF] border-[#1428A0] shadow-[0_8px_24px_rgba(20,40,160,0.08)]'
                        : 'bg-[#F2F5FA] border-[#E4EBF5] hover:border-[#1428A0]/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[11px] text-[#1428A0] font-semibold">
                        {edu.meta}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold transition-colors ${
                          isSelected
                            ? 'bg-[#C8F904] text-[#0A1128]'
                            : 'bg-white text-[#465675] border border-[#DCE3F0]'
                        }`}
                      >
                        {detail.cgpa} / 10
                      </span>
                    </div>
                    <div className="font-display font-bold text-base sm:text-lg text-[#0A1128]">
                      {edu.degree}
                    </div>
                    <div className="text-sm text-[#465675] mt-1">{edu.school}</div>

                    {/* Animated CGPA Meter & Focus */}
                    <div className="mt-3.5 pt-3 border-t border-[#DCE3F0]/80">
                      <div className="h-1.5 w-full rounded-full bg-[#DCE3F0] overflow-hidden mb-2">
                        <motion.div
                          initial={false}
                          animate={{ width: `${detail.pct}%` }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className={`h-full rounded-full ${
                            isSelected ? 'bg-[#1428A0]' : 'bg-[#7A90B8]'
                          }`}
                        />
                      </div>
                      <div className="font-mono text-[10px] text-[#5A6B8C]">
                        Focus: <span className="text-[#0A1128] font-medium">{detail.focus}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Publications */}
          <div
            className={`bg-white rounded-3xl border border-[#DCE3F0] p-5 sm:p-8 shadow-[0_8px_30px_rgba(10,17,40,0.03)] ${
              activeTab === 'education' ? 'hidden lg:block' : ''
            }`}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EDF1F7]">
              <h3 className="font-display font-bold text-xl text-[#0A1128] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#1428A0]" />
                <span>Publications</span>
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1428A0]">
                2023 — 2024
              </span>
            </div>

            <div className="space-y-4">
              {research.map((pub, idx) => {
                const isSelected = activePub === idx;
                const highlight = pubHighlights[idx] || { metric: 'Published', tag: 'Research' };
                const isCopied = copiedPub === idx;
                return (
                  <div
                    key={pub.title}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActivePub(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePub(idx);
                      }
                    }}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F7FAFF] border-[#1428A0] shadow-[0_8px_24px_rgba(20,40,160,0.08)]'
                        : 'bg-[#F2F5FA] border-[#E4EBF5] hover:border-[#1428A0]/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] font-semibold text-[#1428A0]">
                        {pub.venue}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                          isSelected
                            ? 'bg-[#C8F904] text-[#0A1128]'
                            : 'bg-white text-[#465675] border border-[#DCE3F0]'
                        }`}
                      >
                        {highlight.metric}
                      </span>
                    </div>
                    <div className="font-display font-bold text-base sm:text-lg text-[#0A1128] leading-snug mb-2">
                      {pub.title}
                    </div>
                    <p className="text-sm text-[#465675] leading-relaxed">
                      {pub.desc}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-[#DCE3F0]/80 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#1428A0]">
                        {highlight.tag}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleCopyCitation(e, pub.title, pub.venue, idx)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-[#1428A0] hover:text-white border border-[#DCE3F0] font-mono text-[10px] text-[#0A1128] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#1428A0]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Citation</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
