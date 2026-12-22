import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, FolderGit2, Terminal, Bot, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-brutal-bg dark:bg-tars-board pt-28 pb-20 px-6 flex items-center justify-center font-sans transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-2xl w-full border-4 border-black bg-white dark:bg-tars-dark p-7 sm:p-10 shadow-brutal-lg"
      >
        {/* Top Error Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brutal-pink text-black border-2 border-black font-mono font-black text-xs uppercase shadow-brutal-sm mb-5">
          <AlertTriangle size={14} />
          ERR_404 // ROUTE_NOT_FOUND
        </div>

        {/* Big Neo-Brutalist 404 */}
        <h1 className="text-6xl sm:text-8xl font-black uppercase tracking-tighter leading-none text-black dark:text-white drop-shadow-[4px_4px_0_rgba(74,222,128,1)] mb-4">
          404
        </h1>

        <p className="text-lg sm:text-xl font-black uppercase text-black dark:text-white mb-4">
          This endpoint drifted out of orbit.
        </p>

        {/* Attempted Path Box */}
        <div className="border-3 border-black bg-gray-100 dark:bg-tars-board p-3.5 font-mono text-xs sm:text-sm text-black dark:text-brutal-green mb-7 break-all">
          <span className="opacity-60 select-none">$ GET </span>
          <span className="font-bold">{location.pathname}</span>
          <span className="text-red-600 dark:text-brutal-pink font-black ml-2">→ 404</span>
        </div>

        {/* Quick Recovery Jumps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Link
            to="/"
            className="brutal-btn bg-brutal-green text-black px-4 py-3 text-xs sm:text-sm font-black uppercase flex items-center justify-center gap-1.5"
          >
            <Home size={15} />
            Home
          </Link>
          <Link
            to="/projects"
            className="brutal-btn bg-brutal-yellow text-black px-4 py-3 text-xs sm:text-sm font-black uppercase flex items-center justify-center gap-1.5"
          >
            <FolderGit2 size={15} />
            Projects
          </Link>
          <Link
            to="/terminal"
            className="brutal-btn bg-black text-brutal-green px-4 py-3 text-xs sm:text-sm font-black uppercase flex items-center justify-center gap-1.5"
          >
            <Terminal size={15} />
            Terminal
          </Link>
          <Link
            to="/tars"
            className="brutal-btn bg-brutal-blue text-black px-4 py-3 text-xs sm:text-sm font-black uppercase flex items-center justify-center gap-1.5"
          >
            <Bot size={15} />
            T.A.R.S
          </Link>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 font-mono font-bold text-xs uppercase text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Go back to previous page
        </button>
      </motion.div>
    </section>
  );
}
