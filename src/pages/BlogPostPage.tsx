import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bot, Calendar, Check, Clock, Share2 } from 'lucide-react';
import { blogsData } from '../data/blogs';
import ChatMarkdown from '../components/ChatMarkdown';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  const currentIndex = blogsData.findIndex((b) => b.id === slug);
  const blog = currentIndex >= 0 ? blogsData[currentIndex] : null;
  const prevBlog = currentIndex > 0 ? blogsData[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < blogsData.length - 1 ? blogsData[currentIndex + 1] : null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!blog) {
    return (
      <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pt-32 pb-20 px-6 flex items-center justify-center">
        <div className="max-w-lg w-full border-4 border-black bg-brutal-yellow text-black p-8 shadow-brutal-lg text-center space-y-5">
          <h1 className="text-3xl font-black uppercase">Article Not Found</h1>
          <p className="font-medium">
            The requested engineering log does not exist or may have been moved.
          </p>
          <Link
            to="/blogs"
            className="brutal-btn bg-black text-white inline-flex items-center gap-2 uppercase text-sm"
          >
            <ArrowLeft size={16} /> Back to All Articles
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="min-h-screen bg-brutal-bg dark:bg-tars-board pb-24 pt-28 px-5 sm:px-8 md:px-12 font-sans transition-colors duration-300">
      {/* Scroll Reading Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-1.5 bg-brutal-green z-[70] border-b border-black"
      />

      <div className="max-w-4xl mx-auto">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-tars-dark text-black dark:text-white border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            <ArrowLeft size={14} />
            Back to The Lab
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brutal-yellow text-black border-2 border-black font-mono font-bold text-xs uppercase shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            {copied ? <Check size={14} /> : <Share2 size={14} />}
            {copied ? 'Link Copied' : 'Share Article'}
          </button>
        </div>

        {/* Article Header Card */}
        <header className="border-4 border-black bg-white dark:bg-tars-dark p-6 sm:p-10 shadow-brutal-lg mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs font-bold uppercase">
            <span className="px-3 py-1 border-2 border-black bg-brutal-green text-black shadow-brutal-sm">
              {blog.category}
            </span>
            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <Calendar size={13} /> {blog.date}
            </span>
            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <Clock size={13} /> {blog.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black dark:text-white leading-[1.05] mb-5">
            {blog.title}
          </h1>

          <p className="text-base sm:text-lg font-bold text-gray-700 dark:text-gray-300 border-l-4 border-brutal-pink pl-4 mb-6 leading-relaxed">
            {blog.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {blog.pills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 text-xs font-mono font-bold bg-gray-100 dark:bg-tars-gray text-black dark:text-white border-2 border-black"
              >
                #{pill}
              </span>
            ))}
          </div>
        </header>

        {/* Cover Image */}
        {!imgError && (
          <div className="relative mb-10">
            <div className={`absolute inset-0 border-4 border-black ${blog.shadowColor} translate-x-3 translate-y-3`} />
            <div className="relative border-4 border-black bg-white dark:bg-tars-dark overflow-hidden max-h-[420px]">
              <img
                src={blog.imageUrl}
                alt={blog.title}
                onError={() => setImgError(true)}
                className="w-full h-full max-h-[420px] object-cover"
              />
            </div>
          </div>
        )}

        {/* Article Body */}
        <div className="border-4 border-black bg-white dark:bg-tars-dark p-6 sm:p-10 shadow-brutal mb-12">
          <ChatMarkdown content={blog.content} variant="article" />
        </div>

        {/* Ask TARS / CASE CTA */}
        <div className="border-4 border-black bg-brutal-green text-black p-6 sm:p-8 shadow-brutal mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono font-black text-xs uppercase tracking-widest mb-1">
              INTERACTIVE DEEP-DIVE
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              Want to discuss the ideas in this article?
            </h2>
          </div>
          <Link
            to="/tars"
            state={{
              query: `Explain Nikunj's engineering approach in "${blog.title}" and how it connects to his projects.`,
              mode: 'CASE',
            }}
            className="brutal-btn bg-black text-brutal-green px-5 py-3 text-sm font-mono font-black uppercase inline-flex items-center gap-2 shrink-0"
          >
            <Bot size={16} />
            Ask C.A.S.E
          </Link>
        </div>

        {/* Previous / Next Navigation */}
        <div className="grid sm:grid-cols-2 gap-4">
          {prevBlog ? (
            <Link
              to={prevBlog.link}
              className="border-4 border-black bg-white dark:bg-tars-dark p-5 shadow-brutal hover:-translate-y-1 transition-transform flex flex-col justify-between"
            >
              <span className="font-mono text-xs font-black uppercase text-gray-500 dark:text-gray-400 inline-flex items-center gap-1 mb-2">
                <ArrowLeft size={13} /> Previous Article
              </span>
              <span className="font-black text-base sm:text-lg uppercase text-black dark:text-white leading-snug">
                {prevBlog.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextBlog && (
            <Link
              to={nextBlog.link}
              className="border-4 border-black bg-white dark:bg-tars-dark p-5 shadow-brutal hover:-translate-y-1 transition-transform flex flex-col justify-between text-right"
            >
              <span className="font-mono text-xs font-black uppercase text-gray-500 dark:text-gray-400 inline-flex items-center justify-end gap-1 mb-2">
                Next Article <ArrowRight size={13} />
              </span>
              <span className="font-black text-base sm:text-lg uppercase text-black dark:text-white leading-snug">
                {nextBlog.title}
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
