import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { projectsData, Project } from '../data/projects';
import {
  ExternalLink,
  Github,
  Cpu,
  ChevronDown,
  ArrowRight,
  GitBranch,
  Zap,
  Bot,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  // Show architecture expanded by default on the top 2 flagship systems for instant recruiter visibility
  const [showArchitecture, setShowArchitecture] = useState(index < 2);

  // Parallax fade-in effect based on scroll position
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['0 1', '1.2 1'],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="relative flex flex-col gap-8 mb-28 w-full"
    >
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 w-full">
        {/* LEFT: Image Container with 3D Hover Offset */}
        <div
          className={`w-full lg:w-1/2 relative group ${project.liveLink ? 'cursor-pointer' : ''}`}
          onClick={() => project.liveLink && window.open(project.liveLink, '_blank')}
        >
          {/* Background brutalist shadow block */}
          <div
            className={`absolute inset-0 ${project.backgroundColor} border-4 border-black rounded-lg shadow-brutal translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4`}
          />

          {/* Foreground Image */}
          <div className="relative border-4 border-black rounded-none shadow-brutal overflow-hidden bg-white z-10 transition-transform duration-300 ease-out group-hover:translate-x-[-8px] group-hover:translate-y-[-8px]">
            <img
              src={project.imageUrl}
              alt={project.name}
              className="w-full h-[300px] sm:h-[400px] object-contain bg-white dark:bg-tars-board group-hover:scale-[1.02] transition-transform duration-500"
            />
            {project.liveLink && (
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <span className="text-white font-black text-2xl tracking-widest border-2 border-white px-6 py-2 uppercase bg-black/40">
                  View Live
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Text Content */}
        <div className="w-full lg:w-1/2 space-y-5 lg:space-y-6 flex flex-col justify-center">
          {/* Index Number + Architecture Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-brutal-green text-xl font-bold font-mono tracking-tighter">
              {formattedIndex} //
            </span>
            {project.architecture && (
              <span className="px-2.5 py-0.5 border-2 border-black bg-black text-brutal-green font-mono font-bold text-xs uppercase shadow-brutal-sm inline-flex items-center gap-1.5">
                <Cpu size={12} />
                System Spec Ready
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-black dark:text-white leading-[1.05]">
            {project.name}
          </h2>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1 bg-brutal-yellow text-black border-2 border-black font-bold text-xs sm:text-sm shadow-brutal-sm rounded-none whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
            {project.description}
          </p>

          {/* Bullet Points */}
          <ul className="space-y-2">
            {project.bulletPoints.map((point, i) => (
              <li
                key={i}
                className="flex items-start text-sm sm:text-base text-gray-700 dark:text-gray-300"
              >
                <span className="text-brutal-green font-black mr-2">›</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Action Buttons + Architecture Toggle */}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-brutal-green text-black border-2 border-black font-bold text-sm sm:text-base shadow-brutal hover:translate-y-[2px] hover:shadow-brutal-sm transition-all rounded-none"
              >
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-black border-2 border-black font-bold text-sm sm:text-base shadow-brutal hover:translate-y-[2px] transition-all rounded-none hover:bg-gray-100"
              >
                <Github size={18} /> Source Code
              </a>
            )}
            {project.architecture && (
              <button
                type="button"
                onClick={() => setShowArchitecture((prev) => !prev)}
                className={`flex items-center gap-2 px-5 py-2.5 border-2 border-black font-mono font-black text-xs sm:text-sm uppercase tracking-wider shadow-brutal hover:translate-y-[2px] hover:shadow-brutal-sm transition-all rounded-none cursor-pointer ${
                  showArchitecture
                    ? 'bg-black text-brutal-green dark:bg-brutal-blue dark:text-black'
                    : 'bg-brutal-pink text-black'
                }`}
              >
                <GitBranch size={16} />
                <span>{showArchitecture ? 'Hide Architecture' : 'How It Works'}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${showArchitecture ? 'rotate-180' : ''}`}
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* EXPANDABLE SYSTEM ARCHITECTURE & DATA-FLOW PANEL */}
      {project.architecture && (
        <AnimatePresence initial={false}>
          {showArchitecture && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="border-4 border-black bg-white dark:bg-tars-dark p-6 sm:p-8 shadow-brutal-lg space-y-6">
                {/* Architecture Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 bg-brutal-green border-2 border-black text-black">
                      <Cpu size={16} />
                    </span>
                    <h3 className="font-mono font-black text-sm sm:text-base uppercase tracking-wider text-black dark:text-white">
                      System Architecture // {project.name}
                    </h3>
                  </div>

                  <Link
                    to="/tars"
                    state={{
                      query: `Analyze the system architecture and engineering trade-offs of ${project.name}.`,
                      mode: 'CASE',
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black text-brutal-green dark:bg-brutal-green dark:text-black border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                  >
                    <Bot size={14} />
                    Inspect in C.A.S.E
                  </Link>
                </div>

                {/* Architecture Summary */}
                <p className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 leading-relaxed">
                  {project.architecture.summary}
                </p>

                {/* Visual Data-Flow Pipeline Diagram */}
                <div>
                  <div className="font-mono text-[11px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">
                    EXECUTION PIPELINE
                  </div>
                  <div className="flex flex-col md:flex-row md:items-stretch gap-2.5">
                    {project.architecture.pipeline.map((step, stepIdx) => (
                      <div key={step} className="flex flex-col md:flex-row items-center gap-2.5 flex-1">
                        <div className="w-full h-full border-3 border-black bg-brutal-bg dark:bg-tars-gray p-3.5 shadow-brutal-sm flex flex-col justify-between">
                          <span className="font-mono text-[10px] font-black text-gray-500 dark:text-brutal-green uppercase mb-1">
                            STAGE 0{stepIdx + 1}
                          </span>
                          <span className="font-mono font-bold text-xs sm:text-sm text-black dark:text-white leading-snug">
                            {step}
                          </span>
                        </div>
                        {stepIdx < project.architecture!.pipeline.length - 1 && (
                          <ArrowRight
                            size={18}
                            className="text-black dark:text-brutal-green shrink-0 rotate-90 md:rotate-0 stroke-[3]"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trade-off + Impact Row */}
                <div className="grid md:grid-cols-2 gap-4 pt-1">
                  <div className="border-3 border-black bg-brutal-yellow text-black p-4 shadow-brutal-sm">
                    <div className="font-mono font-black text-xs uppercase tracking-wider mb-1">
                      ENGINEERING TRADE-OFF
                    </div>
                    <p className="text-xs sm:text-sm font-bold leading-relaxed">
                      {project.architecture.tradeoff}
                    </p>
                  </div>

                  {project.architecture.impact && (
                    <div className="border-3 border-black bg-black text-brutal-green p-4 shadow-brutal-sm flex flex-col justify-center">
                      <div className="font-mono font-black text-xs uppercase tracking-wider text-brutal-yellow mb-1 inline-flex items-center gap-1.5">
                        <Zap size={13} />
                        VALIDATION &amp; IMPACT
                      </div>
                      <p className="font-mono text-xs sm:text-sm font-bold leading-relaxed">
                        {project.architecture.impact}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
};

export default function ProjectsPage() {
  const [onlyWithArchitecture, setOnlyWithArchitecture] = useState(false);

  const visibleProjects = onlyWithArchitecture
    ? projectsData.filter((p) => Boolean(p.architecture))
    : projectsData;

  const archCount = projectsData.filter((p) => Boolean(p.architecture)).length;

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-20 pt-32 px-6 md:px-12 lg:px-24 font-sans overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-1 border-2 border-black bg-brutal-blue text-black font-bold shadow-brutal-sm text-lg sm:text-xl mb-4">
            FEATURED SHIPPED CODE
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-6xl md:text-8xl font-black text-black dark:text-white uppercase tracking-tighter leading-[0.9] drop-shadow-[4px_4px_0_rgba(0,0,0,1)] dark:drop-shadow-[4px_4px_0_rgba(74,222,128,1)]">
                ARCHIVE
              </h1>
              <p className="mt-4 text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300 max-w-2xl border-l-4 border-brutal-green pl-4">
                Production AI systems, mobile ecosystems, and web tools—expand any architecture panel to inspect data flow and engineering trade-offs.
              </p>
            </div>

            {/* Filter Toggle */}
            <div className="flex border-3 border-black bg-white dark:bg-tars-dark p-1 shadow-brutal-sm self-start md:self-end">
              <button
                type="button"
                onClick={() => setOnlyWithArchitecture(false)}
                className={`px-3.5 py-1.5 font-mono font-bold text-xs uppercase transition-colors cursor-pointer ${
                  !onlyWithArchitecture
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                All ({projectsData.length})
              </button>
              <button
                type="button"
                onClick={() => setOnlyWithArchitecture(true)}
                className={`px-3.5 py-1.5 font-mono font-bold text-xs uppercase transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  onlyWithArchitecture
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                <Cpu size={13} />
                Architecture Specs ({archCount})
              </button>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col">
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
