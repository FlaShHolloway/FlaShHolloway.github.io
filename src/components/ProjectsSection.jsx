import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock, Plus, Minus, Shuffle, X } from 'lucide-react';
import { projects } from '../data';

const FEATURED_NAMES = new Set([
  'StockDash',
  'SQLPilot',
  'Basalt',
  'Comfy Architect',
  'WatchList',
  'University Management System',
]);

function getCategory(project) {
  const tags = (project.tags || []).join(' ').toLowerCase();
  if (
    tags.includes('ai') ||
    tags.includes('nlp') ||
    tags.includes('deep learning') ||
    tags.includes('rag')
  ) {
    return 'AI & Agents';
  }
  if (
    tags.includes('self-hosted') ||
    tags.includes('security') ||
    tags.includes('daemon') ||
    tags.includes('android')
  ) {
    return 'Self-Hosted';
  }
  return 'Enterprise & Web';
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeTag, setActiveTag] = useState(null);
  const [expandedProject, setExpandedProject] = useState(null);
  const [spotlightProject, setSpotlightProject] = useState(null);
  const shuffleBagRef = useRef([]);

  const featuredProjects = useMemo(
    () => projects.filter((p) => FEATURED_NAMES.has(p.name)),
    []
  );

  const archiveProjects = useMemo(() => {
    if (activeTag) {
      return projects.filter((p) => (p.tags || []).includes(activeTag));
    }
    if (activeFilter === 'All') {
      return projects.filter((p) => !FEATURED_NAMES.has(p.name));
    }
    return projects.filter((p) => getCategory(p) === activeFilter);
  }, [activeFilter, activeTag]);

  const filters = ['All', 'AI & Agents', 'Self-Hosted', 'Enterprise & Web'];

  const handleTagClick = (tag) => {
    setActiveTag((prev) => (prev === tag ? null : tag));
    setExpandedProject(null);
    const el = document.getElementById('archive-directory');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleShuffle = () => {
    if (shuffleBagRef.current.length === 0) {
      const freshBag = [...projects];
      for (let i = freshBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [freshBag[i], freshBag[j]] = [freshBag[j], freshBag[i]];
      }
      if (
        freshBag.length > 1 &&
        freshBag[freshBag.length - 1].name === spotlightProject?.name
      ) {
        [freshBag[0], freshBag[freshBag.length - 1]] = [
          freshBag[freshBag.length - 1],
          freshBag[0],
        ];
      }
      shuffleBagRef.current = freshBag;
    }

    const nextProj = shuffleBagRef.current.pop();
    if (nextProj) {
      setSpotlightProject(nextProj);
      setActiveTag(null);
      setActiveFilter('All');
      if (!FEATURED_NAMES.has(nextProj.name)) {
        setExpandedProject(nextProj.name);
      } else {
        setExpandedProject(null);
      }
    }
  };

  return (
    <section id="projects" className="pb-20 sm:pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="inline-block font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#1428A0] bg-[#E4EBF5] px-3 py-1 rounded-full mb-3">
              01 · Selected Works
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#0A1128]">
              Featured Systems
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#465675] max-w-sm">
              Click any tag to filter the archive, or roll a random build.
            </p>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DCE3F0] hover:border-[#1428A0] hover:bg-[#1428A0] hover:text-white text-[#0A1128] font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{spotlightProject ? 'Roll Again' : 'Surprise Me'}</span>
            </button>
          </div>
        </div>

        {/* Instant Random Build Spotlight */}
        <AnimatePresence mode="wait">
          {spotlightProject && (
            <motion.div
              key={spotlightProject.name}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mb-8 rounded-3xl bg-[#1428A0] text-white p-5 sm:p-7 border border-[#1428A0] shadow-[0_14px_36px_rgba(20,40,160,0.18)]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
                  Spotlight
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  {spotlightProject.link && (
                    <a
                      href={spotlightProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-[10px] font-semibold uppercase whitespace-nowrap"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSpotlightProject(null)}
                    aria-label="Close spotlight"
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                {spotlightProject.name}
              </h3>
              <div className="font-mono text-[11px] text-[#C8F904]/90 mb-2.5">
                {spotlightProject.tech}
              </div>
              <p className="text-sm text-[#D7E1F5] leading-relaxed max-w-3xl">
                {spotlightProject.desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2-Column Flagship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="group bg-white rounded-3xl border border-[#DCE3F0] hover:border-[#1428A0] p-5 sm:p-7 md:p-8 flex flex-col justify-between transition-all duration-200 shadow-[0_4px_20px_rgba(10,17,40,0.03)] hover:shadow-[0_16px_40px_rgba(20,40,160,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F2F5FA] text-[#1428A0]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C8F904] hover:bg-[#b8e600] text-[#0A1128] font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F5FA] text-[#5A6B8C] font-mono text-[10px] uppercase tracking-wider">
                      <Lock className="w-3 h-3" />
                      <span>Private Repo</span>
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A1128] group-hover:text-[#1428A0] transition-colors mb-2.5 sm:mb-3">
                  {project.name}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#465675] leading-relaxed mb-5 sm:mb-6">
                  {project.desc}
                </p>
              </div>

              <div className="pt-4 sm:pt-5 border-t border-[#EDF1F7] space-y-3">
                <div className="font-mono text-[11px] sm:text-xs text-[#1428A0] font-medium leading-relaxed">
                  {project.tech}
                </div>
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => {
                      const isTagActive = activeTag === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagClick(tag)}
                          className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] transition-colors cursor-pointer ${
                            isTagActive
                              ? 'bg-[#1428A0] text-white'
                              : 'bg-[#F2F5FA] text-[#465675] hover:bg-[#C8F904] hover:text-[#0A1128]'
                          }`}
                        >
                          #{tag}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Complete Directory */}
        <div
          id="archive-directory"
          className="bg-white rounded-3xl border border-[#DCE3F0] p-5 sm:p-7 md:p-8 shadow-[0_4px_20px_rgba(10,17,40,0.03)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#EDF1F7]">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A1128]">
                {activeTag
                  ? `Tagged #${activeTag} (${archiveProjects.length})`
                  : activeFilter === 'All'
                  ? `More from the Archive (${archiveProjects.length})`
                  : `${activeFilter} (${archiveProjects.length})`}
              </h3>
              {activeTag && (
                <button
                  type="button"
                  onClick={() => setActiveTag(null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-[10px] font-semibold uppercase cursor-pointer"
                >
                  <span>Clear</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {filters.map((filter) => {
                const isActive = !activeTag && activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => {
                      setActiveTag(null);
                      setActiveFilter(filter);
                      setExpandedProject(null);
                    }}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1428A0] text-white font-semibold'
                        : 'bg-[#F2F5FA] text-[#465675] hover:bg-[#E4EBF5] hover:text-[#0A1128]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {archiveProjects.map((project) => {
              const isOpen = expandedProject === project.name;
              return (
                <div
                  key={project.name}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#1428A0] bg-[#F7FAFF]'
                      : 'border-[#E6ECF5] bg-[#FAFBFD] hover:border-[#B8C7E0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedProject(isOpen ? null : project.name)
                    }
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-[#0A1128] mb-1">
                        {project.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#5A6B8C] line-clamp-1">
                        {project.tech}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-0.5">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-2.5 py-0.5 rounded-full bg-[#C8F904] text-[#0A1128] font-mono text-[10px] font-semibold"
                        >
                          Live ↗
                        </a>
                      ) : (
                        <span className="font-mono text-[10px] text-[#7888A6]">
                          Private
                        </span>
                      )}
                      <span className="w-6 h-6 rounded-full bg-white border border-[#DCE3F0] flex items-center justify-center text-[#1428A0]">
                        {isOpen ? (
                          <Minus className="w-3 h-3" />
                        ) : (
                          <Plus className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[#E6ECF5] space-y-3">
                          <div className="font-mono text-[11px] text-[#1428A0]">
                            {project.tech}
                          </div>
                          <p className="text-sm text-[#465675] leading-relaxed">
                            {project.desc}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              {(project.tags || []).map((tag) => (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={() => handleTagClick(tag)}
                                  className="px-2 py-0.5 rounded-full bg-white border border-[#DCE3F0] hover:bg-[#C8F904] font-mono text-[10px] text-[#465675] hover:text-[#0A1128] cursor-pointer transition-colors"
                                >
                                  #{tag}
                                </button>
                              ))}
                            </div>
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#1428A0] hover:underline"
                              >
                                <span>Visit Site</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
