import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Film, Image as ImageIcon, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Project } from '../data/projects';

const LOOP_STEP_MS = 3000; // 4 stages × 3s = 12s seamless system loop

interface ProjectDemoLoopProps {
  project: Project;
  isFlagship: boolean;
}

export default function ProjectDemoLoop({ project, isFlagship }: ProjectDemoLoopProps) {
  const hasRealVideo = Boolean(project.demoVideoUrl);
  const canShowFlowLoop = Boolean(isFlagship && project.architecture?.pipeline?.length);
  const pipeline = project.architecture?.pipeline ?? [];
  const totalDurationSec = pipeline.length * (LOOP_STEP_MS / 1000);

  const [mode, setMode] = useState<'VIDEO' | 'LOOP' | 'STATIC'>(
    hasRealVideo ? 'VIDEO' : canShowFlowLoop ? 'LOOP' : 'STATIC'
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStage, setActiveStage] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-advance the 12s architectural flow loop
  useEffect(() => {
    if (mode !== 'LOOP' || !isPlaying || pipeline.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % pipeline.length);
    }, LOOP_STEP_MS);
    return () => window.clearInterval(timer);
  }, [mode, isPlaying, pipeline.length]);

  const toggleVideoPlayback = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const progressPct =
    pipeline.length > 0 ? ((activeStage + 1) / pipeline.length) * 100 : 0;

  return (
    <div className="relative z-10">
      {/* Preview Wrapper with exact-height brutalist offset backing */}
      <div className="relative">
        <div
          className={`absolute inset-0 ${project.backgroundColor} border-4 border-black rounded-lg shadow-brutal translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4 pointer-events-none`}
        />

        {/* Preview Surface */}
        <div
          className={`relative z-10 border-4 border-black rounded-none shadow-brutal overflow-hidden bg-white dark:bg-tars-board transition-transform duration-300 ease-out group-hover:translate-x-[-6px] group-hover:translate-y-[-6px] ${
            project.liveLink && mode === 'STATIC' ? 'cursor-pointer' : ''
          }`}
        onClick={() => {
          if (mode === 'STATIC' && project.liveLink) {
            window.open(project.liveLink, '_blank');
          }
        }}
      >
        {mode === 'VIDEO' && project.demoVideoUrl ? (
          <div className="relative h-[300px] sm:h-[400px] bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src={project.demoVideoUrl}
              poster={project.demoPosterUrl || project.imageUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/90 text-brutal-green border-2 border-brutal-green font-mono text-[10px] font-black uppercase inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brutal-green animate-pulse" />
              DEMO LOOP // MP4
            </span>
            <button
              type="button"
              onClick={toggleVideoPlayback}
              className="absolute bottom-3 right-3 p-2 bg-brutal-yellow text-black border-2 border-black shadow-brutal-sm hover:bg-white transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause demo video' : 'Play demo video'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
          </div>
        ) : mode === 'LOOP' && pipeline.length > 0 ? (
          /* Interactive 12-Second Architectural System Flow Simulator */
          <div className="relative h-[300px] sm:h-[400px] bg-[#0e1116] text-white p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
            {/* Subtle background grid */}
            <div
              className="absolute inset-0 opacity-[0.09] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #4ade80 1px, transparent 1px), linear-gradient(to bottom, #4ade80 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            {/* Top Chrome Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b-2 border-white/15 pb-3">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-brutal-green">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? 'bg-brutal-green animate-pulse' : 'bg-brutal-yellow'
                  }`}
                />
                <span>SYSTEM FLOW SIM // {totalDurationSec}s LOOP</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlaying((prev) => !prev);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-brutal-green hover:text-black border border-white/30 font-mono text-[10px] font-black uppercase transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
              >
                {isPlaying ? <Pause size={11} /> : <Play size={11} />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>

            {/* Active Stage Spotlight */}
            <div className="relative z-10 flex-1 flex flex-col justify-center py-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.id}-stage-${activeStage}`}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="border-3 border-brutal-green bg-black/80 p-4 sm:p-5 shadow-[4px_4px_0_rgba(74,222,128,0.45)]"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-black uppercase tracking-widest text-brutal-yellow mb-2">
                    <span>
                      STAGE 0{activeStage + 1} / 0{pipeline.length}
                    </span>
                    <span className="text-brutal-green inline-flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      {activeStage === pipeline.length - 1 ? 'OUTPUT READY' : 'PROCESSING'}
                    </span>
                  </div>
                  <div className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white leading-tight mb-2">
                    {pipeline[activeStage]}
                  </div>
                  <p className="font-mono text-[11px] sm:text-xs text-gray-300 leading-relaxed line-clamp-2">
                    {activeStage === 0
                      ? project.description
                      : activeStage === pipeline.length - 1
                        ? project.architecture?.impact || project.architecture?.summary
                        : project.architecture?.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Clickable Mini Node Track */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mt-4">
                {pipeline.map((step, idx) => {
                  const isActive = idx === activeStage;
                  const isDone = idx < activeStage;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStage(idx);
                      }}
                      title={`Jump to stage 0${idx + 1}: ${step}`}
                      className={`p-2 border-2 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-brutal-green text-black border-brutal-green -translate-y-0.5'
                          : isDone
                            ? 'bg-green-950/70 text-brutal-green border-brutal-green/60'
                            : 'bg-white/5 text-gray-400 border-white/20 hover:border-white/50'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[9px] font-black">
                        <span>0{idx + 1}</span>
                        {idx < pipeline.length - 1 && <ArrowRight size={9} />}
                      </div>
                      <div className="font-mono text-[9px] font-bold truncate mt-0.5">
                        {step.split(' ')[0]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="relative z-10 space-y-1.5">
              <div className="w-full h-1.5 bg-white/15 overflow-hidden">
                <motion.div
                  key={`${project.id}-bar-${activeStage}-${isPlaying}`}
                  initial={{ width: `${((activeStage) / pipeline.length) * 100}%` }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: isPlaying ? LOOP_STEP_MS / 1000 : 0.2, ease: 'linear' }}
                  className="h-full bg-brutal-green"
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[9px] uppercase text-gray-400">
                <span>Architecture flow preview</span>
                <span>Drop MP4 in public/assets/demos/{project.id}.mp4 to replace</span>
              </div>
            </div>
          </div>
        ) : (
          /* Static Thumbnail Snapshot */
          <div className="relative">
            <img
              src={project.imageUrl}
              alt={project.name}
              loading="lazy"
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
        )}
        </div>
      </div>

      {/* Mode Switcher Bar (Only on Flagship Cards or cards with real MP4 demo) */}
      {(hasRealVideo || canShowFlowLoop) && (
        <div className="mt-3 flex items-center justify-end gap-2">
          {hasRealVideo && (
            <button
              type="button"
              onClick={() => setMode('VIDEO')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-black font-mono text-[11px] font-black uppercase shadow-brutal-sm transition-colors cursor-pointer ${
                mode === 'VIDEO'
                  ? 'bg-black text-brutal-green'
                  : 'bg-white dark:bg-tars-dark text-black dark:text-white hover:bg-brutal-yellow hover:text-black'
              }`}
            >
              <Film size={12} />
              Demo Clip
            </button>
          )}
          {canShowFlowLoop && (
            <button
              type="button"
              onClick={() => setMode('LOOP')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-black font-mono text-[11px] font-black uppercase shadow-brutal-sm transition-colors cursor-pointer ${
                mode === 'LOOP'
                  ? 'bg-black text-brutal-green'
                  : 'bg-white dark:bg-tars-dark text-black dark:text-white hover:bg-brutal-yellow hover:text-black'
              }`}
            >
              <Film size={12} />
              {totalDurationSec}s Flow Loop
            </button>
          )}
          <button
            type="button"
            onClick={() => setMode('STATIC')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 border-2 border-black font-mono text-[11px] font-black uppercase shadow-brutal-sm transition-colors cursor-pointer ${
              mode === 'STATIC'
                ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                : 'bg-white dark:bg-tars-dark text-black dark:text-white hover:bg-brutal-yellow hover:text-black'
            }`}
          >
            <ImageIcon size={12} />
            Snapshot
          </button>
        </div>
      )}
    </div>
  );
}
