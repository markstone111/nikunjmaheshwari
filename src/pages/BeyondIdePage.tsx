import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { lifeMomentsData, LifeMoment } from '../data/life';

function MomentTile({
  moment,
  index,
  onOpen,
}: {
  moment: LifeMoment;
  index: number;
  onOpen: (idx: number) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const tilt = index % 2 === 0 ? -0.8 : 0.8;

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: 'easeOut' }}
      whileHover={{ y: -6, rotate: tilt }}
      onClick={() => onOpen(index)}
      className="break-inside-avoid mb-7 group relative cursor-pointer select-none"
    >
      {/* Offset Neo-Brutalist Frame Shadow */}
      <div
        className={`absolute inset-0 border-4 border-black ${moment.accentColor} translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5`}
      />

      {/* Photo Frame */}
      <div className="relative border-4 border-black bg-white dark:bg-tars-dark overflow-hidden z-10">
        {!imgError ? (
          <img
            src={moment.imageUrl}
            alt={moment.caption || `Moment ${index + 1}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className={`w-full aspect-[4/3] ${moment.accentColor} flex flex-col items-center justify-center p-6 text-center`}
          >
            <Camera className="w-10 h-10 text-black/40 mb-2" />
            <span className="font-mono font-bold text-xs uppercase text-black/60">
              Add photo: {moment.imageUrl}
            </span>
          </div>
        )}

        {/* Minimal Frame Index Stamp */}
        <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/85 text-white border border-white/40 font-mono text-[10px] font-bold tracking-widest">
          #{String(index + 1).padStart(2, '0')}
        </span>

        {/* Subtle Hover Caption Pill */}
        {(moment.caption || moment.date) && (
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between gap-2">
            {moment.caption && (
              <span className="font-mono font-bold text-xs text-white tracking-wide">
                {moment.caption}
              </span>
            )}
            {moment.date && (
              <span className="font-mono text-[10px] font-black px-1.5 py-0.5 bg-brutal-yellow text-black border border-black shrink-0">
                {moment.date}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function BeyondIdePage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + lifeMomentsData.length) % lifeMomentsData.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % lifeMomentsData.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeMoment = activeIndex !== null ? lifeMomentsData[activeIndex] : null;

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-28 pt-28 px-5 sm:px-8 md:px-12 lg:px-16 font-sans transition-colors duration-300 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Minimalist Visual Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 border-2 border-black bg-brutal-yellow text-black font-mono font-bold text-xs uppercase shadow-brutal-sm mb-3">
              <Camera size={13} />
              BEYOND_IDE // LIFE ARCHIVE
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.92] text-black dark:text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] dark:drop-shadow-[4px_4px_0_rgba(74,222,128,1)]">
              BEYOND IDE
            </h1>
          </div>

          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400">
            {String(lifeMomentsData.length).padStart(2, '0')} FRAMES // OFF THE KEYBOARD
          </span>
        </motion.div>

        {/* Subtle Ambient Motion Reel */}
        <div className="w-full overflow-hidden border-y-3 border-black bg-white dark:bg-tars-dark py-3 mb-12">
          <motion.div
            className="flex items-center gap-4 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
          >
            {[...lifeMomentsData, ...lifeMomentsData].map((m, idx) => (
              <button
                key={`${m.id}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx % lifeMomentsData.length)}
                className="relative w-24 h-16 border-2 border-black overflow-hidden shrink-0 hover:scale-105 transition-transform cursor-pointer"
                title={m.caption || 'Open moment'}
              >
                <img src={m.imageUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </motion.div>
        </div>

        {/* Pure Image Masonry Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7">
          {lifeMomentsData.map((moment, index) => (
            <MomentTile
              key={moment.id}
              moment={moment}
              index={index}
              onOpen={(idx) => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeMoment && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full border-4 border-black bg-white dark:bg-tars-dark shadow-brutal-lg p-3 sm:p-4"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-black text-xs uppercase text-black dark:text-brutal-green">
                  FRAME #{String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(lifeMomentsData.length).padStart(2, '0')}
                  {activeMoment.date ? ` — ${activeMoment.date}` : ''}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 bg-black text-white dark:bg-brutal-pink dark:text-black border-2 border-black hover:opacity-80 cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Image */}
              <div className="relative bg-black flex items-center justify-center max-h-[72vh] overflow-hidden border-2 border-black">
                <img
                  src={activeMoment.imageUrl}
                  alt={activeMoment.caption || 'Life moment'}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>

              {/* Bottom Caption & Prev/Next */}
              <div className="flex items-center justify-between gap-4 mt-3">
                <span className="font-mono font-bold text-xs sm:text-sm text-black dark:text-white truncate">
                  {activeMoment.caption || 'Untitled frame'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-2 bg-brutal-yellow text-black border-2 border-black shadow-brutal-sm hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-2 bg-brutal-green text-black border-2 border-black shadow-brutal-sm hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
