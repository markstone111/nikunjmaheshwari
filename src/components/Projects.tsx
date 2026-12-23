import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData, Project } from '../data/projects';

const FEATURED_IDS = ['kasunwai', 'civic-resolve', 'pomniter', 'satya'];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative flex flex-col justify-between bg-white dark:bg-tars-dark border-3 border-black rounded-none shadow-brutal hover:shadow-brutal-lg transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
    >
      <div>
        {/* Thumbnail Preview */}
        <div className={`relative h-44 border-b-3 border-black overflow-hidden ${project.backgroundColor}`}>
          <img
            src={project.imageUrl}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-contain bg-white dark:bg-tars-board p-2 group-hover:scale-[1.03] transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-black text-brutal-green border border-black font-mono text-[10px] font-black uppercase">
            0{index + 1} // FEATURED
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-black uppercase tracking-tight text-black dark:text-white mb-2">
            {project.name}
          </h3>
          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4 font-medium line-clamp-3">
            {project.description}
          </p>

          {/* 1-Line Impact Metric */}
          {project.architecture?.impact && (
            <div className="flex items-start gap-2 p-2.5 bg-black text-brutal-green border-2 border-black font-mono font-bold text-xs mb-4 shadow-brutal-sm">
              <Zap size={13} className="shrink-0 text-brutal-yellow mt-0.5" />
              <span className="leading-snug">{project.architecture.impact}</span>
            </div>
          )}

          {/* Compact Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs bg-brutal-yellow font-bold font-mono text-black border border-black shadow-brutal-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-black/10 dark:border-white/10">
        <div className="flex gap-4">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-black dark:text-white hover:text-brutal-green transition-colors font-bold"
            >
              <Github size={17} />
              <span>Code</span>
            </a>
          )}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-black dark:text-white hover:text-brutal-green transition-colors font-bold"
            >
              <ExternalLink size={17} />
              <span>Live</span>
            </a>
          )}
        </div>
        <Link
          to="/projects"
          className="font-mono text-xs font-black uppercase text-black dark:text-brutal-yellow hover:underline"
        >
          Architecture →
        </Link>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const featuredProjects = FEATURED_IDS.map((id) =>
    projectsData.find((p) => p.id === id)
  ).filter((p): p is Project => Boolean(p));

  return (
    <section id="projects" className="py-20 bg-brutal-bg dark:bg-tars-board font-sans border-t-4 border-black">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-14">
            <span className="inline-block px-3.5 py-1 mb-3 bg-brutal-blue text-black border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm">
              FLAGSHIP BUILDS // 04 OF {String(projectsData.length).padStart(2, '0')} SYSTEMS
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white uppercase tracking-tighter drop-shadow-[3px_3px_0_rgba(74,222,128,1)]">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="flex justify-center mt-14 pb-4">
            <Link
              to="/projects"
              className="group brutal-btn bg-black text-white dark:bg-brutal-yellow dark:text-black px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl border-4 border-black font-black uppercase tracking-widest shadow-brutal hover:translate-y-1 hover:shadow-brutal-sm transition-all rounded-none inline-flex items-center gap-3"
            >
              <span>View All Projects ({projectsData.length})</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
