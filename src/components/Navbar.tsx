import { useState, useEffect, MouseEvent } from 'react';
import {
  Home,
  FolderGit2,
  User,
  Mail,
  BrainCircuit,
  Terminal,
  Menu,
  X,
  Bot,
  BookOpen,
  Award,
  Search,
  Briefcase,
  Camera,
  FileText,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export const navLinks = [
  { label: 'About', path: '/#about', isHash: true },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Obsessions', path: '/obsessions' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Beyond IDE', path: '/beyond_ide' },
  { label: 'T.A.R.S', path: '/tars' },
  { label: 'Contact', path: '/#contact', isHash: true },
];

export const dockItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: User, label: 'About', path: '/#about', isHash: true },
  { icon: Briefcase, label: 'Experience', path: '/experience' },
  { icon: FolderGit2, label: 'Projects', path: '/projects' },
  { icon: BrainCircuit, label: 'Obsessions', path: '/obsessions' },
  { icon: BookOpen, label: 'Blogs', path: '/blogs' },
  { icon: Award, label: 'Certifications', path: '/certifications' },
  { icon: Camera, label: 'Beyond IDE', path: '/beyond_ide' },
  { icon: Bot, label: 'T.A.R.S', path: '/tars' },
  { icon: FileText, label: 'Resume', path: '/resume' },
  { icon: Terminal, label: 'Terminal', path: '/terminal' },
  { icon: Mail, label: 'Contact', path: '/#contact', isHash: true },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll offset to transition from top navbar to side dock
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string, isHash?: boolean) => {
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);

    if (isHash) {
      e.preventDefault();
      const id = path.split('#')[1];
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const isLinkActive = (path: string, isHash?: boolean) => {
    if (isHash) return false;
    return location.pathname === path;
  };

  return (
    <>
      {/* ============================================================== */}
      {/* 1. TOP NAVBAR (Symmetric 3-track grid keeps nav dead-center)   */}
      {/* ============================================================== */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.header
            key="top-navbar"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="no-print fixed top-0 left-0 right-0 z-50 bg-[#f4f4f0]/95 dark:bg-[#171717]/95 backdrop-blur-md border-b-3 border-black transition-colors duration-300"
          >
            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
              {/* LEFT TRACK: Brand Logo */}
              <div className="lg:justify-self-start flex items-center min-w-0">
                <Link
                  to="/"
                  onClick={handleLogoClick}
                  className="group flex items-center gap-2 shrink-0"
                  title="Nikunj Maheshwari - Home"
                >
                  <span className="whitespace-nowrap font-mono font-black text-sm sm:text-base tracking-tighter bg-black text-white dark:bg-brutal-green dark:text-black px-3 py-1.5 border-2 border-black shadow-brutal-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
                    [ &gt;_ NIKUNJ.DEV ]
                  </span>
                  <span className="hidden 2xl:inline-block whitespace-nowrap px-2 py-0.5 bg-brutal-yellow text-black border-2 border-black text-[11px] font-mono font-bold uppercase shadow-brutal-sm">
                    PORTFOLIO
                  </span>
                </Link>
              </div>

              {/* CENTER TRACK: Mathematically Centered Desktop Nav Links */}
              <nav className="hidden lg:flex lg:justify-self-center items-center gap-0.5 xl:gap-1 2xl:gap-1.5">
                {navLinks.map((item) => {
                  const active = isLinkActive(item.path, item.isHash);
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={(e) => handleNavClick(e, item.path, item.isHash)}
                      className={cn(
                        'whitespace-nowrap px-1.5 xl:px-2 2xl:px-2.5 py-1.5 text-[10.5px] xl:text-xs 2xl:text-[13px] font-black uppercase tracking-normal xl:tracking-wide transition-all duration-200 border-2',
                        active
                          ? 'bg-black text-white dark:bg-brutal-green dark:text-black border-black shadow-brutal-sm -translate-y-0.5'
                          : 'border-transparent text-gray-800 dark:text-gray-200 hover:border-black hover:bg-white dark:hover:bg-tars-gray hover:shadow-brutal-sm hover:-translate-y-0.5'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {/* RIGHT TRACK: Action Utilities & Mobile/Tablet Toggle */}
              <div className="lg:justify-self-end flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
                {/* Command Palette Trigger */}
                <button
                  onClick={openCommandPalette}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-bold bg-white dark:bg-tars-dark text-black dark:text-white border-2 border-black shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                  title="Search & Commands (Ctrl+K)"
                  aria-label="Open Command Menu"
                >
                  <Search size={14} />
                  <span className="text-[10px] bg-black/10 dark:bg-white/20 px-1 py-0.5 rounded font-mono">
                    ⌘K
                  </span>
                </button>

                {/* Terminal Quick Link */}
                <Link
                  to="/terminal"
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-bold uppercase bg-black text-brutal-green dark:bg-brutal-green dark:text-black border-2 border-black shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                  title="Interactive Terminal"
                >
                  <Terminal size={14} />
                  <span className="hidden 2xl:inline">CLI</span>
                </Link>

                {/* Theme Toggle Button */}
                <ThemeToggle size={16} />

                {/* Mobile/Tablet Menu Hamburger (< lg) */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 bg-black text-white dark:bg-brutal-green dark:text-black border-2 border-black shadow-brutal-sm hover:translate-y-0.5 transition-transform"
                  aria-label="Toggle Navigation Menu"
                >
                  {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* 2. DOCKED SIDE CAPSULE NAVBAR (Vertically centered on scroll)  */}
      {/* ============================================================== */}
      <AnimatePresence>
        {isScrolled && (
          <div className="no-print hidden lg:block fixed left-5 top-1/2 -translate-y-1/2 z-50">
            <motion.nav
              key="side-dock-navbar"
              initial={{ opacity: 0, x: -48, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -48, scale: 0.92 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center py-2.5 px-2 space-y-1.5 rounded-full bg-[#1e1e24] border-2 border-black shadow-brutal-lg"
            >
              {dockItems.map((item) => {
                const active = isLinkActive(item.path, item.isHash);
                const Icon = item.icon;
                return (
                  <Link
                    to={item.path}
                    key={item.label}
                    onClick={(e) => handleNavClick(e, item.path, item.isHash)}
                    className={cn(
                      'group relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200',
                      active
                        ? 'bg-brutal-green border-2 border-black text-black shadow-brutal-sm'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    )}
                    title={item.label}
                  >
                    <Icon className="w-4 h-4" />
                    {/* Tooltip */}
                    <div className="absolute left-12 px-2.5 py-1 bg-black border-2 border-white text-white text-xs font-bold whitespace-nowrap rounded-sm opacity-0 group-hover:opacity-100 pointer-events-none z-50 transition-all duration-150 shadow-brutal-sm">
                      {item.label}
                    </div>
                  </Link>
                );
              })}
            </motion.nav>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* 3. FLOATING THEME TOGGLE & MENU BUTTON (When scrolled)         */}
      {/* ============================================================== */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            key="floating-controls"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed top-4 right-4 z-[60] flex items-center gap-2"
          >
            <ThemeToggle size={18} className="p-2.5 bg-black dark:bg-brutal-green text-white dark:text-black shadow-brutal" />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 bg-black text-white dark:bg-brutal-green dark:text-black border-2 border-black shadow-brutal hover:translate-y-0.5 transition-transform"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* 4. MOBILE / TABLET FULL-SCREEN NAVIGATION OVERLAY (< lg)       */}
      {/* ============================================================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-[70] bg-brutal-yellow dark:bg-tars-dark flex flex-col items-center justify-center p-6 overflow-y-auto"
          >
            {/* Close Button Header */}
            <div className="fixed top-4 right-4 flex items-center gap-3">
              <ThemeToggle size={20} />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 bg-black text-white dark:bg-brutal-green dark:text-black border-2 border-black shadow-brutal hover:translate-y-0.5 transition-transform"
                aria-label="Close Menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 w-full max-w-lg gap-3 text-center pt-12 pb-6">
              {dockItems.map((item) => {
                const active = isLinkActive(item.path, item.isHash);
                const Icon = item.icon;
                return (
                  <Link
                    to={item.path}
                    key={item.label}
                    onClick={(e) => handleNavClick(e, item.path, item.isHash)}
                    className={cn(
                      'flex items-center justify-center gap-3 py-3 px-4 text-base font-black uppercase tracking-tight border-2 border-black shadow-brutal-sm transition-transform active:translate-y-1',
                      active
                        ? 'bg-black text-white dark:bg-brutal-green dark:text-black'
                        : 'bg-white text-black dark:bg-tars-gray dark:text-white hover:bg-gray-50'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
