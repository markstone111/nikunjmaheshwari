import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, Search } from 'lucide-react';
import { blogsData, Blog, BlogCategory } from '../data/blogs';

const CATEGORIES: Array<{ id: BlogCategory; activeClass: string }> = [
  { id: 'All', activeClass: 'bg-black text-white dark:bg-brutal-green dark:text-black' },
  { id: 'AI & Agents', activeClass: 'bg-brutal-green text-black' },
  { id: 'Systems & Architecture', activeClass: 'bg-brutal-yellow text-black' },
  { id: 'Product Engineering', activeClass: 'bg-brutal-pink text-black' },
];

function BlogCard({ blog, index }: { blog: Blog; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['0 1', '1.2 1'],
  });
  const yOffset = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacityOffset = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  return (
    <motion.div
      ref={ref}
      layout
      style={{ y: yOffset, opacity: opacityOffset }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="flex flex-col group h-full"
    >
      {/* Image Box */}
      <Link to={blog.link} className="relative w-full aspect-[16/9] md:aspect-[4/3] cursor-pointer mb-8 block">
        <div className={`absolute inset-0 border-4 border-black ${blog.shadowColor} translate-x-4 translate-y-4`} />
        <div className="relative w-full h-full border-4 border-black bg-white dark:bg-tars-dark overflow-hidden z-10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2">
          {!imgError ? (
            <img
              src={blog.imageUrl}
              alt={blog.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition-all duration-500"
            />
          ) : (
            <div className={`w-full h-full ${blog.shadowColor} flex items-center justify-center p-6`}>
              <span className="font-mono font-black text-black text-xl uppercase text-center">
                {blog.title}
              </span>
            </div>
          )}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {blog.pills.map((pill, i) => (
              <span
                key={pill}
                className={`px-3 py-1 border-2 border-black font-black text-xs uppercase shadow-brutal-sm ${
                  i === 0 ? 'bg-white text-black' : 'bg-black text-white'
                }`}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Content Box */}
      <div className="flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-3 mb-3 font-mono text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
          <span className="px-2.5 py-0.5 border-2 border-black bg-brutal-yellow text-black">
            {blog.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={12} /> {blog.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} /> {blog.readTime}
          </span>
        </div>

        <Link to={blog.link} className="flex items-start gap-3 mb-4">
          <span className="text-brutal-green font-black text-2xl font-mono shrink-0">
            {String(index + 1).padStart(2, '0')} //
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white uppercase leading-tight group-hover:underline decoration-4 underline-offset-4 decoration-brutal-pink transition-all">
            {blog.title}
          </h2>
        </Link>

        <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-medium leading-relaxed mb-7 flex-grow border-l-4 border-black dark:border-brutal-green pl-4">
          {blog.description}
        </p>

        <Link
          to={blog.link}
          className="inline-flex items-center gap-2.5 self-start px-8 py-4 bg-black text-white dark:bg-tars-dark border-4 border-black font-black text-base md:text-lg uppercase tracking-widest shadow-[4px_4px_0_rgba(0,0,0,1)] dark:shadow-[4px_4px_0_rgba(255,255,255,0.4)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none hover:bg-brutal-pink hover:text-black transition-all"
        >
          <span>READ ARTICLE</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </motion.div>
  );
}

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [query, setQuery] = useState('');

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogsData.filter((blog) => {
      const catMatch = selectedCategory === 'All' || blog.category === selectedCategory;
      const textMatch =
        !q ||
        blog.title.toLowerCase().includes(q) ||
        blog.description.toLowerCase().includes(q) ||
        blog.pills.some((p) => p.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-24 pt-32 px-6 md:px-12 lg:px-24 font-sans overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Segment */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="inline-block px-4 py-1 border-2 border-black bg-brutal-pink text-black font-bold shadow-brutal-sm text-sm sm:text-base font-mono uppercase mb-4">
            ENGINEERING LOGS &amp; ARCHITECTURE NOTES
          </div>
          <h1 className="text-[3.5rem] sm:text-[5.5rem] md:text-[7.5rem] font-black text-black dark:text-white uppercase tracking-tighter leading-[0.9] drop-shadow-[4px_4px_0_rgba(0,0,0,1)] dark:drop-shadow-[4px_4px_0_rgba(255,105,180,1)]">
            THE LAB
          </h1>
          <p className="mt-4 text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300 max-w-2xl border-l-4 border-brutal-green pl-4">
            Deep dives on MCP lazy-loading, multi-agent terminals, local-first semantic search, zero-failure math engines, and offline civic AI.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="border-4 border-black bg-white dark:bg-tars-dark p-4 shadow-brutal mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 border-2 border-black font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? `${cat.activeClass} shadow-brutal-sm -translate-y-0.5`
                      : 'bg-gray-100 dark:bg-tars-gray text-black dark:text-white hover:bg-gray-200 dark:hover:bg-tars-board'
                  }`}
                >
                  {cat.id}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or tags..."
              className="w-full pl-9 pr-3 py-2 border-2 border-black bg-gray-50 dark:bg-tars-board text-black dark:text-white font-mono text-xs sm:text-sm outline-none focus:bg-white dark:focus:bg-tars-gray"
            />
          </div>
        </div>

        {/* The Grid Array */}
        <AnimatePresence mode="popLayout">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
            {filteredBlogs.map((blog, index) => (
              <BlogCard key={blog.id} blog={blog} index={index} />
            ))}
          </div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredBlogs.length === 0 && (
          <div className="w-full p-14 border-4 border-black bg-brutal-yellow text-black text-center shadow-brutal space-y-4">
            <p className="text-xl font-black uppercase">No matching articles in the archive.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="brutal-btn bg-black text-white text-sm uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
