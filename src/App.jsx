import React, { useRef, useState } from 'react';
import { projects, experience, education, research, skills } from './data';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Reusable animation component for buttery-smooth reveals
const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const headerY = useTransform(scrollYProgress, [0, 0.05], [0, -100]);
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <div className="font-sans min-h-screen relative text-text-main" ref={containerRef}>
      
      {/* Abstract Animated Mesh Gradient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white">
        {/* Warm stone blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] bg-stone-200/60 blur-[80px] md:blur-[100px] animate-blob mix-blend-multiply" />
        
        {/* Cool slate blob */}
        <div className="absolute bottom-[-15%] right-[-10%] w-[90vw] h-[90vw] md:w-[70vw] md:h-[70vw] bg-slate-200/60 blur-[90px] md:blur-[120px] animate-blob-reverse mix-blend-multiply" />
        
        {/* Neutral zinc blob */}
        <div className="absolute top-[20%] left-[40%] w-[70vw] h-[70vw] md:w-[50vw] md:h-[50vw] bg-zinc-200/50 blur-[70px] md:blur-[90px] animate-blob-slow mix-blend-multiply" />
        
        {/* Light gray accent blob */}
        <div className="absolute bottom-[20%] left-[-5%] w-[60vw] h-[60vw] md:w-[45vw] md:h-[45vw] bg-gray-200/60 blur-[80px] md:blur-[100px] animate-blob mix-blend-multiply" />
      </div>

      {/* Texture & Grid */}
      <div className="bg-pattern"></div>
      <div className="bg-noise"></div>

      {/* Elegant Header */}
      <motion.nav 
        style={{ y: headerY }}
        className="fixed top-0 left-0 w-full z-40 px-5 md:px-12 py-6 md:py-8 pointer-events-none flex justify-center"
      >
        <div className="max-w-[1400px] mx-auto w-full flex justify-between items-start">
          <div className="flex flex-col">
            <span className="font-display italic text-2xl leading-none text-text-main">Bhumit Jograna</span>
            <span className="text-[10px] uppercase tracking-[0.2em] mt-1.5 md:mt-2 text-text-muted">Full-Stack & AI Engineer</span>
          </div>
          
          <div className="flex gap-6 md:gap-8 text-[10px] md:text-[11px] uppercase tracking-[0.15em] pointer-events-auto font-medium text-text-muted">
            <a href="#index" className="hover:text-accent transition-colors hidden md:block">Index</a>
            <a href="#about" className="hover:text-accent transition-colors hidden md:block">Expertise</a>
            <a href="#background" className="hover:text-accent transition-colors hidden md:block">Background</a>
            <a href="mailto:jograna.bhumit@gmail.com" className="hover:text-accent transition-colors text-text-main">Contact</a>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10">
        
        {/* Editorial Hero */}
        <section className="px-5 md:px-12 pt-32 md:pt-48 pb-16 md:pb-32 flex flex-col justify-center min-h-[90vh] md:min-h-0">
          <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 items-end">
            
            <div className="xl:col-span-9 min-w-0">
              <h1 className="font-display text-[clamp(3.5rem,14vw,9.5rem)] leading-[0.9] md:leading-[0.85] tracking-tight text-text-main overflow-hidden pb-4 md:pb-8">
                <motion.div
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  Crafting <span className="italic text-stroke pr-2">intelligent</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  systems &
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="italic pr-4">infrastructure.</span>
                </motion.div>
              </h1>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="xl:col-span-3 pb-2 xl:pb-6 flex flex-col justify-end"
            >
              <div className="bg-white/40 backdrop-blur-xl p-5 md:p-8 rounded-2xl md:rounded-3xl border border-white/60 shadow-sm max-w-sm">
                <p className="font-serif text-[16px] md:text-[17px] text-text-muted leading-[1.6]">
                  I build systems that work reliably in production—from agentic AI pipelines and self-hosted infrastructure to enterprise-grade platforms.
                </p>
                <div className="mt-5 md:mt-6 flex items-center gap-3 text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-text-main font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                  <span>Open to new projects</span>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Impact Stats - INVERTED TO BLACK with Staggered Reveal */}
        <section className="w-full bg-black text-white px-5 md:px-12 py-16 md:py-32 overflow-hidden relative z-10">
          <div className="max-w-[1400px] mx-auto w-full">
            {/* Changed from grid-cols-1 to grid-cols-2 on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 md:gap-16">
              <FadeIn delay={0.1}>
                <div className="flex flex-col">
                  <span className="font-display italic text-6xl md:text-7xl lg:text-8xl mb-2 md:mb-4 text-white">3+</span>
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-white/50">Years in Production</span>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="flex flex-col">
                  <span className="font-display italic text-6xl md:text-7xl lg:text-8xl mb-2 md:mb-4 text-white">20+</span>
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-white/50">Projects Built</span>
                </div>
              </FadeIn>
              {/* Added col-span-2 on mobile to center/balance the last item */}
              <FadeIn delay={0.3} className="col-span-2 md:col-span-1">
                <div className="flex flex-col">
                  <span className="font-display italic text-6xl md:text-7xl lg:text-8xl mb-2 md:mb-4 text-white">2</span>
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-white/50">Int'l Publications</span>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* The Archive / Index (Projects) */}
        <section id="index" className="w-full bg-white/50 backdrop-blur-3xl border-y thin-border flex flex-col relative z-10">
          <div className="w-full border-b thin-border sticky top-0 z-30 bg-white/70 backdrop-blur-md px-5 md:px-12 py-5 md:py-6 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
            <div className="max-w-[1400px] mx-auto w-full flex justify-between items-center">
              <h2 className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-semibold text-text-main">01 / The Archive</h2>
              <span className="font-display italic text-lg md:text-xl text-text-muted">Selected Works</span>
            </div>
          </div>

          <div className="flex flex-col w-full">
            {(showAllProjects ? projects : projects.slice(0, 8)).map((project, idx) => (
              <ProjectRow key={idx} project={project} idx={idx} />
            ))}
          </div>
          
          <div className="w-full bg-transparent border-t thin-border px-5 md:px-12 py-10 md:py-16 flex justify-center">
            <div className="max-w-[1400px] mx-auto w-full flex justify-center">
              <button 
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] border-b border-black/20 pb-1 hover:text-accent hover:border-accent transition-colors cursor-pointer font-semibold text-text-main"
              >
                {showAllProjects ? "Collapse Index" : "View Complete Index (20 Projects)"}
              </button>
            </div>
          </div>
        </section>

        {/* Expertise / About - PINNED SCROLL */}
        <section id="about" className="px-5 md:px-12 py-16 md:py-32">
          <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
            
            {/* PINNED LEFT COLUMN */}
            <div className="lg:col-span-4 flex flex-col lg:sticky lg:top-32 lg:h-[calc(100vh-8rem)]">
              <FadeIn>
                <h2 className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-semibold text-text-main mb-6 lg:mb-12 flex items-center gap-4">
                  02 / Expertise
                  <div className="h-[1px] flex-1 bg-black/10"></div>
                </h2>
                
                <div className="hidden lg:block pr-8 xl:pr-12 mt-4">
                  <h3 className="font-display italic text-4xl text-text-main mb-6 text-balance">Bridging AI & Infrastructure</h3>
                  <div className="bg-white/40 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/60 shadow-sm mb-8">
                    <p className="font-serif text-[17px] text-text-muted leading-[1.6]">
                      I build tools that solve actual problems without unnecessary complexity. Whether it's giving LLMs secure database access or architecting an ERP for thousands of daily users, I focus on systems that are resilient, scalable, and genuinely useful.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* SCROLLING RIGHT COLUMN */}
            <div className="lg:col-span-8 lg:pt-16 min-w-0">
              <FadeIn delay={0.1}>
                <h3 className="font-display text-[2.5rem] leading-[1.1] md:text-5xl md:leading-tight mb-6 md:mb-8 max-w-3xl text-text-main text-balance">
                  I think in systems and I ship in <span className="italic text-accent">production.</span>
                </h3>
              </FadeIn>
              
              <div className="space-y-5 md:space-y-6 font-serif text-[17px] md:text-[20px] text-text-main leading-[1.6] md:leading-[1.7] mb-12 md:mb-16 max-w-2xl opacity-90">
                <FadeIn delay={0.2}>
                  <p>
                    With a strong foundation in full-stack web development, AI/ML engineering, and infrastructure management, I focus on building tools that solve real problems without unnecessary complexity. During my tenure at Gyanmanjari Innovative University, I architected a university-wide ERP serving 4,000+ daily users, led blockchain research presented at Harvard, and deployed custom AI systems across the institution—all while managing the production infrastructure that powered them.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <p>
                    My recent work is heavily focused on AI tooling: libraries that give LLMs structured, safe access to databases (SQLPilot), knowledge base systems that eliminate hallucinations (Basalt), and agentic workflow builders for ComfyUI (Comfy Architect). I build these tools to solve my own bottlenecks, driven by the belief that software architectures can always be optimized.
                  </p>
                </FadeIn>
                <FadeIn delay={0.4}>
                  <p>
                    Beyond AI, I maintain a robust portfolio of self-hosted infrastructure—including a media streaming platform featuring automated torrenting and real-time transcoding, a unified backup system with Google Drive synchronization, and a security daemon actively monitoring production logs.
                  </p>
                </FadeIn>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white/40 backdrop-blur-xl p-6 md:p-12 rounded-2xl md:rounded-3xl border border-white/60 shadow-sm">
                <div className="min-w-0">
                   <FadeIn delay={0.1}>
                     <h4 className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-text-main font-semibold mb-5 md:mb-6 border-b thin-border pb-4">Core Technologies</h4>
                   </FadeIn>
                   <div className="space-y-5 md:space-y-6">
                     {skills.map((skillGroup, idx) => (
                       <FadeIn key={idx} delay={0.1 * (idx % 4)}>
                         <div className="pb-4 border-b border-dashed thin-border last:border-0 break-inside-avoid">
                            <div className="text-[12px] md:text-[13px] font-semibold text-text-main mb-1 md:mb-2">{skillGroup.category}</div>
                            <div className="text-[13px] text-text-muted leading-relaxed">{skillGroup.items.join(', ')}</div>
                         </div>
                       </FadeIn>
                     ))}
                   </div>
                </div>
                
                <div className="min-w-0">
                   <FadeIn delay={0.2}>
                     <h4 className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-text-main font-semibold mb-5 md:mb-6 border-b thin-border pb-4">Career Journey</h4>
                   </FadeIn>
                   <div className="space-y-10 md:space-y-12">
                     {experience.map((exp, idx) => (
                       <FadeIn key={idx} delay={0.3}>
                         <div className="font-serif text-[19px] md:text-[22px] font-medium mb-2 md:mb-3 leading-snug text-text-main text-balance">{exp.role}</div>
                         
                         <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-1.5 xl:gap-2 text-[9px] md:text-[11px] uppercase tracking-[0.1em] text-text-muted mb-5">
                           <span className="font-semibold text-text-main leading-snug">{exp.company}</span>
                           <span className="shrink-0 block">{exp.date}</span>
                         </div>
                         
                         <ul className="space-y-3 font-serif text-[15px] text-text-muted leading-[1.6]">
                           {exp.points.map((point, i) => (
                             <li key={i} className="flex items-start gap-3 relative before:content-[''] before:block before:w-[4px] before:h-[4px] before:bg-accent before:rounded-full before:mt-[9px] before:flex-shrink-0">
                               {point}
                             </li>
                           ))}
                         </ul>
                       </FadeIn>
                     ))}
                   </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Academic & Research - PINNED SCROLL */}
        <section id="background" className="px-5 md:px-12 py-16 md:py-32 border-t thin-border">
          <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
            
            {/* PINNED LEFT COLUMN */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 lg:h-[calc(100vh-8rem)]">
               <FadeIn>
                 <h2 className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-semibold text-text-main mb-6 lg:mb-12 flex items-center gap-4">
                  03 / Background
                  <div className="h-[1px] flex-1 bg-black/10"></div>
                 </h2>
                 
                 <div className="hidden lg:block pr-8 xl:pr-12 mt-4">
                  <h3 className="font-display italic text-4xl text-text-main mb-6">Academic Rigor</h3>
                  <div className="bg-white/40 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/60 shadow-sm mb-8">
                    <p className="font-serif text-[17px] text-text-muted leading-[1.6]">
                      My formal education in Computer Engineering provided the theoretical groundwork, while my research into distributed ledgers and energy-efficient algorithms allowed me to push the boundaries of current technologies.
                    </p>
                  </div>
                </div>
               </FadeIn>
            </div>

            {/* SCROLLING RIGHT COLUMN */}
            <div className="lg:col-span-8 lg:pt-16 min-w-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12">
                
                <div className="min-w-0">
                   <FadeIn>
                     <h4 className="font-display italic text-3xl md:text-4xl mb-6 lg:mb-10 text-text-main">Education</h4>
                   </FadeIn>
                   <div className="space-y-6 md:space-y-8">
                     {education.map((edu, idx) => (
                       <FadeIn key={idx} delay={0.1 * idx}>
                         <div className="border-b thin-border pb-5 md:pb-6 last:border-0 hover:pl-2 md:hover:pl-4 transition-all duration-300">
                            <div className="font-semibold text-[14px] md:text-[15px] text-text-main mb-1.5 md:mb-2 text-balance">{edu.degree}</div>
                            <div className="text-[13px] md:text-[14px] text-text-muted mb-2.5 md:mb-3">{edu.school}</div>
                            <div className="text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-accent opacity-90">{edu.meta}</div>
                         </div>
                       </FadeIn>
                     ))}
                   </div>
                </div>
                
                <div className="min-w-0">
                   <FadeIn>
                     <h4 className="font-display italic text-3xl md:text-4xl mb-6 lg:mb-10 text-text-main">Publications</h4>
                   </FadeIn>
                   <div className="space-y-6 md:space-y-8">
                     {research.map((res, idx) => (
                       <FadeIn key={idx} delay={0.1 * idx}>
                         <div className="border-b thin-border pb-5 md:pb-6 last:border-0 group hover:pl-2 md:hover:pl-4 transition-all duration-300">
                            <div className="font-semibold text-[14px] md:text-[15px] text-text-main mb-2 md:mb-3 leading-snug text-balance">
                              {res.link ? (
                                <a href={res.link} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors inline-flex items-start gap-2">
                                  <span>{res.title}</span> <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] mt-1 shrink-0">↗</span>
                                </a>
                              ) : res.title}
                            </div>
                            <div className="text-[12px] md:text-[13px] text-text-muted mb-3">{res.venue}</div>
                            <p className="font-serif text-[15px] md:text-[16px] text-text-muted leading-[1.6] mb-4">{res.desc}</p>
                            {res.status && (
                              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.1em] border border-black/10 px-2 py-1 text-text-main bg-black/5 rounded-sm">
                                {res.status}
                              </span>
                            )}
                         </div>
                       </FadeIn>
                     ))}
                   </div>
                </div>
                
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer - COMPACT AND STRUCTURED */}
      <footer className="w-full bg-black text-white px-5 md:px-12 pt-16 md:pt-20 pb-8 relative z-10">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          
          {/* Main Call to Action - Expanded to 7 columns so it doesn't wrap */}
          <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
            <FadeIn>
              <h2 className="font-display italic text-[clamp(4rem,7.5vw,7.5rem)] whitespace-nowrap leading-[0.9] lg:leading-none mb-6 text-white">Get in touch.</h2>
              <a href="mailto:jograna.bhumit@gmail.com" className="inline-block text-[11px] md:text-[14px] uppercase tracking-[0.15em] border-b border-white/30 pb-1 hover:border-white transition-colors break-all md:break-normal text-white/90 hover:text-white">
                jograna.bhumit@gmail.com
              </a>
            </FadeIn>
          </div>
          
          {/* Socials */}
          <div className="lg:col-span-2 lg:pb-1 mt-10 lg:mt-0">
             <FadeIn delay={0.1}>
               <h3 className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-white/40 mb-4">Social</h3>
               <ul className="space-y-3 text-[12px] md:text-[13px]">
                 <li><a href="https://github.com/FlaShHolloway" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors flex items-center justify-between group lg:justify-start lg:gap-2">GitHub <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span></a></li>
                 <li><a href="https://linkedin.com/in/jograna-bhumit" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors flex items-center justify-between group lg:justify-start lg:gap-2">LinkedIn <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span></a></li>
               </ul>
             </FadeIn>
          </div>

          {/* Location */}
          <div className="lg:col-span-3 lg:pb-1 mt-6 lg:mt-0">
             <FadeIn delay={0.2}>
               <h3 className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-white/40 mb-4">Location</h3>
               <p className="text-[12px] md:text-[13px] leading-relaxed text-white/70">
                 Working remotely. <br/>
                 Available worldwide.
               </p>
             </FadeIn>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="max-w-[1400px] mx-auto w-full mt-16 md:mt-20 pt-6 md:pt-8 border-t border-white/10">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-white/40">
              <span>© {new Date().getFullYear()} Bhumit Jograna. All Rights Reserved.</span>
              <span>Crafted with precision</span>
           </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponent: Accordion/Row Style Project Display
function ProjectRow({ project, idx }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) setIsOpen(false);
  };

  const handleClick = () => {
    if (window.innerWidth < 1024) setIsOpen(!isOpen);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.6, delay: (idx % 8) * 0.05 }}
      className={`border-b thin-border relative group transition-colors duration-500 cursor-pointer ${
        isOpen 
          ? 'bg-black text-white' 
          : 'bg-transparent hover:bg-white/80 hover:backdrop-blur-xl text-text-main'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div className="px-5 md:px-12 w-full">
        <div className="max-w-[1400px] mx-auto w-full py-6 md:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6 relative z-10">
          
          {/* Number & Title */}
          <div className="flex items-center gap-4 md:gap-16 lg:w-1/3 min-w-0">
            <span className="font-mono text-[10px] md:text-xs opacity-60 group-hover:opacity-100 transition-opacity duration-300 shrink-0">
              {(idx + 1).toString().padStart(2, '0')}
            </span>
            <h3 className="font-display text-3xl md:text-5xl leading-none lg:group-hover:italic transition-all duration-300 transform lg:group-hover:translate-x-4 break-words min-w-0">
              {project.name}
            </h3>
          </div>
          
          {/* Tech Stack (Desktop) */}
          <div className="hidden lg:flex lg:w-1/3 text-[11px] uppercase tracking-[0.1em] opacity-70 flex-wrap gap-x-4 gap-y-2">
            {project.tech.split(' • ').map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>

          {/* Link / Action & Mobile Details */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 lg:w-1/3 lg:justify-end text-[10px] md:text-[11px] uppercase tracking-[0.1em]">
            
            {/* Mobile Project Info Wrapper */}
            <div className="lg:hidden flex flex-col gap-2.5 mt-2 mb-1">
              <span className="opacity-70 leading-relaxed font-semibold">
                Tech: <span className="font-normal opacity-90">{project.tech}</span>
              </span>
              
              {/* Premium Pill Tags on Mobile */}
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 border border-current rounded-full text-[8.5px] opacity-70 bg-black/5">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Explicit Mobile Expand Button */}
            <div className="lg:hidden mt-3 flex items-center gap-2 text-[9px] border border-current opacity-70 rounded-full px-4 py-2 self-start transition-colors group-hover:bg-white group-hover:text-black">
              <span>{isOpen ? 'Close Details' : 'View Details'}</span>
              <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
              </motion.div>
            </div>

            {/* Desktop Hover State Text */}
            <div className="hidden lg:flex items-center gap-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300 shrink-0">
               {project.link ? 'View Live' : 'Private'}
               <div className="w-8 h-[1px] bg-current opacity-40 transition-colors duration-500 group-hover:w-12 group-hover:opacity-100"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/20"
          >
            <div className="px-5 md:px-12 w-full">
              <div className="max-w-[1400px] mx-auto w-full py-6 md:py-12 flex flex-col lg:flex-row gap-6 lg:gap-16 items-start lg:items-center">
                <p className="font-serif text-[15px] md:text-[19px] leading-[1.6] md:leading-[1.6] max-w-3xl opacity-80">
                  {project.desc}
                </p>
                
                <div className="lg:ml-auto flex gap-4 shrink-0 text-white mt-2 lg:mt-0">
                  {project.link ? (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      onClick={(e) => e.stopPropagation()} 
                      className="inline-flex items-center justify-center px-6 py-2.5 md:py-3 rounded-full border border-white/30 hover:bg-white hover:text-black transition-all duration-300 text-[9px] md:text-[10px] uppercase tracking-[0.1em] whitespace-nowrap font-sans font-medium"
                    >
                      Visit Site
                    </a>
                  ) : (
                    <div className="inline-flex items-center justify-center px-6 py-2.5 md:py-3 rounded-full border border-white/20 opacity-60 text-[9px] md:text-[10px] uppercase tracking-[0.1em] whitespace-nowrap font-sans">
                      Private Repo
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default App;