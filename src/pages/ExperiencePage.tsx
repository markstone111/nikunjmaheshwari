import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  Zap,
  LayoutGrid,
  GitCommitHorizontal,
  Sparkles,
  Bot,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { experiencesData, ExperienceItem } from '../data/experience';

type CategoryFilter = 'ALL' | 'CURRENT' | 'INTERNSHIPS' | 'LEADERSHIP' | 'TECHNICAL';
type ViewMode = 'TIMELINE' | 'BENTO';

const FILTERS: Array<{ id: CategoryFilter; label: string; activeClass: string }> = [
  { id: 'ALL', label: 'All Roles', activeClass: 'bg-black text-white dark:bg-brutal-green dark:text-black' },
  { id: 'CURRENT', label: 'Current', activeClass: 'bg-brutal-green text-black' },
  { id: 'INTERNSHIPS', label: 'Internships', activeClass: 'bg-brutal-yellow text-black' },
  { id: 'LEADERSHIP', label: 'Leadership', activeClass: 'bg-brutal-pink text-black' },
  { id: 'TECHNICAL', label: 'Technical Teams', activeClass: 'bg-brutal-blue text-black' },
];

const BADGE_STYLES: Record<ExperienceItem['badgeColor'], string> = {
  green: 'bg-brutal-green text-black',
  yellow: 'bg-brutal-yellow text-black',
  pink: 'bg-brutal-pink text-black',
  blue: 'bg-brutal-blue text-black',
  purple: 'bg-brutal-purple text-black',
};

function matchesCategory(item: ExperienceItem, category: CategoryFilter): boolean {
  if (category === 'ALL') return true;
  if (category === 'CURRENT') return item.badge === 'CURRENT ROLE';
  if (category === 'INTERNSHIPS') return item.badge === 'INTERNSHIP';
  if (category === 'LEADERSHIP') return item.badge === 'LEADERSHIP';
  if (category === 'TECHNICAL') return item.badge === 'TECHNICAL TEAM';
  return true;
}

interface RoleCardProps {
  item: ExperienceItem;
  index: number;
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
  compact?: boolean;
}

function RoleCard({ item, index, selectedTech, onSelectTech, compact = false }: RoleCardProps) {
  const badgeClass = BADGE_STYLES[item.badgeColor] || 'bg-brutal-green text-black';
  const indexTag = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative border-4 border-black bg-white dark:bg-tars-dark shadow-brutal hover:shadow-brutal-lg hover:-translate-y-1 hover:-translate-x-0.5 transition-all duration-200 p-5 sm:p-7 flex flex-col justify-between"
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-3 border-black pb-4 mb-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono font-black text-xs px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black">
                {indexTag} //
              </span>
              <span className={`px-2.5 py-0.5 border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm ${badgeClass}`}>
                {item.badge}
              </span>
              <span className="font-mono text-xs font-bold text-gray-600 dark:text-gray-400 inline-flex items-center gap-1">
                <Calendar size={12} />
                {item.period}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black dark:text-white leading-tight">
              {item.role}
            </h2>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-bold text-gray-700 dark:text-gray-300 mt-1.5">
              <span className="text-black dark:text-brutal-green uppercase inline-flex items-center gap-1.5">
                <Briefcase size={14} className="shrink-0" />
                {item.organization}
              </span>
              <span className="text-gray-400">•</span>
              <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-400 font-medium text-xs sm:text-sm">
                <MapPin size={13} className="shrink-0" />
                {item.location}
              </span>
            </div>
          </div>

          {item.orgUrl && (
            <a
              href={item.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border-2 border-black bg-gray-100 dark:bg-tars-gray text-black dark:text-white hover:bg-brutal-yellow hover:text-black transition-colors shadow-brutal-sm shrink-0"
              title={`Visit ${item.organization}`}
              aria-label={`Visit ${item.organization}`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>

        {/* Responsibilities */}
        <ul className="space-y-2 mb-5">
          {(compact ? item.responsibilities.slice(0, 2) : item.responsibilities).map((resp, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm sm:text-[0.95rem] font-medium text-gray-800 dark:text-gray-200 leading-relaxed"
            >
              <span className="text-black dark:text-brutal-green font-mono font-black text-base shrink-0 select-none">
                ›
              </span>
              <span>{resp}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        {/* Impact Banner */}
        {item.metric && (
          <div className="inline-flex items-center gap-2 p-2.5 bg-black text-brutal-green dark:bg-tars-board dark:text-brutal-green border-2 border-black font-mono font-bold text-xs sm:text-sm mb-4 w-full shadow-brutal-sm">
            <Zap size={14} className="shrink-0 text-brutal-yellow" />
            <span className="tracking-wide">{item.metric}</span>
          </div>
        )}

        {/* Clickable Skill Filter Pills */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-black/10 dark:border-white/10">
          {item.technologies.map((tech) => {
            const isSelected = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onSelectTech(tech)}
                title={isSelected ? `Clear filter: ${tech}` : `Filter roles using ${tech}`}
                className={`px-2.5 py-1 text-xs font-mono font-bold border-2 border-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-black text-brutal-green dark:bg-brutal-green dark:text-black -translate-y-0.5 shadow-brutal-sm'
                    : 'bg-brutal-yellow text-black shadow-brutal-sm hover:-translate-y-0.5 hover:bg-white'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export default function ExperiencePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('TIMELINE');

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 80%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  const filteredExperiences = useMemo(() => {
    return experiencesData.filter((item) => {
      const catOk = matchesCategory(item, activeCategory);
      const techOk = !selectedTech || item.technologies.includes(selectedTech);
      return catOk && techOk;
    });
  }, [activeCategory, selectedTech]);

  const stats = useMemo(() => {
    const internships = experiencesData.filter((e) => e.badge === 'INTERNSHIP').length;
    const leadership = experiencesData.filter(
      (e) => e.badge === 'LEADERSHIP' || e.badge === 'CURRENT ROLE'
    ).length;
    const uniqueOrgs = new Set(experiencesData.map((e) => e.organization)).size;
    return [
      { label: 'TOTAL ROLES', value: String(experiencesData.length).padStart(2, '0'), bg: 'bg-brutal-green' },
      { label: 'INTERNSHIPS', value: String(internships).padStart(2, '0'), bg: 'bg-brutal-yellow' },
      { label: 'LEADERSHIP', value: String(leadership).padStart(2, '0'), bg: 'bg-brutal-pink' },
      { label: 'ORGANIZATIONS', value: String(uniqueOrgs).padStart(2, '0'), bg: 'bg-brutal-blue' },
    ];
  }, []);

  const handleToggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev === tech ? null : tech));
  };

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-28 pt-28 px-5 sm:px-8 md:px-12 lg:px-16 font-sans transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        {/* 1. Editorial Neo-Brutalist Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 border-2 border-black bg-brutal-pink text-black font-mono font-bold shadow-brutal-sm text-xs sm:text-sm uppercase mb-4">
            <Sparkles size={14} />
            CAREER DOSSIER // 2024 – PRESENT
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black dark:text-white uppercase tracking-tighter leading-[0.9] drop-shadow-[4px_4px_0_rgba(0,0,0,1)] dark:drop-shadow-[4px_4px_0_rgba(74,222,128,1)]">
                EXPERIENCE
              </h1>
              <p className="mt-4 text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300 max-w-2xl border-l-4 border-brutal-green pl-4">
                Internships, technical teams, and campus leadership across AI/ML, web &amp; cloud engineering, and developer communities.
              </p>
            </div>

            <Link
              to="/tars"
              state={{ query: 'Break down Nikunj’s internships and leadership experience.' }}
              className="brutal-btn bg-black text-brutal-green dark:bg-brutal-green dark:text-black px-5 py-3 text-sm font-mono font-black uppercase tracking-wider inline-flex items-center gap-2 self-start lg:self-end"
            >
              <Bot size={16} />
              Ask T.A.R.S About My Career
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* 2. Bento Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`border-4 border-black ${stat.bg} text-black p-4 shadow-brutal flex flex-col justify-between`}
            >
              <span className="font-mono font-bold text-[11px] uppercase tracking-widest opacity-80">
                {stat.label}
              </span>
              <span className="text-3xl sm:text-4xl font-black tracking-tighter mt-1">
                {stat.value}
              </span>
            </div>
          ))}
        </motion.div>

        {/* 3. Interactive Filter & View Mode Toolbar */}
        <div className="border-4 border-black bg-white dark:bg-tars-dark p-4 shadow-brutal mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  className={`relative px-3.5 py-1.5 border-2 border-black font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? `${filter.activeClass} shadow-brutal-sm -translate-y-0.5`
                      : 'bg-gray-100 dark:bg-tars-gray text-black dark:text-white hover:bg-gray-200 dark:hover:bg-tars-board'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}

            {selectedTech && (
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-black bg-black text-brutal-yellow font-mono font-bold text-xs uppercase shadow-brutal-sm hover:opacity-90 cursor-pointer"
                title="Clear skill filter"
              >
                <span>SKILL: {selectedTech}</span>
                <X size={13} />
              </button>
            )}
          </div>

          {/* View Switcher: Kinetic Timeline vs Bento Matrix */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="font-mono text-xs font-bold text-gray-500 dark:text-gray-400 mr-1 hidden sm:inline">
              {filteredExperiences.length} SHOWN
            </span>
            <div className="flex border-2 border-black p-0.5 bg-gray-100 dark:bg-tars-board">
              <button
                type="button"
                onClick={() => setViewMode('TIMELINE')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono font-bold text-xs uppercase transition-colors cursor-pointer ${
                  viewMode === 'TIMELINE'
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                <GitCommitHorizontal size={14} />
                Timeline
              </button>
              <button
                type="button"
                onClick={() => setViewMode('BENTO')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono font-bold text-xs uppercase transition-colors cursor-pointer ${
                  viewMode === 'BENTO'
                    ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                    : 'text-black dark:text-gray-300'
                }`}
              >
                <LayoutGrid size={14} />
                Matrix
              </button>
            </div>
          </div>
        </div>

        {/* 4. Main Experience Display */}
        {filteredExperiences.length === 0 ? (
          <div className="border-4 border-black bg-white dark:bg-tars-dark p-12 text-center shadow-brutal">
            <p className="font-mono font-black text-lg uppercase text-black dark:text-white mb-4">
              No roles match that filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('ALL');
                setSelectedTech(null);
              }}
              className="brutal-btn bg-brutal-yellow text-black text-sm uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'TIMELINE' ? (
          /* ── KINETIC ZIG-ZAG TIMELINE WITH SCROLL-LINKED SPINE ── */
          <div ref={timelineRef} className="relative py-4">
            {/* Background Spine Track */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1.5 bg-black/15 dark:bg-white/15" />

            {/* Scroll-Animated Active Progress Spine */}
            <motion.div
              style={{ scaleY: spineScaleY, originY: 0 }}
              className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1.5 bg-brutal-green border-x border-black z-0"
            />

            <AnimatePresence mode="popLayout">
              <div className="space-y-12 relative z-10">
                {filteredExperiences.map((item, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <div
                      key={item.id}
                      className="relative flex flex-col md:flex-row items-stretch md:items-start"
                    >
                      {/* Center / Left Timeline Node */}
                      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-7 w-7 h-7 bg-white dark:bg-tars-dark border-3 border-black shadow-brutal-sm flex items-center justify-center z-20">
                        <span
                          className={`w-2.5 h-2.5 border border-black ${
                            item.badge === 'CURRENT ROLE' ? 'bg-brutal-green animate-ping' : 'bg-brutal-green'
                          }`}
                        />
                        {item.badge === 'CURRENT ROLE' && (
                          <span className="absolute w-2.5 h-2.5 bg-brutal-green border border-black" />
                        )}
                      </div>

                      {/* Desktop Zig-Zag Slot */}
                      <div
                        className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                          isLeft ? 'md:pr-12' : 'md:ml-auto md:pl-12'
                        }`}
                      >
                        <RoleCard
                          item={item}
                          index={index}
                          selectedTech={selectedTech}
                          onSelectTech={handleToggleTech}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>
        ) : (
          /* ── BENTO MATRIX VIEW (2-COLUMN DENSE SCAN) ── */
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid md:grid-cols-2 gap-8">
              {filteredExperiences.map((item, index) => (
                <RoleCard
                  key={item.id}
                  item={item}
                  index={index}
                  selectedTech={selectedTech}
                  onSelectTech={handleToggleTech}
                  compact
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </section>
  );
}
