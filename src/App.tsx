import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GitHubStats from './components/GitHubStats';
import Contact from './components/Contact';
import Blogs from './components/Blogs';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import ScrollIndicators from './components/ScrollIndicators';
import { useRouteMetadata } from './hooks/useRouteMetadata';

// Code-split sub-routes to keep initial Home bundle lean
const TerminalPage = lazy(() => import('./pages/TerminalPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const ObsessionsPage = lazy(() => import('./pages/ObsessionsPage'));
const TarsPage = lazy(() => import('./pages/TarsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const DevelopersPage = lazy(() => import('./pages/DevelopersPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const BeyondIdePage = lazy(() => import('./pages/BeyondIdePage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteMetaManager() {
  useRouteMetadata();
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brutal-bg dark:bg-tars-board">
      <div className="px-6 py-3 border-4 border-black bg-brutal-yellow text-black font-mono font-black uppercase tracking-widest shadow-brutal animate-pulse">
        LOADING MODULE...
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <ScrollIndicators />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <GitHubStats />
      <Blogs />
      <Contact />
    </>
  );
}

function App() {
  const location = useLocation();
  const hideFooterRoutes = ['/terminal', '/tars', '/resume'];
  const shouldShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-brutal-bg dark:bg-tars-board flex flex-col selection:bg-brutal-green selection:text-black">
      <ScrollToTop />
      <RouteMetaManager />
      {/* Global Navigation (Top Navbar at top, docked capsule when scrolled) */}
      <Navbar />
      <CommandPalette />

      {/* Main content area */}
      <main className="flex-1 w-full min-h-screen transition-all duration-300">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/terminal" element={<TerminalPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/obsessions" element={<ObsessionsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogPostPage />} />
            <Route path="/tars" element={<TarsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/developers" element={<DevelopersPage />} />
            <Route path="/docs" element={<DevelopersPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/beyond_ide" element={<BeyondIdePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        {/* Global Footer (Hidden on Terminal and TARS) */}
        {shouldShowFooter && <Footer />}
      </main>
    </div>
  );
}

export default App;
